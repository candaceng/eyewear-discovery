import { test, expect } from '@playwright/test';
test('patient journey and clearing', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Find my starting point' }).click();
  await page.getByRole('button', { name: 'Computer work' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Skip', exact: true }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Explore guide' }).first().click();
  await expect(
    page.getByRole('heading', { name: 'What does your day look like?' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Done with this guide' }).click();
  await page.getByRole('button', { name: 'My discussion summary' }).click();
  await expect(
    page.getByRole('heading', { name: 'Good questions. Clearer choices.' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Finish & clear session' }).click();
  await expect(
    page.getByRole('button', { name: 'Find my starting point' }),
  ).toBeVisible();
});
