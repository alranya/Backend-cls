
import { Router } from "express";

const q7=Router()

q7.get("/feedback",(req,res)=>{
    res.send("Welcome to the student's feedback page.")
})

q7.post('/addfeedback',(req,res)=>{
    try{
const{studentname,coursename,feedbackmsg}=req.body
 res.send("feedback  submitted successfully")
console.log("Studentname:", studentname);
console.log("Course name:", coursename);
console.log("Feedback message:", feedbackmsg);

    }
 catch(err){
console.log(err)
    }
})

export default q7