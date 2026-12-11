const express=require("express")
const router=express.Router()
const {Signup}=require("../Controllers/Signup")
const {login}=require("../Controllers/Signup")
const {auth,Student,Admin}=require("../Middleware/Auth")

router.post("/signup",Signup)
router.get("/login",login)
router.get("/student",auth,Student,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"you are on student route"
    })
})
router.get("/Admin",auth,Admin,(req,res)=>{
    res.status(200).json({
        success:true,
        message:"you are on Admin route"
    })
})



module.exports=router
