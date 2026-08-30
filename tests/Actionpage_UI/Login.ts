import { expect, Page } from "@playwright/test";
import { methods } from "../utility_UI/methods";
import { loginloc } from "../Locator_UI/LoginLoc";
import { Register } from "./Register";
import { AssertionError } from "node:assert/strict";
import { pages } from "../objectmanage_UI/pages";

export class login{

    page:Page
    Logints:loginloc
    Register:Register
    now:any
    methods:methods


    constructor(page:Page,Register:Register,methods:methods){
       
        this.page=page
        this.Logints=new loginloc(this.page)
        this.Register=Register
        this.now = new Date()
        this.methods=methods
    }

    async dologin(){
        await this.methods.waitfortimeout(1000)
        await this.methods.click(await this.Logints.Loginbtn)
        await this.methods.waitfortimeout(1000)
        await this.methods.sendkeys( this.Logints.Email,`${this.Register.name}@gmail.com`)
        await this.methods.waitfortimeout(1000)
        await this.methods.sendkeys( this.Logints.Userpassword,`${this.Register.name}@1234`)
        await this.methods.waitfortimeout(1000)
        await this.methods.click(this.Logints.Loginbtn1)
        await this.methods.waitfortimeout(1000)

        try{
            this.methods.elementvisible("div[class$='card'] button i[class*='shopping-cart']",6000)
        //    await this.page.screenshot({path:`./successscreenshot/loginpage${this.now.getHours()}_${this.now.getMinutes()}_${this.now.getSeconds()}.png`,fullPage:true})
        }
        catch(error)
        {
          await this.page.screenshot({path:`./failurescreenshot/loginError${this.now.getHours()}_${this.now.getMinutes()}_${this.now.getSeconds()}.png`,fullPage:true})
    }
        }
    }

