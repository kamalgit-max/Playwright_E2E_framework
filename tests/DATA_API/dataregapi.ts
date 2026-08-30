import { faker, th } from "@faker-js/faker";


export class apidata{

    gender:any
    name:any
    lname:any

    constructor(){
    this.gender=""
    this.name=""
    this.lname=""
    }

    async regdata()
    {
    this.gender = faker.helpers.arrayElement(['male','female']) as 'male' | 'female'
    this.name = faker.person.firstName(this.gender).replaceAll(/[^a-zA-Z0-9]/g,"")
    this.lname = faker.person.lastName(this.gender).replaceAll(/[^a-zA-Z0-9]/g,"")
     if(this.gender=='male'){
        this.gender = "Male"
    }
    else{
        this.gender = "Female"
    }
    return  {
            "firstName":`${this.name}`,
            "lastName":`${this.lname}`,
            "userEmail":`${this.name}@gmail.com`,
            "userRole":"customer",
            "occupation":"Engineer",
            "gender":`${this.gender}`,
            "userMobile":"9876543110",
            "userPassword":`${this.name}@890`,
            "confirmPassword":`${this.name}@890`,
            "required":true
        }
    }

    async logdata(name:string,password:string){

        return {
            "userEmail":name,
            "userPassword":password
        }

    }

    async fetchproddata(){
        return{
            "productName":"",
            "minPrice":null,
            "maxPrice":null,
            "productCategory":[],
            "productSubCategory":[],
            "productFor":[]
        }
    }
}