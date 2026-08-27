import { Locator, LocatorScreenshotOptions, Page } from "@playwright/test";

export class loginloc{
    page:Page
    Loginbtn:Locator
    Loginbtn1:Locator
    Email:Locator
    Userpassword:Locator
    constructor(page:Page){
        this.page=page
        this.Loginbtn = this.page.locator("//button[text()='Login']")
        this.Email = this.page.locator("#userEmail")
        this.Userpassword=this.page.locator("#userPassword")
        this.Loginbtn1=this.page.locator("#login")
    }
}