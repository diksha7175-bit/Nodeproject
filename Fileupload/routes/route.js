const express=require("express")
const router=express.Router()
const{Imageupload}=require("../controllers/Fileupload")

router.post ('/fileupload',Imageupload)


module.exports= router