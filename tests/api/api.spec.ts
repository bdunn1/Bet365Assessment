import { test, expect } from "@playwright/test";

type Product = {
    id: number;
    name: string;
    category: {
        category: string;
    };
};

type ProductsListResponse = {
    responseCode: number;
    products: Product[];
};

test("Status Code 200", async ({request}) => {
    const response = await request.get("https://automationexercise.com/api/productsList");
    const { responseCode, products } = await response.json() as ProductsListResponse;

    expect(responseCode).toBe(200);
    expect(products.length).toEqual(34);
    
    const expectedCategories = ["Tops", "Tshirts", "Dress", "Tops & Shirts", "Jeans", "Saree"];
    const actualCategories = new Set(products.map(p => p.category.category));
    
    for (let category of expectedCategories) {
        expect(actualCategories.has(category)).toBe(true);
    }
    
    expect(products[0]).toHaveProperty('id');
    expect(products[0]).toHaveProperty('name');
});

test("GET requests succeed", async ({ request }) => {
    const endpoints = [
        "https://automationexercise.com/api/productsList",
        "https://automationexercise.com/api/brandsList", 
        "https://automationexercise.com/api/getUserDetailByEmail?email=test@test.com"
    ];

    for (let endpoint of endpoints) {
        const response = await request.get(endpoint);
        const { responseCode } = await response.json();
        expect(responseCode).toBe(200);
    }
});
