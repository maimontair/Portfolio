import { graphql, useStaticQuery } from 'gatsby';
import { Helmet } from 'react-helmet';
import { parseSiteMetadata } from '@/lib/siteMetadata';

// https://www.gatsbyjs.com/docs/add-seo-component/

interface HeadProps {
  readonly pathname: string;
  readonly title?: string;
  readonly description?: string;
  readonly image?: string;
}

const Head = ({ pathname, title, description, image }: HeadProps) => {
  const data = useStaticQuery<unknown>(graphql`
    query SiteMetadata {
      site {
        siteMetadata {
          defaultTitle: title
          defaultDescription: description
          siteUrl
          defaultImage: image
        }
      }
    }
  `);
  const { defaultTitle, defaultDescription, siteUrl, defaultImage } = parseSiteMetadata(data);

  const seo = {
    title: title ?? defaultTitle,
    description: description ?? defaultDescription,
    image: `${siteUrl}${image ?? defaultImage}`,
    url: `${siteUrl}${pathname}`,
  };

  return (
    <Helmet
      defaultTitle={seo.title}
      titleTemplate={`%s | ${defaultTitle}`}
      {...(title ? { title } : {})}>
      <html lang="en" />

      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.image} />

      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
    </Helmet>
  );
};

export default Head;
