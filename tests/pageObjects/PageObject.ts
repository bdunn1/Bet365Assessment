import { Page } from "@playwright/test";

export class PageObject {
    readonly accordian: string = "#accordian";
    readonly collapse: string = "[data-parent='#accordian']";
    readonly menHeading: string = "a[href='#Men']";
    readonly men: string = "#Men";
    readonly menCategories: string = "#Men li";

    readonly productCard: string = ".features_items .product-image-wrapper";
    readonly productName: string = ".productinfo p";
    readonly productPrice: string = ".productinfo h2";
    readonly addToCart: string = ".overlay-content .add-to-cart";
    readonly viewCartLink: string = "#cartModal a[href='/view_cart']";
    readonly cartRow: string = "#cart_info_table tbody tr";
    readonly cartDescription: string = ".cart_description h4 a";
    readonly cartPrice: string = ".cart_price p";
    readonly cartQuantity: string = ".cart_quantity button";
    readonly cartTotalPrice: string = ".cart_total_price";
    readonly emptyCart: string = "#empty_cart";

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async blockAds() {
        await this.page.route(/googlesyndication|doubleclick/, route => route.abort());
    }
}
