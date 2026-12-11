const express=require("express")  
const app=express()
require("dotenv").config()
const port=process.env.Port||4000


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
const {dbconnect}=require('./config/database')
dbconnect()
const {cloudinaryconnect}=require('./config/cloudinary')
cloudinaryconnect()
app.listen(port,()=>{
    console.log("server runing at port"+port)
})