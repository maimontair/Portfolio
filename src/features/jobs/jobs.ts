import { z } from 'zod';

export const JobSchema = z.object({
  frontmatter: z.object({
    title: z.string().min(1),
    company: z.string().min(1),
    location: z.string().nullish(),
    range: z.string().min(1),
    // Empty in the Markdown means "no link".
    url: z
      .union([z.url(), z.literal('')])
      .nullish()
      .transform(url => (url === '' ? null : (url ?? null))),
  }),
  // HTML from our own Markdown, sanitized with DOMPurify at build time (see gatsby-node.ts).
  safeHtml: z.string(),
});

export const JobsQuerySchema = z.object({
  jobs: z.object({
    edges: z.array(z.object({ node: JobSchema })),
  }),
});

export type Job = z.infer<typeof JobSchema>;

export const parseJobs = (data: unknown): readonly Job[] =>
  JobsQuerySchema.parse(data).jobs.edges.map(edge => edge.node);
