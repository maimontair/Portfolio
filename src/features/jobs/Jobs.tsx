import { useRef, useState, type KeyboardEvent } from 'react';
import { CSSTransition } from 'react-transition-group';
import useReveal from '@/hooks/useReveal';
import { KEY_CODES } from '@/lib/utils';
import type { Job } from './jobs';
import {
  StyledHighlight,
  StyledJobsSection,
  StyledTabButton,
  StyledTabList,
  StyledTabPanel,
  StyledTabPanels,
} from './jobs.styles';
import useJobs from './useJobs';

const JobPanel = ({ job, index, isActive }: { job: Job; index: number; isActive: boolean }) => {
  const { title, url, company, range } = job.frontmatter;
  return (
    <CSSTransition in={isActive} timeout={250} classNames="fade">
      <StyledTabPanel
        id={`panel-${String(index)}`}
        role="tabpanel"
        tabIndex={isActive ? 0 : -1}
        aria-labelledby={`tab-${String(index)}`}
        hidden={!isActive}>
        <h3>
          <span>{title}</span>
          <span className="company">
            &nbsp;@&nbsp;
            {url ? (
              <a href={url} className="inline-link">
                {company}
              </a>
            ) : (
              company
            )}
          </span>
        </h3>

        <p className="range">{range}</p>

        {/* Sanitized with DOMPurify at build time (gatsby-node.ts). */}
        <div dangerouslySetInnerHTML={{ __html: job.safeHtml }} />
      </StyledTabPanel>
    </CSSTransition>
  );
};

/** Where I've worked: one tab per job, arrow keys move between tabs. */
const Jobs = () => {
  const jobs = useJobs();
  const [activeTabId, setActiveTabId] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const revealContainer = useRef<HTMLElement>(null);
  useReveal(revealContainer);

  const focusTab = (index: number) => {
    const count = jobs.length;
    const wrapped = ((index % count) + count) % count;
    tabs.current[wrapped]?.focus();
  };

  const currentFocus = () => tabs.current.findIndex(tab => tab === document.activeElement);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case KEY_CODES.ARROW_UP:
      case KEY_CODES.ARROW_LEFT:
        e.preventDefault();
        focusTab(currentFocus() - 1);
        break;
      case KEY_CODES.ARROW_DOWN:
      case KEY_CODES.ARROW_RIGHT:
        e.preventDefault();
        focusTab(currentFocus() + 1);
        break;
      case KEY_CODES.HOME:
        e.preventDefault();
        focusTab(0);
        break;
      case KEY_CODES.END:
        e.preventDefault();
        focusTab(jobs.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <StyledJobsSection id="jobs" ref={revealContainer}>
      <h2 className="numbered-heading">Where I’ve Worked</h2>

      {jobs.length === 0 ? (
        <p>Work history is coming soon.</p>
      ) : (
        <div className="inner">
          <StyledTabList role="tablist" aria-label="Jobs" onKeyDown={onKeyDown}>
            {jobs.map(({ frontmatter }, i) => (
              <StyledTabButton
                key={frontmatter.company}
                type="button"
                $isActive={activeTabId === i}
                onClick={() => {
                  setActiveTabId(i);
                }}
                ref={el => {
                  tabs.current[i] = el;
                }}
                id={`tab-${String(i)}`}
                role="tab"
                tabIndex={activeTabId === i ? 0 : -1}
                aria-selected={activeTabId === i}
                aria-controls={`panel-${String(i)}`}>
                <span>{frontmatter.company}</span>
              </StyledTabButton>
            ))}
            <StyledHighlight $activeTabId={activeTabId} />
          </StyledTabList>

          <StyledTabPanels>
            {jobs.map((job, i) => (
              <JobPanel
                key={job.frontmatter.company}
                job={job}
                index={i}
                isActive={activeTabId === i}
              />
            ))}
          </StyledTabPanels>
        </div>
      )}
    </StyledJobsSection>
  );
};

export default Jobs;
