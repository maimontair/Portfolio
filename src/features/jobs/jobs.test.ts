import { jobsQuery, makeJob } from './fixtures';
import { parseJobs } from './jobs';

describe('parseJobs', () => {
  it('returns the jobs from the query in order', () => {
    const data = jobsQuery(makeJob('CIQ', 'Engineer', 'a'), makeJob('Aspen', 'Dev', 'b'));
    expect(parseJobs(data).map(job => job.frontmatter.company)).toEqual(['CIQ', 'Aspen']);
  });

  it('rejects a job without a company, so bad content fails the build', () => {
    const data = jobsQuery({ ...makeJob('', 'Engineer', 'a') });
    expect(() => parseJobs(data)).toThrow();
  });

  it('treats an empty company link as no link', () => {
    const job = makeJob('Excerra', 'Founder', 'a');
    const data = jobsQuery({ ...job, frontmatter: { ...job.frontmatter, url: '' } });
    expect(parseJobs(data)[0]?.frontmatter.url).toBeNull();
  });

  it('rejects a company link that is not a URL', () => {
    const job = makeJob('CIQ', 'Engineer', 'a');
    const data = jobsQuery({ ...job, frontmatter: { ...job.frontmatter, url: 'not a url' } });
    expect(() => parseJobs(data)).toThrow();
  });
});
