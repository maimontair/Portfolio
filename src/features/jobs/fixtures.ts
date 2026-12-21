/** Raw job data as the GraphQL query returns it (before Zod parsing). */
interface RawJob {
  readonly frontmatter: {
    readonly title: string;
    readonly company: string;
    readonly location: string;
    readonly range: string;
    readonly url: string | null;
  };
  readonly safeHtml: string;
}

export const makeJob = (company: string, title: string, bullet: string): RawJob => ({
  frontmatter: { title, company, location: 'Remote', range: 'Jan 2024 – Present', url: null },
  safeHtml: `<ul><li>${bullet}</li></ul>`,
});

export const jobsQuery = (...nodes: RawJob[]) => ({
  jobs: { edges: nodes.map(node => ({ node })) },
});
