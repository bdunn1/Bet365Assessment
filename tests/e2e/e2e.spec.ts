import { test, expect } from '@playwright/test';
import { PageObject } from '../pageObjects/PageObject';

test.beforeEach(async ({ page }) => {
  const po = new PageObject(page);
  await po.blockAds();
});

// 1.3 FIXME
test('Mens category has the expected clothing categories', { tag: '@e2e' }, async ({ page }) => {
  const po = new PageObject(page);

  await test.step("Given the user is on the homepage", async () => {
    await page.goto('/');
  });

  await test.step("When the Men category is expanded", async () => {
    const menHeading = page.locator(po.menHeading);
    await menHeading.scrollIntoViewIfNeeded();
    await menHeading.click();
  });

  await test.step("Then Tshirts and Jeans categories are visible", async () => {
    const menCategories = page.locator(po.menCategories);
    await expect(menCategories).toHaveCount(2);

    await expect(menCategories.nth(0)).toContainText("Tshirts");
    await expect(menCategories.nth(1)).toContainText("Jeans");

    for (const category of await menCategories.all()) {
      await expect(category).toBeVisible();
    }
  });
});

// 1.4 FIXME
test("A user can successfully add an item to their cart", { tag: '@e2e' }, async ({ page }) => {
  const po = new PageObject(page);

  await test.step("Given the user is on the homepage", async () => {
    await page.goto('/');
  });

  const { expectedName, expectedPrice } = await test.step("When the user adds the first product to the cart", async () => {
    const firstProduct = page.locator(po.productCard).first();
    await firstProduct.scrollIntoViewIfNeeded();

    const name = await firstProduct.locator(po.productName).textContent();
    const price = await firstProduct.locator(po.productPrice).textContent();

    await firstProduct.hover();
    await firstProduct.locator(po.addToCart).click();

    await page.locator(po.viewCartLink).click();
    await page.waitForURL('**/view_cart');

    return { expectedName: name!, expectedPrice: price! };
  });

  await test.step("Then the product appears in the cart with correct details", async () => {
    await expect(page.locator(po.cartRow)).toHaveCount(1);
    await expect(page.locator(po.emptyCart)).not.toBeVisible();

    await expect(page.locator(po.cartDescription).first()).toHaveText(expectedName);
    await expect(page.locator(po.cartPrice).first()).toHaveText(expectedPrice);
    await expect(page.locator(po.cartQuantity).first()).toHaveText("1");
    await expect(page.locator(po.cartTotalPrice).first()).toHaveText(expectedPrice);
  });
});
