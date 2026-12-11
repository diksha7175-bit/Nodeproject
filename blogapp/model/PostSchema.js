const mongoose=require('mongoose')
const PostSchema=new mongoose.Schema({
    title:{type:String,required:true},
    body:{type:String,required:true},
    Like:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Like"
    }],
    Comment:[{
            type:mongoose.Schema.Types.ObjectId,
        ref:"Comment"
    }]
})
module.exports=mongoose.model("Postmodel",PostSchema)