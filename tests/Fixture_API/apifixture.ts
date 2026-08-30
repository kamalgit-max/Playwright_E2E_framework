
import {test as base ,expect} from "@playwright/test"
import { RegAPI } from "../Actionpage_API/RegistrationAPI"
import { loginapi } from "../Actionpage_API/LoginAPI"
import { request } from "node:http"
import { productapi } from "../Actionpage_API/ProductAPI."


type myfixture = {
    regAPI:RegAPI
    LogAPI:loginapi
    ProductAPI:productapi
}

export const test = base.extend<myfixture>({

    regAPI: async({request},use)=>{
        const regAPI = new RegAPI(request)
        await use(regAPI)
    },

    LogAPI: async({request,regAPI},use)=>{
        const LogAPI= new loginapi(request,regAPI)
        await use(LogAPI)
    },


   ProductAPI: async({request,regAPI,LogAPI},use)=>{
        const ProductAPI= new productapi(request,regAPI,LogAPI)
        await use(ProductAPI)
    },


});

export { expect };