const Todo=require("../model/todo")

exports.CreatTodo=async(req,res)=>{
   try{
   const {title,Content}=req.body
    const task=await Todo.create({
        title,Content
    })
    console.log("task",task)
    res.status(201).json({
        success:true,
        message:"task created successfuly",
        data:"task"
        
    })
   }
   catch(error){
    res.status(500).json({
        success:false,
        message:"internal server error",
        error:"error occured while creating task"+error.message
    })
   }
}