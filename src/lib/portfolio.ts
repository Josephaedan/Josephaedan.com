import {
  getCollection,
  getEntries,
  render,
  type CollectionEntry,
} from "astro:content";

/** Collections whose entries are Portfolio entries (see CONTEXT.md). */
export type PortfolioCollection =
  | "education"
  | "experience"
  | "achievements"
  | "projects";

type Technology = CollectionEntry<"technologies">;
type Data<C extends PortfolioCollection> = CollectionEntry<C>["data"];

/**
 * A Portfolio entry: its frontmatter, with any Technologies references
 * resolved to Technology entries, plus its id and rendered body.
 */
export type PortfolioEntry<C extends PortfolioCollection> = Omit<
  Data<C>,
  "Technologies"
> &
  ("Technologies" extends keyof Data<C>
    ? { Technologies: Technology[] }
    : unknown) & {
    id: string;
    Content: Awaited<ReturnType<typeof render>>["Content"];
  };

/** All entries of a collection, newest Published first, ties by Title. */
export async function getPortfolioEntries<C extends PortfolioCollection>(
  collection: C
): Promise<PortfolioEntry<C>[]> {
  const entries = (await getCollection(collection)) as CollectionEntry<C>[];
  entries.sort(
    (a, b) =>
      b.data.Published.getTime() - a.data.Published.getTime() ||
      a.data.Title.localeCompare(b.data.Title)
  );
  return Promise.all(
    entries.map(async (entry) => {
      const { Content } = await render(entry);
      const data = entry.data as Data<C> & {
        Technologies?: Parameters<typeof getEntries>[0];
      };
      return {
        ...data,
        ...(data.Technologies && {
          Technologies: await getEntries(data.Technologies),
        }),
        id: entry.id,
        Content,
      } as PortfolioEntry<C>;
    })
  );
}
