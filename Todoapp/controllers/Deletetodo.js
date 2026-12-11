const Todo=require("../model/todo")
 exports.Deletetodo=async(req,res)=>{
    try{
    
    const {id}=req.params
    const Deletetodo=await Todo.findByIdAndDelete(id)
    if(!Deletetodo){
      return res.status(404).json({
            success:false,
        message:"Todo not found",
        })
    }
  return res.status(200).json({
       success:true,
        message:"Deletetodo successfuly",
        data:Deletetodo 
    })
}
catch(error){
   return res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
}
 }