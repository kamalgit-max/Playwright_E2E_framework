import { Locator, Page } from "@playwright/test";

export class ProductLoc{
    page:Page
    Allproducts:Locator
    cartbtn:Locator
    cartbtn1:Locator
    Alert:Locator
    checkout:Locator
    constructor(page:Page)
    {
       this.page=page
       this.Allproducts = this.page.locator("div[class*='col-lg-4']")
       this.cartbtn=this.page.locator("li button[routerlink$='/dashboard/cart']")
       this.Alert=this.page.locator("div[role='alert']")
       this.checkout = this.page.locator("//button[text()='Checkout']")
       this.cartbtn1= this.page.locator("div[class$='card'] button i[class*='shopping-cart']")
    }


}