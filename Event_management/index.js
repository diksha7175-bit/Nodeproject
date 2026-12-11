const dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])
const cors=require("cors")
const express=require("express")  
const cookieParser=require("cookie-parser")
const app=express()
require("dotenv").config()
const PORT=7000

app.use(cors({
    origin:'http://localhost:5174'
}))


app.use(express.json())
const fileupload=require("express-fileupload")
app.use(fileupload({
    useTempFiles:true,
    TempFileDir:'/tmp/'
}))
app.get('/',(req,res)=>{
    res.send("file")
})
const postapi=require("./routes/route")
app.use("/app/v1",postapi)
const {dbconnect}=require('./database/config')
dbconnect()
const {cloudinaryconnect}=require('./database/cloudinary')
cloudinaryconnect()
app.listen(PORT,()=>{
    console.log("server runing at port"+PORT)
})