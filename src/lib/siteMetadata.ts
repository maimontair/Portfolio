import { z } from 'zod';

export const SiteMetadataSchema = z.object({
  site: z.object({
    siteMetadata: z.object({
      defaultTitle: z.string(),
      defaultDescription: z.string(),
      siteUrl: z.url(),
      defaultImage: z.string(),
    }),
  }),
});

export type SiteMetadata = z.infer<typeof SiteMetadataSchema>['site']['siteMetadata'];

export const parseSiteMetadata = (data: unknown): SiteMetadata =>
  SiteMetadataSchema.parse(data).site.siteMetadata;
