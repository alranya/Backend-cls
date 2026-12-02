import express, { json } from "express"
import route from "./route/userroute.js"
const app=express()


const port=8000
app.use(json())
app.use('/user',route)

app.get("/",(req,res)=>{
    res.send("welcome to the class")
    console.log("welcome")
    
})

app.get("/aboutus",(req,res)=>{
    res.send("welcome to backend basics")
    console.log("backend")
})
app.get("/about",(req,res)=>{
    res.send("toady is second class")
    console.log("second class")
})

app.listen(port,()=>{
    console.log("app is listening to port no",port)
})

