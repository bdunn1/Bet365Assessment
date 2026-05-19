import { Page } from "@playwright/test";

export class PageObject {
    readonly accordian: string = "#accordian";
    readonly collapse: string = "[data-parent='#accordian']";
    readonly men: string = "#Men"
    readonly menToggle: string = "a[href='#Men']"
    readonly menCategories: string = "#Men li"
    readonly featuredProductCard: string = ".features_items .col-sm-4"
    readonly addToCartButton: string = ".overlay-content a.add-to-cart"
    readonly cartModal: string = "#cartModal"
    readonly viewCartLink: string = "#cartModal a[href='/view_cart']"
    readonly cartProductName: string = "#cart_info_table .cart_description h4 a"

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
}