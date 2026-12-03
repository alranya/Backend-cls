import express, { json } from "express"

import q1 from "./tasks/registerrout.js"
import q2 from "./employee/employeerout.js"
import q3 from "./course/courserout.js"
import q4 from "./book/bookrout.js"
import q5 from "./order/orderrout.js"
import q6 from "./product/productrout.js"
import q7 from "./feedback/feedbackrout.js"



const app=express()
const port=8000
app.use(json())
app.use('/',q6)
app.use('/feedback',q7)
app.use('/addfeedback',q7)
app.use('/',q5)
app.use('/',q4)
app.use('/',q3)
app.use('/',q2)
app.use('/',q1)

app.listen(port,()=>{
    console.log("app is listening to the port no",port)
})