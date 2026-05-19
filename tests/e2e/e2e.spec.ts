import { test, expect } from '@playwright/test';
import { PageObject } from '../pageObjects/PageObject';

// 1.3 FIXME (fixed)
// Issue: Expected uppercase labels ("TSHIRTS", "JEANS") but the site renders "Tshirts" and "Jeans".
// The Men accordion was never opened—calling `.all()` on collapse locators does not click or wait,
// so the test depended on incidental DOM state and was flaky.
// Fix: Click Men via menToggle (a[href='#Men']), then use Playwright built-in matchers
// toHaveCount(2) and toHaveText(['Tshirts', 'Jeans']) per REQUIREMENTS.md 1.3.
test('Mens category has the expected clothing categories', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  const po = new PageObject(page);

  await page.locator(po.menToggle).click();
  const menCategoryLinks = page.locator(po.menCategories);
  await expect(menCategoryLinks).toHaveCount(2);
  await expect(menCategoryLinks).toHaveText(['Tshirts', 'Jeans']);
});

// 1.4 FIXME (implemented)
// Requirement 1.4: Navigate to the site, add an item to the cart, verify it appears in the cart.
// Flow follows site Test Case 12: hover first featured product, add to cart, confirm modal,
// open View Cart, assert the product name is listed on the cart page.
test('A user can successfully add an item to their cart', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  const po = new PageObject(page);

  await expect(page.getByAltText('Website for automation practice')).toBeVisible();

  const firstProduct = page.locator(po.featuredProductCard).first();
  const productName = (await firstProduct.locator('.productinfo p').textContent())?.trim();

  await firstProduct.hover();
  await firstProduct.locator(po.addToCartButton).click();

  await expect(page.locator(po.cartModal)).toBeVisible();
  await expect(page.locator(po.cartModal)).toContainText('Your product has been added to cart.');
  await page.locator(po.viewCartLink).click();

  await expect(page).toHaveURL(/\/view_cart/);
  await expect(page.locator(po.cartProductName)).toContainText(productName!);
});
