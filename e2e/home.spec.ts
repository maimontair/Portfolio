import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const collectConsoleErrors = (page: Page): string[] => {
  const errors: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  page.on('pageerror', err => errors.push(err.message));
  return errors;
};

test.describe('home page', () => {
  test('plays the intro, then shows who I am and where I have worked', async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Tair Larson.' })).toBeVisible({
      timeout: 10_000,
    });
    await expect(page.getByRole('heading', { name: 'About Me' })).toBeAttached();
    await expect(page.getByRole('tablist', { name: 'Jobs' })).toBeAttached();
    expect(errors).toEqual([]);
  });

  test.describe('with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('job tabs switch on click and with the keyboard', async ({ page }) => {
      await page.goto('/#jobs');
      const tabs = page.getByRole('tab');
      await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
      await tabs.nth(1).click();
      await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
      await expect(page.getByRole('tabpanel')).toBeVisible();
      await page.keyboard.press('ArrowUp');
      await expect(tabs.first()).toBeFocused();
    });

    test('has a working email link and resume link', async ({ page, isMobile }) => {
      await page.goto('/');
      await expect(
        page.locator('#contact').getByRole('link', { name: 'Say Hello' }),
      ).toHaveAttribute('href', /^mailto:/);
      if (!isMobile) {
        const resume = page.getByRole('navigation', { name: 'Main' }).getByRole('link', {
          name: 'Resume',
        });
        await expect(resume).toHaveAttribute('href', '/resume.pdf');
      }
      const pdf = await page.request.get('/resume.pdf');
      expect(pdf.ok()).toBe(true);
    });

    test('has no serious or critical accessibility issues', async ({ page }) => {
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter(
        v => v.impact === 'serious' || v.impact === 'critical',
      );
      expect(serious.map(v => `${v.id}: ${v.help} (${String(v.nodes.length)})`)).toEqual([]);
    });

    test('screenshot', async ({ page }, testInfo) => {
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.screenshot({
        path: `test-results/screenshots/home-${testInfo.project.name}.png`,
        fullPage: true,
      });
    });
  });
});

test.describe('mobile menu', () => {
  test.use({ reducedMotion: 'reduce' });

  test('opens, links to a section and closes', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'The menu button only shows on narrow screens.');
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Menu' });
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await page
      .getByRole('navigation', { name: 'Mobile' })
      .getByRole('link', { name: 'Contact' })
      .click();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#contact$/);
  });
});

test('unknown pages show a 404 with a way home', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: '404' })).toBeVisible({ timeout: 5_000 });
  await page.getByRole('link', { name: 'Go Home' }).click();
  await expect(page).toHaveURL(/\/$/);
});
