// @ts-check
// Plain ESM (not TypeScript) on purpose: Netlify restores Gatsby's .cache after Gatsby compiles
// a gatsby-config.ts, which deletes the compiled file and breaks the build.
// Type-checked through JSDoc (see tsconfig.json).
import colors from './src/lib/colors.json' with { type: 'json' };

/** @type {import('gatsby').GatsbyConfig} */
const config = {
  jsxRuntime: 'automatic',
  siteMetadata: {
    title: 'Tair Larson',
    description:
      'Tair Larson is a backend-leaning full-stack engineer building reliable payment, healthcare and AI systems.',
    siteUrl: 'https://tairlarsonportfolio.netlify.app', // No trailing slash allowed!
    image: '/og.png', // Path to your image you placed in the 'static' folder
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    `gatsby-plugin-styled-components`,
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sitemap`,
    `gatsby-plugin-robots-txt`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: 'Tair Larson',
        short_name: 'Tair Larson',
        start_url: '/',
        background_color: colors.darkNavy,
        theme_color: colors.navy,
        display: 'minimal-ui',
        icon: 'src/images/logo.png',
      },
    },
    `gatsby-plugin-offline`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${import.meta.dirname}/src/images`,
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'content',
        path: `${import.meta.dirname}/content/`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            // https://www.gatsbyjs.org/packages/gatsby-remark-external-links
            resolve: 'gatsby-remark-external-links',
            options: {
              target: '_blank',
              rel: 'nofollow noopener noreferrer',
            },
          },
          {
            // https://www.gatsbyjs.org/packages/gatsby-remark-images
            resolve: 'gatsby-remark-images',
            options: {
              maxWidth: 700,
              linkImagesToOriginal: true,
              quality: 90,
            },
          },
        ],
      },
    },
  ],
};

export default config;
