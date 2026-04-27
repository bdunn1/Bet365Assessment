import { test, expect } from "@playwright/test";

// 1.1 FIXME
test("Status Code 200", async ({request}) => {
    const response = await request.get("https://automationexercise.com/api/productsList");

    const { responseCode, products } = await response.json();

    expect(responseCode).toBe(200);
    expect(products.length).toEqual(34);

    //this test should instead assert that the following categories are returned: Tops, Tshirts, Dress, Tops & Shirts, Jeans, Saree

    const categories = [...new Set(products.map((product: any) => product.category.category))];
    expect(categories).toEqual(["Tops", "Tshirts", "Dress", "Tops & Shirts", "Jeans", "Saree"]);
})

// 1.2 FIXME
test("GET requests succeed", async ({ request }) => {
    const endpoints = [
        { name: "products list", url: "https://automationexercise.com/api/productsList" },
        { name: "brands list", url: "https://automationexercise.com/api/brandsList" },
        { name: "user detail", url: "https://automationexercise.com/api/getUserDetailByEmail?email=test@test.com" },
    ];

    for (const endpoint of endpoints) {
        await test.step(`${endpoint.name} returns response code 200`, async () => {
            const response = await request.get(endpoint.url);
            const { responseCode } = await response.json();

            expect(responseCode).toBe(200);
        });
    }
})
