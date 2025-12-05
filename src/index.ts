import express  from "express";
import mongoose from "mongoose";
import { mongoosemoudle } from "./moudles/student.js";

const app  =express()
const port = 5000
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/student").then(()=>{console.log("connect mongoose!!")})

app.get("/students" ,async (req, res)=>{

    const mudle = await mongoosemoudle.find()
   
    res.status(200).send(mudle)
})

app.get("/students/:id" ,async (req, res)=>{

    const id = req.params.id
    const mudle = await mongoosemoudle.findById(id)
   
    res.status(200).send(mudle)
})
app.delete("/students/:id" ,async (req, res)=>{

    const id = req.params.id
    const mudle = await mongoosemoudle.findByIdAndDelete(id)
   
    res.status(200).send("Deleted Successfully")
})



app.post("/students" ,async (req, res)=>{

    const data = req.body
    console.log("📦 Received data:", data)
    const newmudle = await mongoosemoudle.create(data)

    res.status(201).send(newmudle)
       
})



app.put("/students/:id" ,async (req, res)=>{
    const id = req.params.id
    const data = req.body
    console.log("📦 Received data:", data)
    const newmudle = await mongoosemoudle.findByIdAndUpdate(id, data, { new: true })

    if(!newmudle){
        return res.status(404).send({message: "Student not found"})
    }
    res.status(200).send(newmudle)
       
})


app.listen(port,()=>{

    console.log("running on port"+ port)
})