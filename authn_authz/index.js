const express=require("express")
const dotenv=require("dotenv")
const cookieParser=require("cookie-parser")
const router=require("./routes/route")
const {dbconnect}=require("./database/config")
const port=6000
const app=express()
dotenv.config()

app.use(express.json())
app.use(cookieParser())
app.use("/app/v1",router)
dbconnect()
app.get('/',(req,res)=>{
    res.send("my todo app")
})

app.listen(port,()=>{
    console.log("server runing at port"+port)
})