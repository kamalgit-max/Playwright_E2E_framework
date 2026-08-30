import { test} from "./Fixture_UI/fixture";
import data from "./Data/data.json";


test.beforeEach(async({page})=>{
  await page.goto("./")
  await page.waitForLoadState('load')
})

data.products.forEach((product)=>{
  test(`Add Product -${product.Name.join(",")}`,async({pp})=>
    {
    test.setTimeout(500000)
    // const pp = new pages(page)
    await pp.Register.DoRegister()
    await pp.Login.dologin()
    await pp.prodcut.addproduct(product.Name,product.QTY)
    await pp.prodcut.navigatecart()
    await pp.payment.dopayment()

  })

})
