const Employee=require("../model/Employee")

exports.DeleteEmp=async(req,res)=>{
    try{
        const {id}=req.params
        await Employee.findByIdAndDelete(id)
        res.status(200).json({
        success:true,
        message:"deleteemployee fetch successfuly",
        
    })
    }
    catch(error){
        res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
    }
}
 exports.UpdateEmp=async(req,res)=>{
    try{
   
    const {id}=req.params
   const {fullname,email, phonenumber,salary,designation}=req.body
    const UpdateEmp=await Employee.findByIdAndUpdate({_id:id},{fullname,email, phonenumber,salary,designation},{new:true})
    res.status(200).json({
       success:true,
        message:"UpdatEMP successfuly",
        data:UpdateEmp
    })
    }
catch(error){
    res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
}
 }