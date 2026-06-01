import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly getStartedLink: Locator;
  readonly docsSearchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.docsSearchInput = page.getByPlaceholder('Search docs');
  }

  async goto() {
    await this.page.goto('/');
  }

  async validateLoaded() {
    await expect(this.page).toHaveTitle(/Playwright/);
    await expect(this.getStartedLink).toBeVisible();
  }

  async openGettingStarted() {
    await this.getStartedLink.click();
  }
}
