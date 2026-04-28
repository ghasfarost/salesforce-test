import { test, expect } from '@playwright/test';
//import { readFile } from 'fs/promises';

import credentials from '../session/credentials.json';
const sessionFile = './session/session.json';

/*
export interface Credentials {
  url : string,
  username: string,
  password: string
}

export async function loadCredentials() {
  const credentialsFile = './session/credentials.json';
  const raw = await readFile(credentialsFile, 'utf-8');
  const data = JSON.parse(raw);
  return data as Credentials;
}
*/

test('Login Salesforce', async ({ page }) => {
  //const credentials = await loadCredentials();
  
  await page.goto(credentials.url);

  const username = page.getByRole('textbox', { name: 'username' }); // Page A
  const appLauncher = page.getByRole('button', { name: 'App Launcher' });     // Page B
 
  const state = await Promise.race([
    username.waitFor({ state: 'visible' }).then(() => 'LOGIN_PAGE' as const),
    appLauncher.waitFor({ state: 'visible' }).then(() => 'HOME_PAGE' as const),
    page.waitForTimeout(5000).then(() => 'UNKNOWN' as const), // fallback
  ]);
 
  if (state === 'LOGIN_PAGE') {
    console.log("Username login is visible");
    await username.fill(credentials.username);
    await page.getByRole('textbox', { name: 'password' }).fill(credentials.password);
    await page.getByRole('button', { name: 'Log In' }).click();
  } else if (state === 'HOME_PAGE') {
    console.log("Username login is not visible");
    await page.getByRole('button', { name: 'App Launcher' }).click();
  } else {
    // error handling with evidence
    await page.screenshot({ path: 'unknown-state.png', fullPage: true });
    throw new Error('Neither login form nor app launcher is visible after waiting, check the page state.');
  }

  //await page.pause();

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
  await page.context().storageState({ path: sessionFile });
});

test('Launch Salesforce', async ({ page }) => {
  //const credentials = await loadCredentials();

  console.log(credentials);

  //await page.pause();

  await page.goto(credentials.url);

  const username = page.getByRole('textbox', { name: 'username' });

  if (await username.isVisible()) {
    console.log("Username login is visible");
    await page.getByRole('textbox', { name: 'username' }).fill(credentials.username);
    await page.getByRole('textbox', { name: 'password' }).fill(credentials.password);
    await page.getByRole('button', { name: 'Log In' }).click();
  }
  else {
    console.log("Username login is not visible");
    await page.getByRole('button', { name: 'App Launcher' }).click();
  }

  //await page.pause();

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
  await page.context().storageState({ path: sessionFile });
});