import { Page } from "@playwright/test";
import { paymentloc } from "../Locator_UI/paymentloc";
import { methods } from "../utility_UI/methods";
import { pages } from "../objectmanage_UI/pages";
import { Register } from "./Register";

export class payment{

    page:Page
    paymentloc:paymentloc
    Register: Register;
    methods:methods

    constructor(page:Page,Register:Register,methods:methods){
        
        this.page=page
        this.paymentloc=new paymentloc(this.page)
        this.Register=Register
        this.methods=methods
    }

    async dopayment(){

        await this.methods.dropdown(this.paymentloc.expmonth,"10")
        await this.methods.waitfortimeout(1000)
        await this.methods.dropdown(this.paymentloc.expdate,"28")
        await this.methods.waitfortimeout(1000)
        await this.methods.sendkeys(this.paymentloc.cvvandname.nth(0),"737")
        await this.methods.sendkeys(this.paymentloc.cvvandname.nth(1),this.Register.name)
        await this.methods.waitfortimeout(1000)
        await this.methods.sendkeys(this.paymentloc.country,"india")
        await this.methods.waitfortimeout(2000)
        await this.paymentloc.country.press("Enter")
        await this.paymentloc.country.press("Enter")
        await this.methods.waitfortimeout(1000)
        await this.methods.click(this.paymentloc.placeorder)
        await this.methods.waitfortimeout(1000)
        await this.page.screenshot({path:`./sucessscreenshot/confirmationpage${this.Register.now.getHours()}_${this.Register.now.getMinutes()}_${this.Register.now.getSeconds()}.png`,fullPage:true})



        //  await this.paymentloc.country.press("Enter")



        
    }
}