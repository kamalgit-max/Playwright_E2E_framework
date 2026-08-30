import { expect, Page } from "@playwright/test";
import data from "../Data/data.json"
import { ProductLoc } from "../Locator_UI/ProductLoc";
import { methods } from "../utility_UI/methods";
import { pages } from "../objectmanage_UI/pages";

export class product{
    page:Page
    productloc:ProductLoc
    flag:number
    methods: methods;
    constructor(page:Page,methods:methods)
    {
       
        this.page=page
        this.productloc=new ProductLoc(page)
        this.flag=0
        this.methods=methods
    }

    async addproduct(Productnames:string[],Productqty:number)
    {
    for (let i = 0; i < Productnames.length; i++) 
        {

    for (let j = 0; j < await this.productloc.Allproducts.count(); j++) {

        const productName =
            await this.productloc.Allproducts.nth(j).locator("h5").textContent();

        if (productName?.trim() === Productnames[i].trim()) {

            for (let k = 0; k < Productqty; k++) {

                await this.methods.click(this.productloc.cartbtn1.nth(j));

                await this.methods.elementvisible("div[role='alert']", 2000);

                expect(
                    await this.page.locator("div[role='alert']").textContent()
                ).toEqual(" Product Added To Cart ");

                await this.methods.waitfortimeout(2000);
            }

            console.log(`${Productnames[i]} added ${Productqty} times`);

            break;
        }
    }
}
}

async navigatecart()
    {
        await this.methods.click(this.productloc.cartbtn)
        await this.methods.waitfortimeout(2000)
        await this.methods.click(this.productloc.checkout)
    }
}
