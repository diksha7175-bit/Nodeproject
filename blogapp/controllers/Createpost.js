const Postmodel=require("../model/PostSchema")
exports.Createpost=async(req,res)=>{
    const {title,body}=req.body
    try{
   const {title,Content}=req.body
    const postmodel=await Postmodel.create({
        title,Content
    })
    console.log("task",postmodel)
    res.status(201).json({
        success:true,
        message:"task created successfuly",
        data:"postmodel"
        
    })
}
catch(error){
    res.status(500).json({
        success:false,
        message:"task not created successfuly",
        error:error.message
        
    })
}
}