const express=require("express")
const router=express.Router()
const{CreateEmp}=require("../controllers/CreateEMS")
const{allemp,singleemp}=require("../controllers/Getallemployee")
const{DeleteEmp,UpdateEmp}=require("../controllers/Deleteemployee")

router.post ('/create',CreateEmp)
router.get('/allemp',allemp)
router.get('/single/:id',singleemp)

router.put('/Update/:id',UpdateEmp)
router.delete('/Delete/:id',DeleteEmp)

module.exports= router