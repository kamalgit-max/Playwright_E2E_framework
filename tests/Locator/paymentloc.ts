import { Locator, Page } from "@playwright/test";

export class paymentloc{


    page:Page
    expmonth:string
    expdate:string
    cvvandname:Locator
    country:Locator
    placeorder:Locator
    constructor(page:Page)
    {
        this.page=page
        this.expmonth="select:nth-child(2)"
        this.expdate="select:nth-child(3)"
        this.country=this.page.locator("input:nth-child(1)")
        this.placeorder=this.page.locator("//a[text()='Place Order ']")
        this.cvvandname = this.page.locator("div[class$='form__cc'] input[class='input txt']")

    }
}