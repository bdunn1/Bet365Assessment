import { Page } from "@playwright/test";

export class PageObject {
    readonly accordian: string = "#accordian";
    readonly collapse: string = "[data-parent='#accordian']";
    readonly men: string = "#Men"
    readonly menCategories: string = "#Men li"

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Must be called before page.goto() — aborts Google ad requests before they load
    async blockAds() {
        await this.page.route('**/*googlesyndication*', route => route.abort());
        await this.page.route('**/*doubleclick*', route => route.abort());
    }

    // Waits up to 3s for the ad iframe to appear, then presses Escape to close it
    async dismissAds() {
        await this.page.locator('#aswift_1').waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
        await this.page.keyboard.press('Escape');
    }
}