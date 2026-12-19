# Domain glossary

**Portfolio entry**: one dated item shown in a section of the homepage: an
education, experience, achievement or project. Every Portfolio entry has a
`Title` and a `Published` date (used for ordering, newest first) and a Markdown
body. Load them with `getPortfolioEntries(collection)` in `src/lib/portfolio.ts`.

**Technology**: a tool or language an experience or project links to in its
`Technologies` list (a JSON file in `src/content/technologies`). Shown as the
entry's tech stack.

**Site identity**: who the site is about (name, description, social links),
kept in `src/site.ts` and read by the layout, header and footer.
