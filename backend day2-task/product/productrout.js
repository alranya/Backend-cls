import { Router } from "express";

const q6=Router()

q6.get('/product', (req, res) => {
   
const productdetails = {
    Productname:"laptop",
    Price:"Rs.20000",
    Quantity:1
}
res.json(productdetails)

}
)

export  default q6