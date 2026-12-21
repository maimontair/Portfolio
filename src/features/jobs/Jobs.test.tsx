import { screen } from '@testing-library/react';
import { renderWithTheme } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { gatsbyMock, staticQuery } from '@/test/gatsbyMock';
import { jobsQuery, makeJob } from './fixtures';
import Jobs from './Jobs';

vi.mock('gatsby', () => gatsbyMock());

describe('Jobs', () => {
  beforeEach(() => {
    staticQuery.data = jobsQuery(
      makeJob('CIQ', 'Senior Engineer', 'Shipped a Remix UI'),
      makeJob('Aspen', 'Developer', 'Built payment flows'),
    );
  });

  it('shows the newest job first', () => {
    renderWithTheme(<Jobs />);
    expect(screen.getByRole('tab', { name: 'CIQ' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Shipped a Remix UI')).toBeVisible();
    expect(screen.queryByText('Built payment flows')).not.toBeVisible();
  });

  it('shows another job when its tab is clicked', async () => {
    renderWithTheme(<Jobs />);
    await userEvent.click(screen.getByRole('tab', { name: 'Aspen' }));
    expect(screen.getByRole('tab', { name: 'Aspen' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Built payment flows')).toBeVisible();
  });

  it('moves between tabs with the arrow keys and wraps around', async () => {
    renderWithTheme(<Jobs />);
    screen.getByRole('tab', { name: 'CIQ' }).focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('tab', { name: 'Aspen' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('tab', { name: 'CIQ' })).toHaveFocus();
  });

  it('says so when there are no jobs yet', () => {
    staticQuery.data = jobsQuery();
    renderWithTheme(<Jobs />);
    expect(screen.getByText('Work history is coming soon.')).toBeInTheDocument();
    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
  });
});
