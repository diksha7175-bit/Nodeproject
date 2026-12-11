const Todo=require("../model/todo")

exports.GetTodo=async(req,res)=>{
    try{
    const alltodo=await Todo.find({})
    res.status(200).json({
        success:true,
        message:"todo fetch successfuly",
        data:alltodo
    })
}
catch(error){
    res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
}
}