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
test.skip("A user can successfully add an item to their cart", async () => {

})
