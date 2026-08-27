import { Locator, Page } from "@playwright/test";

export class RegisterLoc{

    page:Page
    Registerlink:Locator
    FirstName:Locator
    LastName:Locator
    UserEmail:Locator
    Occupation:string
    Male:Locator
    UserPassword:Locator
    ConfirmPassword:Locator
    Checkbox:Locator
    Register:Locator
    UserMobile:Locator
    Successmsg:Locator

    constructor(page:Page){
        this.page=page
        this.Registerlink = page.locator(".text-reset")
        this.FirstName = page.locator("#firstName")
        this.LastName = page.locator("#lastName")
        this.UserEmail = page.locator("#userEmail")
        this.Occupation = "select[formcontrolname$='occupation']"
        this.Male=page.locator("input[value$='Male']")
        this.UserPassword = page.locator("#userPassword")
        this.ConfirmPassword = page.locator("#confirmPassword")
        this.Checkbox = page.locator("input[type*='checkbox']")
        this.Register = page.locator("#login")
        this.UserMobile = page.locator("#userMobile")
        this.Successmsg = page.locator("h1[class$='headcolor']")

    }
}