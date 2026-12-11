const Employee=require("../model/Employee")

exports.CreateEmp=async(req,res)=>{
   try{
   const {fullname,email, phonenumber,salary,designation}=req.body
    const employee=await Employee.create({
        fullname,email, phonenumber,salary,designation
    })
    console.log("task",employee)
    res.status(201).json({
        success:true,
        message:"task created successfuly",
        data:"employee"
        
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