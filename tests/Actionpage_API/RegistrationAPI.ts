import { APIRequestContext, expect } from "@playwright/test"
import { faker, th } from "@faker-js/faker";
import { apidata } from "../DATA_API/dataregapi";


export class RegAPI
{
    Request:APIRequestContext
    Regdata:apidata
    useremail:any
    password:any
    
    constructor(Request:APIRequestContext){
        this.Request=Request
        this.Regdata=new apidata()
        this.useremail=""
        this.password=""
    }

    async doregister()
    {
        const regapidata=await this.Regdata.regdata()
        console.log("Register API:", process.env.RegisterAPI);

      const Registerresponse =  await this.Request.post(process.env.RegisterAPI!,
        {
            data:regapidata,
        headers:{
            "content-type":"application/json"
        }
    });

       this.useremail= regapidata.userEmail
       this.password = regapidata.userPassword

       console.log(this.useremail)
       console.log(this.password)
       const body = await Registerresponse.json()
       console.log(body)
       
       expect(Registerresponse.status()).toBe(200)
       
       expect(body.message).toEqual("Registered Successfully")
       
    }
}