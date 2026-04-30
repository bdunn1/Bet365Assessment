import { test, expect } from '@playwright/test';
import { PageObject } from '../pageObjects/PageObject';

// 1.3 FIXME
// Issues:
//   1. .all() result was discarded — the accordion was never clicked so #Men li items stayed hidden
//   2. await expect(categories.length) wraps a plain number in Playwright's async expect incorrectly
//   3. .toBe([...]) uses reference equality and always fails for arrays — must use .toEqual()
// Stability: blockAds() added to prevent ad overlays from intercepting the accordion click
test('Mens category has the expected clothing categories', async ({ page }) => {
  const po = new PageObject(page);
  await po.blockAds();
  await page.goto('https://automationexercise.com/');

  // Click the Men heading to expand the accordion before querying its items
  await page.locator(po.menHeading).click();
  await page.locator(po.menCategories).first().waitFor({ state: 'visible' });

  const categories = await page.locator(po.menCategories).all();

  expect(categories.length).toBe(2);

  const menCategories: string[] = [];
  for (const c of categories) {
    menCategories.push((await c.textContent())?.trim() ?? '');
  }

  expect(menCategories).toEqual(["Tshirts", "Jeans"]);

  for (const c of categories) {
    await expect(c).toBeVisible();
  }
});

// 1.4 FIXME
// New test: validates that a user can successfully add a product to the cart.
// Hovers the first product, clicks Add to Cart, confirms via modal,
// then navigates to the cart and asserts the correct product appears.
test("A user can successfully add an item to their cart", async ({ page }) => {
  const po = new PageObject(page);
  await po.blockAds();
  await page.goto('https://automationexercise.com/');

  // Capture product name before adding to cart
  const productName = (await page.locator(po.productName).first().textContent())?.trim();

  // Hover and click Add to Cart
  await page.locator(po.productCard).first().hover();
  await page.locator(po.addToCart).first().click();

  // Wait for the modal and navigate to cart
  await page.locator(po.cartModal).waitFor({ state: 'visible' });
  await page.locator(po.viewCartModal).click();

  // Verify the product appears in the cart
  await expect(page.locator(po.cartRows)).toHaveCount(1);
  await expect(page.locator(po.cartProductName).first()).toHaveText(productName!);
});
