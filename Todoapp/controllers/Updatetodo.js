const Todo=require("../model/todo")
 exports.Updatetodo=async(req,res)=>{
    try{
    const {title,Content,Completed}=req.body
    const {id}=req.params
    console.log("id",id)
    const Updatetodo=await Todo.findByIdAndUpdate(id,{title,Content,Completed,updated_at:Date.now()},{new:true})
    res.status(200).json({
       success:true,
        message:"Updatetodo successfuly",
        data:Updatetodo 
    })
}
catch(error){
    res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
}
 }