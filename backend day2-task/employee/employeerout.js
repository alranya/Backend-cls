import { Router } from "express";

const q2=Router()

q2.post('/employee',(req,res)=>{
    try{
const{empname,empid,dept}=req.body
res.send("Successfully added details")
console.log("Employeename:", empname);
console.log("Employeeid:", empid);
console.log("Department:", dept);
    }
    catch(err){
console.log(err)
    }
})

export  default q2