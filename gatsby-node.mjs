// @ts-check
// Plain ESM (not TypeScript) on purpose; see the note in gatsby-config.mjs.
// Type-checked through JSDoc (see tsconfig.json).
import path from 'node:path';
import DOMPurify from 'isomorphic-dompurify';

// Browser-only libraries can't run during the HTML build; swap them for an empty module there.
// https://www.gatsbyjs.com/docs/debugging-html-builds/#fixing-third-party-modules
/** @type {import('gatsby').GatsbyNode['onCreateWebpackConfig']} */
export const onCreateWebpackConfig = ({ stage, loaders, actions }) => {
  if (stage === 'build-html' || stage === 'develop-html') {
    // Gatsby types its loader helpers as plain `Function`; null() returns a webpack loader rule.
    const nullLoader = /** @type {() => Record<string, unknown>} */ (loaders.null);
    actions.setWebpackConfig({
      module: {
        rules: [/scrollreveal/, /animejs/, /miniraf/].map(test => ({ test, use: nullLoader() })),
      },
    });
  }

  actions.setWebpackConfig({
    resolve: {
      alias: { '@': path.resolve(import.meta.dirname, 'src') },
    },
  });
};

// Adds `safeHtml` to Markdown nodes: the rendered HTML, cleaned with DOMPurify, so the site
// never injects unchecked HTML. https://www.gatsbyjs.com/docs/reference/graphql-data-layer/schema-customization/#createresolvers-api
/** @type {import('gatsby').GatsbyNode['createResolvers']} */
export const createResolvers = ({ createResolvers }) => {
  // Gatsby types this helper as plain `Function`; it takes a resolver map and returns nothing.
  const create = /** @type {(resolvers: Record<string, unknown>) => void} */ (createResolvers);
  create({
    MarkdownRemark: {
      safeHtml: {
        type: 'String!',
        /**
         * @param {unknown} source
         * @param {unknown} args
         * @param {unknown} context
         * @param {{ schema: { getType: (name: string) => unknown } }} info
         */
        async resolve(source, args, context, info) {
          const type = info.schema.getType('MarkdownRemark');
          if (!isObjectType(type)) {
            throw new Error('MarkdownRemark type not found');
          }
          const htmlField = type.getFields().html;
          /** @type {unknown} */
          const html = await htmlField?.resolve?.(source, args, context, info);
          return DOMPurify.sanitize(typeof html === 'string' ? html : '');
        },
      },
    },
  });
};

/**
 * @typedef {{ getFields: () => Record<string, { resolve?: (...resolverArgs: readonly unknown[]) => unknown } | undefined> }} ObjectTypeLike
 */

/**
 * @param {unknown} value
 * @returns {value is ObjectTypeLike}
 */
const isObjectType = value =>
  typeof value === 'object' &&
  value !== null &&
  'getFields' in value &&
  typeof value.getFields === 'function';
