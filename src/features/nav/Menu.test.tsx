import { screen } from '@testing-library/react';
import { renderWithTheme } from '@/test/render';
import userEvent from '@testing-library/user-event';
import { gatsbyMock } from '@/test/gatsbyMock';
import Menu from './Menu';

vi.mock('gatsby', () => gatsbyMock());

// The menu only shows on narrow screens via a media query, and jsdom doesn't evaluate media
// queries. Undo the desktop `display: none` here; the mobile end-to-end test checks the real thing.
beforeAll(() => {
  const style = document.createElement('style');
  style.textContent = '* { display: block !important; }';
  document.head.append(style);
});

describe('Menu', () => {
  it('opens and closes from the menu button', async () => {
    renderWithTheme(<Menu />);
    const button = screen.getByRole('button', { name: 'Menu' });
    expect(button).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '/#jobs');

    await userEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes on Escape and puts focus back on the button', async () => {
    renderWithTheme(<Menu />);
    const button = screen.getByRole('button', { name: 'Menu' });
    await userEvent.click(button);
    await userEvent.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
  });

  it('closes when a link is chosen', async () => {
    renderWithTheme(<Menu />);
    const button = screen.getByRole('button', { name: 'Menu' });
    await userEvent.click(button);
    await userEvent.click(screen.getByRole('link', { name: 'About' }));
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});
