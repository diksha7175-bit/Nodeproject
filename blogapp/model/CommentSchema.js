const mongoose=require("mongoose")
const CommentSchema=new mongoose.Schema({
    user:{
        type:String,
        required:true
    },
    body:{
         type:String,
        required:true
    },
    Post:{
         type:mongoose.Schema.Types.ObjectId,
                ref:"Postmodel"
    }
})
module.exports=mongoose.model("Comment",CommentSchema)