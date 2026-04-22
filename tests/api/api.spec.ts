import { test, expect } from "@playwright/test";

// 1.1 FIXME
test("Status Code 200", { tag: "@api" }, async ({ request }) => {
    const response = await request.get("/api/productsList");
    const { responseCode, products } = await response.json();

    await test.step("Validate response code and product count", () => {
        expect(responseCode).toBe(200);
        expect(products.length).toEqual(34);
    });

    await test.step("Validate all expected categories are present", () => {
        const expectedCategories = ["Tops", "Tshirts", "Dress", "Tops & Shirts", "Jeans", "Saree"];
        const actualCategories = [...new Set(products.map((p: any) => p.category.category))];
        expect(actualCategories).toEqual(expect.arrayContaining(expectedCategories));
    });

    await test.step("Validate product contract", () => {
        const productSchema = expect.objectContaining({
            id: expect.any(Number),
            name: expect.any(String),
            price: expect.any(String),
            brand: expect.any(String),
            category: expect.objectContaining({
                category: expect.any(String),
                usertype: expect.objectContaining({
                    usertype: expect.any(String),
                }),
            }),
        });

        for (const product of products) {
            expect(product).toEqual(productSchema);
        }
    });
});

// 1.2 FIXME
test.describe("GET requests succeed", () => {
    const endpoints = [
        { name: "productsList", path: "/api/productsList" },
        { name: "brandsList", path: "/api/brandsList" },
        { name: "getUserDetailByEmail", path: "/api/getUserDetailByEmail?email=test@test.com" },
    ];

    for (const { name, path } of endpoints) {
        test(`${name} returns 200`, { tag: "@api" }, async ({ request }) => {
            const response = await request.get(path);

            expect(response.ok(), `${name} HTTP response should be successful`).toBeTruthy();

            const { responseCode } = await response.json();
            expect(responseCode, `${name} JSON responseCode should be 200`).toBe(200);
        });
    }
});
