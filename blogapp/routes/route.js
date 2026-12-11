const express=require("express")
const router=express.Router()
const {Createpost}=require("../controllers/Createpost")
const {LikePost,Unlike}=require("../controllers/Likepost")
const {Commentpost,deletedcomment}=require("../controllers/Commentpost")


router.post('/create',Createpost)
router.post('/Like',LikePost)
router.put('/unlike',Unlike)
router.post('/comment',Commentpost)
router.post('/deleted',deletedcomment)

module.exports=router