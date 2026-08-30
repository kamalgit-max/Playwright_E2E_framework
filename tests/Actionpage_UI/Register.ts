import { expect, Page } from "@playwright/test";
import { RegisterLoc } from "../Locator_UI/RegisterLoc";
import { faker, th } from "@faker-js/faker";
import { methods } from "../utility_UI/methods";
import { pages } from "../objectmanage_UI/pages";


export class Register
{
  RegisterLoc:RegisterLoc
  methods:methods
  page:Page
  gender:any
  name:any
  lname:any
  now:any

  constructor(page:Page,methods:methods){
    
    this.page=page
    this.RegisterLoc=new RegisterLoc(page)
    this.methods=methods
    this.gender=""
    this.name=""
    this.lname=""
    this.now=new Date()

  }

  async DoRegister()
  {
    this.gender = faker.helpers.arrayElement(['male','female']) as 'male' | 'female'
    this.name = faker.person.firstName(this.gender).replaceAll(/[^a-zA-Z0-9]/g,"")
    this.lname = faker.person.lastName(this.gender).replaceAll(/[^a-zA-Z0-9]/g,"")

    await this.methods.click(this.RegisterLoc.Registerlink)
    await this.methods.elementvisible("#firstName",2000)
    await this.methods.sendkeys(this.RegisterLoc.FirstName,this.name)
    await this.methods.waitfortimeout(1000)
    await this.methods.sendkeys(this.RegisterLoc.LastName,this.lname)
    await this.methods.waitfortimeout(1000)
    await this.methods.sendkeys(this.RegisterLoc.UserEmail,`${this.name}@gmail.com`)
    await this.methods.waitfortimeout(1000)
    await this.methods.sendkeys(this.RegisterLoc.UserMobile,"9791731883")
    await this.methods.waitfortimeout(1000)
    await this.methods.dropdown(this.RegisterLoc.Occupation,"Student")
    await this.methods.waitfortimeout(1000)
    if(this.gender=='male'){
     await this.methods.click(await this.page.locator(`input[value*='Male']`))
    await this.methods.waitfortimeout(1000)

    }
    else{
        await this.methods.click(await this.page.locator(`input[value*='Female']`))
         await this.methods.waitfortimeout(1000)
    }

    await this.methods.sendkeys(this.RegisterLoc.UserPassword,`${this.name}@1234`)
    await this.methods.waitfortimeout(1000)
    await this.methods.sendkeys(this.RegisterLoc.ConfirmPassword,`${this.name}@1234`)
    await this.methods.waitfortimeout(1000)
    await this.methods.click(this.RegisterLoc.Checkbox)
    await this.methods.click(this.RegisterLoc.Register)
    try{
       await this.methods.elementvisible("h1[class$='headcolor']",2000)
       await expect(await this.RegisterLoc.Successmsg.textContent()).toEqual("Account Created Successfully")
      // await this.page.screenshot({path:`./successscreenshot/Registerpage${now.getHours()}_${now.getMinutes()}_${now.getSeconds()}.png`,fullPage:true})
    }
    catch(error){
        await this.page.screenshot({path:`./failurescreenshot/RegError${this.now.getHours()}_${this.now.getMinutes()}_${this.now.getSeconds()}.png`,fullPage:true})
    }


   await this.methods.waitfortimeout(2000)

  }

}