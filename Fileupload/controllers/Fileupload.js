const File=require('../model/Files')
const cloudinary=require("cloudinary").v2
const isSupported=(filetype,supportedTypes)=>{
    return supportedTypes.includes(filetype)
}
const uploadfile=async(file,foldername,quality)=>{
    let options={"folder":foldername}
    options.resource_type="auto"
    if(quality){
        options.quality=quality
    }
   const res=await cloudinary.uploader.upload(file.tempFilePath,options)
   return res
}

  exports.Imageupload=async(req,res)=>{
    try{
        const{fullname,email}=req.body
        const file=req.files.File

        const supportedTypes=["jpeg","jpg","png"]
        const filetype=file.name.split(".").slice(-1)[0].toLowerCase()
        console.log("file=",filetype)
        const check=isSupported(filetype,supportedTypes)
        if(!check){
             res.status(400).json({
        success:false,
        message:"filetype is not supported",
        
    })
        }

        const result= await uploadfile(file,"Fileupload",50)

        const newdoc=await File.create({
            fullname:fullname,
            email:email,
            fileUrl:result.secure_url
        })
       return res.status(200).json({
        success:true,
        message:"imageupload successfuly",
        data:newdoc
        
    })
    }
    catch(error){
        res.status(500).json({
        success:false,
        message:"error occured while uploading file",
        error:error.message
    })
    }
}