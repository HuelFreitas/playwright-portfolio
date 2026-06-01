import { expect, test } from '../../fixtures/testFixtures';

test.describe('Home - Playwright Docs', () => {
  test('@smoke should load homepage and show main CTA', async ({ homePage }) => {
    await homePage.goto();
    await homePage.validateLoaded();
  });

  test('@regression should navigate to getting started page', async ({ homePage, page }) => {
    await homePage.goto();
    await homePage.openGettingStarted();

    await expect(page).toHaveURL(/.*intro/);
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });

  test('@regression should match homepage visual baseline', async ({ homePage, page }) => {
    test.skip(!!process.env.CI, 'Visual snapshot baseline is maintained locally (macOS) and skipped on CI Linux to avoid rendering false positives.');

    await homePage.goto();
    const heroHeading = page.getByRole('heading', { level: 1 }).first();
    await expect(heroHeading).toBeVisible();

    await expect(heroHeading).toHaveScreenshot('home-hero-heading.png', {
      stylePath: './tests/ui/snapshot.css',
      maxDiffPixelRatio: 0.01
    });
  });
});
