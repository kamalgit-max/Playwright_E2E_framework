import { APIRequestContext, expect } from "@playwright/test";
import { RegAPI } from "./RegistrationAPI";

export class loginapi{
    Request:APIRequestContext
    RegAPI:RegAPI
    token:any
    userid:any


    constructor(Request:APIRequestContext,RegAPI:RegAPI){
        this.Request=Request
        this.RegAPI=RegAPI
        this.token=""
        this.userid=""

    }

    async dologin()
    {

        console.log("loginpageuseremail=>",this.RegAPI.useremail)
        console.log("loginpageuserpassword=>",this.RegAPI.password)

       const loginresponse = await this.Request.post(process.env.loginAPI!, 
        {
          data:await this.RegAPI.Regdata.logdata(this.RegAPI.useremail,this.RegAPI.password),
          headers:{
            "content-type":"application/json"
          }
        });

        const logbody = await loginresponse.json()

        console.log(logbody)

        expect(loginresponse.status()).toBe(200)

        this.token = logbody.token
        this.userid = logbody.userId

        expect(logbody.message).toEqual("Login Successfully")
        
    }
    
}