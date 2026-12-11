const {CreatTodo}=require("../controllers/CreatTodo")
const {GetTodo}=require("../controllers/GetTodo")
const {Updatetodo}=require("../controllers/Updatetodo")
const {Deletetodo}=require("../controllers/Deletetodo")
const express=require('express')
const router=express.Router()

router.post ('/create',CreatTodo)
router.get('/alltodo',GetTodo)
router.put('/Updatetodo/:id',Updatetodo)
router.delete('/Deletetodo/:id',Deletetodo)

module.exports= router