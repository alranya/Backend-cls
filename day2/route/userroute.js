import { Router } from "express";
const route=Router()
route.get('/',(req,res)=>{
    res.send("routing")
})
route.get('/aboutus',(req,res)=>{
    res.send("about us page")
})
route.post('/signup',(req,res)=>{
    try{
const{ username, password, email}=req.body
res.status(201).send("signed up successfully")

    }
    catch(err){
        res.send(err)
    }
})

export default route