import { test, expect } from '@playwright/test';

const sessionFile = './session/session.json';

test('Launch Google', async ({ page }) => {
  await page.goto('https://www.google.com/');

  await page.getByRole('combobox', { name: 'Buscar' }).click();
  await page.getByRole('combobox', { name: 'Buscar' }).fill('perficient');
  await page.keyboard.press('Enter');
  await page.getByRole('link', { name: 'AI-First Digital Solutions' }).click();
  await page.getByRole('button', { name: 'Allow All' }).click();
  await page.getByRole('link', { name: 'Discover Our Capabilities' }).click();
  await page.pause();
  
  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
  await page.context().storageState({ path: sessionFile });
});