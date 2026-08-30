import { Page } from "@playwright/test";
import { Register } from "../Actionpage_UI/Register";
import { login } from "../Actionpage_UI/Login";
import { product } from "../Actionpage_UI/Product";
import { methods } from "../utility_UI/methods";
import { payment } from "../Actionpage_UI/payment";

export class pages
{
    page:Page
    Register:Register
    Login:login
    prodcut:product
    methods:methods
    payment:payment
    constructor(page:Page)
    {
      this.page=page
      this.methods=new methods(page)
      this.Register=new Register(page,this.methods)
      this.Login=new login(page,this.Register,this.methods)
      this.prodcut=new product(page,this.methods)
      this.payment=new payment(page,this.Register,this.methods)
    }
}