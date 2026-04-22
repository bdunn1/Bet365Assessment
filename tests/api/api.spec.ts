import { test, expect } from "@playwright/test";

// 1.1 FIXME
test("Status Code 200", async ({request}) => {
    const response = await request.get("https://automationexercise.com/api/productsList");

    const { responseCode, products } = await response.json();

    expect(responseCode).toBe(200);
    expect(products.length).toEqual(34);

    const expectedCategories = ["Tops", "Tshirts", "Dress", "Tops & Shirts", "Jeans", "Saree"];
    const actualCategories = [...new Set(products.map((p: any) => p.category.category))];

    expect(actualCategories).toEqual(expect.arrayContaining(expectedCategories));
});

// 1.2 FIXME
test.describe("GET requests succeed", () => {
    const endpoints = [
        { name: "productsList", url: "https://automationexercise.com/api/productsList" },
        { name: "brandsList", url: "https://automationexercise.com/api/brandsList" },
        { name: "getUserDetailByEmail", url: "https://automationexercise.com/api/getUserDetailByEmail?email=test@test.com" },
    ];

    for (const { name, url } of endpoints) {
        test(`${name} returns 200`, async ({ request }) => {
            const response = await request.get(url);
            const { responseCode } = await response.json();
            expect(responseCode).toBe(200);
        });
    }
});
