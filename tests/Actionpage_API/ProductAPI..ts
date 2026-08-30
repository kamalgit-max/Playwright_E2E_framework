import { APIRequestContext, expect } from "@playwright/test"
import { RegAPI } from "./RegistrationAPI"
import { loginapi } from "./LoginAPI"

export class productapi{
    Request:APIRequestContext
    RegAPI:RegAPI
    Logapi:loginapi
    productIds: string[] = []


    constructor(Request:APIRequestContext,RegAPI:RegAPI,Logapi:loginapi){
        this.Request=Request
        this.RegAPI=RegAPI
        this.Logapi=Logapi
        this.productIds=[]

    }

    async fetchproduct(name:string[])
    {
       const fetchresponse = await this.Request.post(process.env.getallproduct!,
            {
                data:await this.RegAPI.Regdata.fetchproddata(),
                headers:{
                    "authorization": `${this.Logapi.token}`
                }
            },
            
        );

         const productfetchbody = await fetchresponse.json()
         console.log(productfetchbody)

        expect(fetchresponse.status()).toBe(200)
       
        expect(productfetchbody.message).toEqual("All Products fetched Successfully")

        for(let j=0;j<name.length;j++){
            for(let i=0;i<productfetchbody.data.length;i++){
                if(productfetchbody.data[i].productName==name[j])
                {
                    console.log(productfetchbody.data[i]._id)
                    this.productIds.push(productfetchbody.data[i]._id)

                }
            }
            
        }
    }

    async addproductcart(qty:number)
    {
        console.log(this.productIds.length)
        for(let i=0;i<this.productIds.length;i++){
            for(let j=0;j<qty;j++)
            {
                const addtocartresponse = await this.Request.post(process.env.addtocart!,
                    {
                        data:{
                            "_id":`${this.Logapi.userid}`,
                            product:{
                                "_id":this.productIds[i]
                            }

                        },
                        headers:{
                    "authorization": `${this.Logapi.token}`
                }
                    });

                const cartresponse = await addtocartresponse.json()

                console.log(cartresponse)

            }
        }
    }

  async placeorder()
  {
    const orders=[]

    for(let k=0;k<this.productIds.length;k++)
    {
        orders.push({
            country:"india",
            productOrderedId: this.productIds[k]
        })
    }

    const placeorderresponse = await this.Request.post(process.env.placeorder!,
        {
        data:{
            "orders":orders
        },
         headers:{
            "authorization": `${this.Logapi.token}`
        }

    });

    const placeorderresponse1 = await placeorderresponse.json()
    console.log(placeorderresponse1)

  }


}