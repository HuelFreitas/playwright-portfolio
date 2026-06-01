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
    await homePage.goto();
    await expect(page).toHaveScreenshot('home-page.png', {
      fullPage: true,
      maxDiffPixelRatio: 0.02
    });
  });
});
