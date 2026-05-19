import { test, expect, type APIRequestContext } from "@playwright/test";

const API_BASE = "https://automationexercise.com/api";

async function expectGetReturns200(request: APIRequestContext, path: string) {
    const response = await request.get(`${API_BASE}${path}`);
    expect(response.status()).toBe(200);
    const { responseCode } = await response.json();
    expect(responseCode).toBe(200);
}

// 1.1 FIXME (fixed)
// Issue: The test asserted every product had category "Saree", but productsList returns
// all 34 products across six categories (Tops, Tshirts, Dress, etc.). Only 3 are Saree,
// so the loop failed on the first product ("Tops").
// Fix: Per REQUIREMENTS.md 1.1, assert the response includes all expected category
// values by collecting unique category names from the payload and comparing to the spec.
test("Status Code 200", async ({request}) => {
    const response = await request.get("https://automationexercise.com/api/productsList");

    const { responseCode, products } = await response.json();

    expect(responseCode).toBe(200);
    expect(products.length).toEqual(34);
    const expectedCategories = ["Tops", "Tshirts", "Dress", "Tops & Shirts", "Jeans", "Saree"];
    const actualCategories = [...new Set(products.map((p) => p.category.category))];
    expect(actualCategories.sort()).toEqual(expectedCategories.sort());
})

// 1.2 FIXME (improved)
// Issue: Test passed but duplicated the same GET/parse/assert flow three times with a
// reused `let response`, mixed matchers (toBe vs toEqual), and only the JSON responseCode
// was checked—not HTTP status. A failure would not show which endpoint broke.
// Fix: Shared helper asserts HTTP 200 and body responseCode; test.each maps one case per
// endpoint in REQUIREMENTS.md 1.2 for clearer reports and easier maintenance.
const getEndpointsReturning200 = [
    ["productsList", "/productsList"],
    ["brandsList", "/brandsList"],
    ["getUserDetailByEmail", "/getUserDetailByEmail?email=test@test.com"],
] as const;

test.describe("GET requests succeed", () => {
    for (const [endpoint, path] of getEndpointsReturning200) {
        test(`${endpoint} returns 200`, async ({ request }) => {
            await expectGetReturns200(request, path);
        });
    }
});