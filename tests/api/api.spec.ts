import { test, expect } from "@playwright/test";

// 1.1 FIXME
// Issue: category assertion was hardcoded to toBe("Saree") for every product, but the API returns
// products across 6 different categories — this caused the test to fail for all non-Saree products.
// Fix: define the full list of expected categories and assert.
test("Status Code 200", async ({ request }) => {
    const response = await request.get("https://automationexercise.com/api/productsList");

    const { responseCode, products } = await response.json();

    const expectedCategories = ["Tops", "Tshirts", "Dress", "Tops & Shirts", "Jeans", "Saree"];

    expect(responseCode).toBe(200);
    expect(products.length).toEqual(34);
    for (const p of products) {
        expect(expectedCategories).toContain(p.category.category);
    }
});

// 1.2 FIXME
// Issue: three near-identical GET requests were written sequentially in one test with inconsistent assertion styles (.toBe vs .toEqual
// Fix: extracted endpoints into an array and used a test.describe loop so each endpoint gets its
// own isolated, clearly named test — easier to maintain and pinpoints which endpoint fails.
const endpoints = [
    { name: "productsList", url: "https://automationexercise.com/api/productsList" },
    { name: "brandsList", url: "https://automationexercise.com/api/brandsList" },
    { name: "getUserDetailByEmail", url: "https://automationexercise.com/api/getUserDetailByEmail?email=test@test.com" },
];

test.describe("GET requests succeed", () => {
    for (const endpoint of endpoints) {
        test(`${endpoint.name} returns 200`, async ({ request }) => {
            const response = await request.get(endpoint.url);
            const { responseCode } = await response.json();
            expect(responseCode).toBe(200);
        });
    }
});