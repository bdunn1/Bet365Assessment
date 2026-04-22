import { Page } from "@playwright/test";

export class PageObject {
    readonly accordian: string = "#accordian";
    readonly collapse: string = "[data-parent='#accordian']";
    readonly menHeading: string = "a[href='#Men']";
    readonly men: string = "#Men";
    readonly menCategories: string = "#Men li";

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
}
