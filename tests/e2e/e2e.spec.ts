import { test, expect } from '@playwright/test';
import { PageObject } from '../pageObjects/PageObject';

test('Mens category has the expected clothing categories', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  const po = new PageObject(page);

  await page.locator('.category-products a[href="#Men"]').evaluate((element: HTMLElement) => element.click());
  await expect(page.locator(po.men)).toHaveClass(/in/);

  const categories = await page.locator(po.menCategories).all();

  expect(categories.length).toBe(2);
  let menCategories = [];
  for (let c of categories) {
    const text = await c.textContent();
    menCategories.push(text?.trim() ?? '');
  }

  expect(menCategories).toEqual(["Tshirts", "Jeans"]);

  for (let c of categories) {
    await expect(c).toBeVisible();
  }
});

test("A user can successfully add an item to their cart", async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  const addToCartButton = page.locator('a.add-to-cart').first();
  await addToCartButton.click();

  await expect(page.locator('h4:has-text("Added")')).toBeVisible({ timeout: 5000 });
  await expect(page.locator('text=Your product has been added to cart')).toBeVisible();

  await page.locator('text=View Cart').click();

  await expect(page).toHaveURL(/view_cart/);
  await expect(page.locator('text=Shopping Cart')).toBeVisible();
  await expect(page.locator('.cart_product')).toHaveCount(1);
});
