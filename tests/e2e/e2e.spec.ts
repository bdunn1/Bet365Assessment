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

// 1.4 FIXME
test.skip("A user can successfully add an item to their cart", async () => {
  
})
