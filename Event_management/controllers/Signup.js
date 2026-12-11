const User=require('../Model/Signupmodel')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.Signup=async(req,res)=>{
    try{
    const{username,email,password,role}=req.body

    if(!username || !email || !password || !role){
        res.status(400).json({
            success:false,
            message:"required fiels missing"
        })
    }
    const user=await User.findOne({email:email})
    if(user){
        res.status(400).json({
            success:false,
            message:"user already exists"
        })
    }
         const  hashpassword=await bcrypt.hash(password,10)

         const newuser=await User.create({
            username,email,password:hashpassword,role
         })
         res.status(201).json({
            success:true,
            message:"signup successfully",
            data:newuser
        })
    }
    catch(error){
     res.status(500).json({
            success:false,
            message:"error occure while signup",
            error:error.message
        })
    }
}

exports.login=async(req,res)=>{
    try{
        const {email,password}=req.body
        if( !email || !password ){
        res.status(400).json({
            success:false,
            message:"please fill the fields"
        })
    }
    const userexist=await User.findOne({email:email})
    if(!userexist){
           res.status(400).json({
            success:false,
            message:"user not exists"
        })
    }
    const matchpassword=await bcrypt.compare(password,userexist.password)
    if(!matchpassword){
         return res.status(400).json({
            success:false,
            msg:"Password is incorrect"
        })
    }
      const payload={
                    email:userexist.email,
                    id:userexist._id,
                    role:userexist.role

                }

    const token= jwt.sign(payload,process.env.SECRET_KEY,{
        expiresIn:"2h"
    })
      userexist.password=undefined
                userexist["token"]=token
                console.log("userexist after token added"+ (userexist))

                // creat cookies
                res.cookie("token",token,{
                    expires:new Date(Date.now()+ 3*24*60*60*1000),
                    httpOnly:true,
                }).status(200).json({
                    msg:"Login successful",
                    token:token,
                    user:userexist,
                    success:true
                })
 }
    catch(error){
res.status(500).json({
            msg:"Internal server error",
            error:error.message,
            success:false
        })
    }
}