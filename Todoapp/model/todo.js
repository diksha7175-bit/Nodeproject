const mongoose=require('mongoose')
const todoSchema=new mongoose.Schema({
    title:String,
    Content:String,
    Completed:{
        type:Boolean,
        default:false
    },
    created_at:{
        type:Date,
        default:Date.now,
    },
    updated_at:{
        type:Date,
        default:Date.now,
    },

})
const Todo=mongoose.model("Todo",todoSchema)    
module.exports=Todo