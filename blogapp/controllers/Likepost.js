const Postmodel=require("../model/PostSchema")
const Likemodel=require("../model/LikeSchema")
 exports.LikePost=async(req,res)=>{
    try{
      const {user,Post}=req.body
    const Likedoc=  await Likemodel.create({
        user,Post
      })
    const UpdatePost=  await Postmodel.findByIdAndUpdate(Post,{$push:{Like:Likedoc._id}},{new:true})
    res.status(201).json({
        success:true,
        message:"Post like successfuly",
        data:"UpdatePost"
        
    })
   
 }
 catch(error){
         res.status(500).json({
        success:false,
        message:"error occured while liking post",
    })

}
 }
 exports.Unlike=async(req,res)=>{
    try{
        const {Postid,Likeid}=req.body
       const updatepost= await Postmodel.findByIdAndUpdate(Postid,{$pull:{Like:Likeid}})
       const deleteDoc=await  Likemodel.findByIdAndDelete(Likeid)
         res.status(200).json({
            success:true,
            message:"unlike post", 
            data:{
                Post:"updatepost",
                deleted:"deleteDoc"
            }
         })
    }
    catch(error){
     res.status(500).json({
        success:false,
        message:"error occured while unliking post",
    })
 }
}

