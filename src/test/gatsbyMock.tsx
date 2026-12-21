import type { ReactNode } from 'react';
import { vi } from 'vitest';

/** Data returned by the mocked useStaticQuery; set it in each test. */
export const staticQuery = { data: undefined as unknown };

/** Stand-in for the `gatsby` module: Link renders a plain anchor, queries return test data. */
export const gatsbyMock = () => ({
  graphql: vi.fn(),
  useStaticQuery: () => staticQuery.data,
  Link: ({ to, children, onClick }: { to: string; children: ReactNode; onClick?: () => void }) => (
    <a href={to} onClick={onClick}>
      {children}
    </a>
  ),
});
