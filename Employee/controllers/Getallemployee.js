const Employee=require("../model/Employee")

exports.allemp=async(req,res)=>{
    try{
    const allemployee=await Employee.find({})
    res.status(200).json({
        success:true,
        message:"allemployee fetch successfuly",
        data:allemployee
    })
}
catch(error){
    res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
}

}
 exports.singleemp =async(req,res)=>{
    try{
        const {id}=req.params
        
      const emp=  await Employee.find({_id:id})
         res.status(200).json({
        success:true,
        message:"allemployee fetch successfuly",
        data:emp
    })
    }
    catch(error){
         res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
    }
 }