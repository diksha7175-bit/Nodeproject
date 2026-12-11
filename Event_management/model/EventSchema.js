const mongoose=require('mongoose')
const EventSchema=new mongoose.Schema({
      title:{
        type:String,
        require:true
      },
      description:{
        type:String,
        require:true,
       
      },
      category:{
         type:String,
        require:true
      },
     date :{
        type:String,
        require:true,
        
      },
      time:{
        type:String,
        require:true,
      },
        location:{
        type:String,
        require:true,
      },
       price :{
        type:String,
        require:true,
      },
       image:{
        type:String,
        require:true,
      }
})
module.exports=mongoose.model("Event",EventSchema)