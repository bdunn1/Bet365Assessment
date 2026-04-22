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
})

// 1.2 FIXME
test("GET requests succeed", async ({ request }) => {
    let response = await request.get("https://automationexercise.com/api/productsList");

    const responseCode = (await response.json()).responseCode;
    expect(responseCode).toBe(200);

    response = await request.get("https://automationexercise.com/api/brandsList");

    const responseCode1 = (await response.json()).responseCode;
    expect(responseCode1).toEqual(200);

    response = await request.get("https://automationexercise.com/api/getUserDetailByEmail?email=test@test.com");

    const responseCode2 = (await response.json()).responseCode;
    expect(responseCode2).toEqual(200);
})
