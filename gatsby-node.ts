import path from 'node:path';
import DOMPurify from 'isomorphic-dompurify';
import type { CreateResolversArgs, GatsbyNode } from 'gatsby';

// Browser-only libraries can't run during the HTML build; swap them for an empty module there.
// https://www.gatsbyjs.com/docs/debugging-html-builds/#fixing-third-party-modules
export const onCreateWebpackConfig: GatsbyNode['onCreateWebpackConfig'] = ({
  stage,
  loaders,
  actions,
}) => {
  if (stage === 'build-html' || stage === 'develop-html') {
    // Gatsby types its loader helpers as plain `Function`; null() returns a webpack loader rule.
    const nullLoader = loaders.null as () => Record<string, unknown>;
    actions.setWebpackConfig({
      module: {
        rules: [/scrollreveal/, /animejs/, /miniraf/].map(test => ({ test, use: nullLoader() })),
      },
    });
  }

  actions.setWebpackConfig({
    resolve: {
      alias: { '@': path.resolve(__dirname, 'src') },
    },
  });
};

// Adds `safeHtml` to Markdown nodes: the rendered HTML, cleaned with DOMPurify, so the site
// never injects unchecked HTML. https://www.gatsbyjs.com/docs/reference/graphql-data-layer/schema-customization/#createresolvers-api
export const createResolvers: GatsbyNode['createResolvers'] = ({
  createResolvers,
}: CreateResolversArgs) => {
  // Gatsby types this helper as plain `Function`; it takes a resolver map and returns nothing.
  const create = createResolvers as (resolvers: Record<string, unknown>) => void;
  create({
    MarkdownRemark: {
      safeHtml: {
        type: 'String!',
        async resolve(
          source: unknown,
          args: unknown,
          context: unknown,
          info: { schema: { getType: (name: string) => unknown } },
        ) {
          const type = info.schema.getType('MarkdownRemark');
          if (!isObjectType(type)) {
            throw new Error('MarkdownRemark type not found');
          }
          const htmlField = type.getFields().html;
          const html: unknown = await htmlField?.resolve?.(source, args, context, info);
          return DOMPurify.sanitize(typeof html === 'string' ? html : '');
        },
      },
    },
  });
};

interface ObjectTypeLike {
  getFields: () => Record<
    string,
    { resolve?: (...resolverArgs: readonly unknown[]) => unknown } | undefined
  >;
}

const isObjectType = (value: unknown): value is ObjectTypeLike =>
  typeof value === 'object' &&
  value !== null &&
  'getFields' in value &&
  typeof value.getFields === 'function';
