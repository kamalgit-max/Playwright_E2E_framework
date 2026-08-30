import {test} from "./Fixture_API/apifixture"
import data from "./Data/data.json"


data.products.forEach((products)=>{
    
    test(`fullapiflow-${products.Name.join(",")}`,async({regAPI,LogAPI,ProductAPI})=>
{

     await regAPI.doregister()
     await LogAPI.dologin()
     await ProductAPI.fetchproduct(products.Name)
     await ProductAPI.addproductcart(products.QTY)
     await ProductAPI.placeorder()

    
});

})
