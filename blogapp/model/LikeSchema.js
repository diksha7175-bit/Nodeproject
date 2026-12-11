const mongoose=require('mongoose')
const LikeSchema=new mongoose.Schema({
    user:{
        type:String,
        required:true
    },
    Post:{
         type:mongoose.Schema.Types.ObjectId,
                ref:"Postmodel"
    }
})
module.exports=mongoose.model("Likemodel",LikeSchema)