import { expect, test } from '../../fixtures/testFixtures';
import { testUsers } from '../../utils/testData';

const scenarios = [
  {
    tag: '@smoke',
    role: testUsers.demoUser.role,
    expectedTitle: /Playwright/
  },
  {
    tag: '@regression',
    role: 'Quality Engineer',
    expectedTitle: /Playwright/
  }
];

for (const scenario of scenarios) {
  test(`${scenario.tag} should validate homepage title for role: ${scenario.role}`, async ({ homePage, page }) => {
    await homePage.goto();
    await expect(page).toHaveTitle(scenario.expectedTitle);
  });
}
