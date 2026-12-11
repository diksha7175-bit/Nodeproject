const jwt = require('jsonwebtoken');

exports.auth=async(req,res,next)=>{
    try{
        const token=req.cookies.token
        
        if(!token){
            res.status(400).json({
                success:false,
                message:"token not found"
            })
        }
        const decode=jwt.verify(token,process.env.SECRET_KEY)
        req.user=decode
        next()
    }
    catch(error){
          res.status(500).json({
                success:false,
                message:"error occured while fetching token",
                error:error.message
            })
    }
}

exports.Student=async(req,res,next)=>{
    try{
       if(req.user.role!="Student"){
       res.status(400).json({
        success:false,
        message:"not match role of Admin"
       })
    } 
    next() 
    }
    catch(error){
         res.status(500).json({
                success:false,
                message:"error occured while fetching role",
                error:error.message
            })
    }
    
}
exports.Admin=async(req,res,next)=>{
    try{
       if(req.user.role!="Admin"){
       res.status(400).json({
        success:false,
        message:"not match role of Admin"
       })
    } 
    next() 
    }
    catch(error){
         res.status(500).json({
                success:false,
                message:"error occured while fetching role",
                error:error.message
            })
    }

}

