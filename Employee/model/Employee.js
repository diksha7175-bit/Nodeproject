const mongoose=require('mongoose')
const EmployeeSchema=new mongoose.Schema({
      fullname:{
        type:String,
        require:true
      },
      email:{
        type:String,
        require:true,
        unique:true
      },
      phonenumber:{
         type:String,
        require:true
      },
      salary:{
        type:Number,
        require:true
      },
      designation:{
        type:String,
        require:true
      }
})
module.exports=mongoose.model("Employee",EmployeeSchema)