import { Router } from "express";

const q4=Router()


q4.post('/book',(req,res)=>{
    try{
const{title,author,price}=req.body
res.send("Added book details")
console.log("Book title:", title);
console.log("Author name:", author);
console.log("Price:", price);
    }
    catch(err){
console.log(err)
    }
})

export default q4;