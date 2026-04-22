import { test, expect } from '@playwright/test';
import { PageObject } from '../pageObjects/PageObject';

// 1.3 FIXME
test('Mens category has the expected clothing categories', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  const po = new PageObject(page);

  await page.locator(po.menHeading).click();

  const menCategories = page.locator(po.menCategories);
  await expect(menCategories).toHaveCount(2);

  await expect(menCategories.nth(0)).toContainText("Tshirts");
  await expect(menCategories.nth(1)).toContainText("Jeans");

  for (const category of await menCategories.all()) {
    await expect(category).toBeVisible();
  }
});

// 1.4 FIXME
test("A user can successfully add an item to their cart", async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  const po = new PageObject(page);

  const firstProduct = page.locator(po.productCard).first();
  await firstProduct.scrollIntoViewIfNeeded();

  const expectedName = await firstProduct.locator(po.productName).textContent();
  const expectedPrice = await firstProduct.locator(po.productPrice).textContent();

  await firstProduct.hover();
  await firstProduct.locator(po.addToCart).click();

  await page.locator(po.viewCartLink).click();
  await page.waitForURL('**/view_cart');

  const cartRows = page.locator(po.cartRow);
  await expect(cartRows).toHaveCount(1);

  await expect(page.locator(po.cartDescription).first()).toHaveText(expectedName!);
  await expect(page.locator(po.cartPrice).first()).toHaveText(expectedPrice!);
  await expect(page.locator(po.cartQuantity).first()).toHaveText("1");
  await expect(page.locator(po.cartTotalPrice).first()).toHaveText(expectedPrice!);
});
