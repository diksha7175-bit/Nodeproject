const express=require("express")

const router=express.Router()
const {Eventmanage,allevent}=require("../controllers/Eventmanage")
const {Signup}=require("../controllers/Signup")
const {login}=require("../controllers/Signup")
const {auth,Student,Admin}=require("../Middleware/Auth")

router.post("/eventmanage",Eventmanage)
router.get("/allevent",allevent)
router.post("/signup",Signup)
router.post("/login",login)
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
