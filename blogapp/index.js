const express=require("express")
const dotenv=require("dotenv")
const router=require("./routes/route")
const {dbconnect}=require("./database/config")
const app=express()
const port=2000
dotenv.config()

app.use(express.json())
app.use("/app/v1",router)
dbconnect()
app.get('/',(req,res)=>{
    res.send("my todo app")
})

app.listen(port,()=>{
    console.log("server runing at port"+port)
})