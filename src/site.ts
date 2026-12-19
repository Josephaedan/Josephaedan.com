/** Site identity: who this site is about. See CONTEXT.md. */
export const site = {
  name: "Joseph Aedan Marcus",
  description:
    "Portfolio of Joseph Aedan Marcus, a software developer and NUS Computer Science graduate: experience, projects and the tech stack behind each one.",
  email: "josephaedan@gmail.com",
  socialLinks: [
    "https://github.com/josephaedan",
    "https://www.linkedin.com/in/josephaedan/",
  ],
} as const;

/** A link's visible text: the URL without scheme, `www.` or trailing slash. */
export function linkLabel(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}
