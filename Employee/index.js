const express=require("express")
const {dbconnect}=require('./database/config')
const router=require('./routes/route')
const cors=require("cors")
const app=express()
const port=5000
app.use(cors({
    origin:'http://localhost:5173'
}))

app.use(express.json())
app.get('/',(req,res)=>{
    res.send("employee")
})
app.use("/app/v1",router)
dbconnect()
app.listen(port,()=>{
    console.log("server runing at port"+port)
})