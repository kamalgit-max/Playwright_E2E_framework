import { test,Page } from "@playwright/test";
import data from "./Data/data.json";
import { Register } from "./Actionpage/Register";
import { pages } from "./objectmanage/pages";


test.beforeEach(async({page})=>{
  await page.goto("./")
  await page.waitForLoadState('load')
})

data.products.forEach((product)=>{
  test(`Add Product -${product.Name.join(",")}`,async({page})=>
    {
    test.setTimeout(500000)
    const pp = new pages(page)
    await pp.Register.DoRegister()
    await pp.Login.dologin()
    await pp.prodcut.addproduct(product.Name,product.QTY)
    await pp.prodcut.navigatecart()
    await pp.payment.dopayment()

  })

})
