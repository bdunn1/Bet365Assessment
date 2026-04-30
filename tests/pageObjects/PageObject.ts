import { Page } from "@playwright/test";

export class PageObject {
    readonly accordian: string = "#accordian";
    readonly collapse: string = "[data-parent='#accordian']";
    readonly men: string = "#Men";
    readonly menHeading: string = "a[href='#Men']";
    readonly menCategories: string = "#Men li";

    readonly productCard: string = ".features_items .product-image-wrapper";
    readonly productName: string = ".productinfo p";
    readonly addToCart: string = ".overlay-content .add-to-cart";
    readonly cartModal: string = "#cartModal";
    readonly viewCartModal: string = "#cartModal a[href='/view_cart']";
    readonly cartRows: string = "#cart_info_table tbody tr";
    readonly cartProductName: string = ".cart_description h4 a";

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async blockAds() {
        await this.page.route(/googlesyndication|doubleclick/, route => route.abort());
    }
}