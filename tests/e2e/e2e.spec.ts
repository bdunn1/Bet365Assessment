import { test, expect } from '@playwright/test';
import { PageObject } from '../pageObjects/PageObject';

// 1.3 FIXME
test('Mens category has the expected clothing categories', async ({ page }) => {
  const po = new PageObject(page);
  // Block ads before navigation so they never load and can't intercept clicks
  await po.blockAds();

  await page.goto('https://automationexercise.com/');

  // Use evaluate to fire a real DOM click — Bootstrap's jQuery handler ignores Playwright's synthetic events
  await page.evaluate(() => {
    (document.querySelector("a[href='#Men']") as HTMLElement)?.click();
  });
  await page.locator(po.menCategories).first().waitFor({ state: 'visible' });

  //Expect the Tshirts and Jeans category
  const categories = await page.locator(po.menCategories).all();

  await expect(categories.length).toEqual(2);
  let menCategories = [];
  for (let c of categories) {
    menCategories.push((await c.textContent())?.trim());
  }

  await expect(menCategories).toStrictEqual(["Tshirts", "Jeans"]);

  for (let c of categories) {
    await expect(c).toBeVisible();
  }
});

// 1.4 FIXME
test("A user can successfully add an item to their cart", async ({ page }) => {
  const po = new PageObject(page);
  // Block ads before navigation so they never load and can't intercept clicks
  await po.blockAds();

  await page.goto('https://automationexercise.com/');

  // Use evaluate to fire a real DOM click — Bootstrap's jQuery handler ignores Playwright's synthetic events
  await page.evaluate(() => {
    (document.querySelector('[data-product-id="1"]') as HTMLElement)?.click();
  });

  // Confirm the cart modal appeared and navigate to cart
  await page.locator('#cartModal').waitFor({ state: 'visible' });
  await page.locator('#cartModal a[href="/view_cart"]').click();
  await page.waitForURL('**/view_cart');

  // Verify the product is in the cart
  await expect(page.locator('#cart_info_table tbody tr')).toHaveCount(1);
  await expect(page.locator('.cart_description h4 a').first()).toHaveText('Blue Top');
})
