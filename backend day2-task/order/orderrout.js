import { Router } from "express";

const q5=Router()

q5.post('/order',(req,res)=>{
    try{
const{customer,productname,quantity,address}=req.body
res.send("Order placed successfully")
console.log("Customer name:", customer);
console.log("Product name:", productname);
console.log("Quantity:", quantity);
console.log("Delivery address:", address);
    }
    catch(err){
console.log(err)
    }
})

export  default q5