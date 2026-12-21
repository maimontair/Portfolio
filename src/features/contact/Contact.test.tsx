import { screen } from '@testing-library/react';
import { renderWithTheme } from '@/test/render';
import { email } from '@/lib/config';
import Contact from './Contact';

describe('Contact', () => {
  it('offers an email link', () => {
    renderWithTheme(<Contact />);
    expect(screen.getByRole('link', { name: 'Say Hello' })).toHaveAttribute(
      'href',
      `mailto:${email}`,
    );
  });
});
