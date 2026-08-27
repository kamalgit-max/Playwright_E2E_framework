import { Locator, Page } from "@playwright/test";

export class methods
{
    page:Page

    constructor(page:Page)
    {
        this.page=page
    }

    async waitfortimeout(timeout:number){
        await this.page.waitForTimeout(timeout)
    }

    async scroll(loc:Locator){
        await loc.scrollIntoViewIfNeeded()
    }

    async dropdown(value:string,value1:string){
        await this.page.selectOption(value,value1)
    }

    async click(loc:Locator){
        await loc.click()
    }

    async sendkeys(loc:Locator,value:string){
        await loc.fill(value)
         
    }

    async selectorvisible(Value:string,timeout1:number){
        await this.page.waitForSelector(Value,{timeout:timeout1})
    }

    async elementvisible(value:string,timeout1:number){
        await this.page.locator(value).first().waitFor({state:'visible',timeout:timeout1})
    }

    async elementinvisible(value:string,timeout1:number){
        await this.page.locator(value).waitFor({state:'hidden',timeout:timeout1})
    }


}