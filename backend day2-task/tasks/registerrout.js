import { Router } from "express";

const q1=Router()

q1.post('/register',(req,res)=>{
    try{
const{Studentname,Email,Course}=req.body
res.send("Successfully registered")
console.log("Studentname:", Studentname);
console.log("Email:", Email);
console.log("Course:", Course);
    }
    catch(err){
console.log(err)
    }
})


export default q1