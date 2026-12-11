const Comment=require("../model/CommentSchema")

exports.Commentpost=async(req,res)=>{
    try{
    const{user,body,Post}=res.body

    const newDoc=await Comment.create({
        user,body,Post
    })
    const updatepost=  await Postmodel.findByIdAndUpdate(Post,{$push:{Like:newDoc._id}},{new:true})
     res.status(201).json({
        success:true,
        message:"comment like successfuly",
        data:"updatepost"
        
    })
    }
    catch(error){
        res.status(500).json({
        success:true,
        message:"error occured while commenting post",
       
        
    })
    }
}
 exports.deletedcomment=async(req,res)=>{
    try{
        const {Postid,Commentid}=req.body
       const updatepost= await Postmodel.findByIdAndUpdate(Postid,{$pull:{Comment:Commentid}})
       const deleteDoc=await  Comment.findByIdAndDelete(Commentid)
         res.status(200).json({
            success:true,
            message:"deletedcomment post", 
            data:{
                Post:"updatepost",
                deleted:"deleteDoc"
            }
         })
    }
    catch(error){
     res.status(500).json({
        success:false,
        message:"error occured while deletedcomment post",
    })
 }
}