import { Page, Locator, Response, expect } from '@playwright/test';

/**
 * Waits for a network call by URL and method
 */
export async function waitForApiResponse(
  page: Page,
  urlPart: string,
  method: string = 'GET',
  timeout = 10000
): Promise<Response> {
  return await page.waitForResponse(
    response =>
      response.url().includes(urlPart) &&
      response.request().method() === method,
    { timeout }
  );
}

/**
 * Waits for a locator to be visible on the page
 */
export async function waitForVisible(locator: Locator, timeout = 5000): Promise<void> {
  await locator.waitFor({ state: 'visible', timeout });
}

/**
 * Waits for a locator to be hidden or detached from DOM
 */
export async function waitForHidden(locator: Locator, timeout = 5000): Promise<void> {
  await locator.waitFor({ state: 'hidden', timeout });
}

/**
 * Waits for a locator to be enabled (useful before clicking)
 */
export async function waitForEnabled(locator: Locator, timeout = 5000) {
    await expect(locator).toBeEnabled({ timeout });
  }

/**
 * Waits for a specific text to appear in a locator
 */
export async function waitForText(locator: Locator, expectedText: string, timeout = 5000): Promise<void> {
  await locator.waitFor({ state: 'visible', timeout });
  await expect(locator).toHaveText(expectedText, { timeout });
}

/**
 * Static wait (use only when unavoidable)
 */
export async function waitForTime(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
