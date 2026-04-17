import { test, expect } from "@playwright/test";

// 1.1 FIXME
test("Status Code 200", async ({ request }) => {
    const response = await request.get("https://automationexercise.com/api/productsList");

    const { responseCode, products } = await response.json();

    expect(responseCode).toBe(200);
    expect(products.length).toEqual(34);
    const categories = [...new Set(products.map((p: any) => p.category.category))];
    expect(categories).toEqual(expect.arrayContaining(["Tops", "Tshirts", "Dress", "Tops & Shirts", "Jeans", "Saree"]));
})

// 1.2 FIXME
test("GET requests succeed", async ({ request }) => {
    // Fire all three requests simultaneously rather than sequentially
    const [products, brands, user] = await Promise.all([
        request.get("https://automationexercise.com/api/productsList"),
        request.get("https://automationexercise.com/api/brandsList"),
        request.get("https://automationexercise.com/api/getUserDetailByEmail?email=test@test.com"),
    ]);

    // Parse all responses in parallel too
    const [productsCode, brandsCode, userCode] = await Promise.all([
        products.json().then((r: any) => r.responseCode),
        brands.json().then((r: any) => r.responseCode),
        user.json().then((r: any) => r.responseCode),
    ]);

    expect(productsCode).toBe(200);
    expect(brandsCode).toBe(200);
    expect(userCode).toBe(200);
})