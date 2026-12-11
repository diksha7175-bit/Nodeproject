const mongoose=require('mongoose')
const {sendmail}=require("../config/Mail")
const fileSchema=new mongoose.Schema({
      fullname:{
        type:String,
        require:true
      },
      email:{
        type:String,
        require:true,
        unique:true
      },
       fileUrl:{
        type:String,
        require:true,
        
      },
     
})
fileSchema.post("save",function(doc){
  try{
      sendmail(doc.email)
      console.log("send mail")
  }
  catch(error){
    console.log(error)
  }
})
module.exports=mongoose.model("File",fileSchema)