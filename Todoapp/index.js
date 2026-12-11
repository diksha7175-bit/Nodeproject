const express=require("express")
const {dbconnect}=require('./database/config')
const router=require('./routes/route')
const app=express()
const port=3000

app.use(express.json())
app.get('/',(req,res)=>{
    res.send("my todo app")
})
app.use("/app/v1",router)
dbconnect()
app.listen(port,()=>{
    console.log("server runing at port"+port)
})