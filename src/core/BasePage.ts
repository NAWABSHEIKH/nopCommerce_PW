import { Locator, Page } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

// -------------------------
// Actions
// -------------------------

    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    async fill(locator: Locator, text: string): Promise<void> {
        await locator.fill(text);
    }

    async hover(locator:Locator):Promise<void>{
        return await locator.hover();
    }

// -------------------------
// Information
// -------------------------

    async getText(locator:Locator):Promise<string|null>{
        // return (await locator.textContent())!; When you are 100% sure that the return value will always be string, then use !
            return await locator.textContent();
    }

    async isVisible(locator:Locator):Promise<boolean>{
        return await locator.isVisible();
    }




}