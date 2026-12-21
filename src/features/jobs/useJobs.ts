import { graphql, useStaticQuery } from 'gatsby';
import { parseJobs, type Job } from './jobs';

/** All jobs from content/jobs, newest first, checked against the Job schema. */
const useJobs = (): readonly Job[] => {
  const data = useStaticQuery<unknown>(graphql`
    query Jobs {
      jobs: allMarkdownRemark(
        filter: { fileAbsolutePath: { regex: "/content/jobs/" } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            frontmatter {
              title
              company
              location
              range
              url
            }
            safeHtml
          }
        }
      }
    }
  `);
  return parseJobs(data);
};

export default useJobs;
