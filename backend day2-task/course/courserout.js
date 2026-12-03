import { Router } from "express";

const q3=Router()

q3.post('/course',(req,res)=>{
    try{
const{coursename,duration,fee}=req.body
res.send("Successfully added course details")
console.log("Coursename:", coursename);
console.log("Duration:", duration);
console.log("Course fee:", fee);
    }
    catch(err){
console.log(err)
    }
})

export default q3;