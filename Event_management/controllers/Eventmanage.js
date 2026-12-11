const Event = require("../model/EventSchema");
const cloudinary = require("cloudinary").v2;

function isSupported(filetype, supportedTypes) {
  return supportedTypes.includes(filetype);
}

const uploadfile = async (file, foldername, quality) => {
  let options = { folder: foldername };
  options.resource_type = "auto";
  if (quality) {
    options.quality = quality;
  }
  const res = await cloudinary.uploader.upload(file.tempFilePath, options);
  return res;
};

exports.Eventmanage = async (req, res) => {
  try {
    // 1. Event ki saari fields aur image file nikalein
    const { title, description, category, date, time, location, price } = req.body;
    const file = req.files?.image;

    // 2. Check karein ki saari fields aur file aayi hai ya nahi
    if (!title || !description || !category || !date || !time || !location || !price || !file) {
      return res.status(400).json({
        success: false,
        message: "All fields and image are required",
      });
    }

    // 3. File type check karein
    const supportedTypes = ["jpeg", "jpg", "png"];
    const filetype = file.name.split(".").slice(-1)[0].toLowerCase();
    
    const check = isSupported(filetype, supportedTypes);
    if (!check) {
      return res.status(400).json({
        success: false,
        message: "Filetype is not supported",
      });
    }

    // 4. Cloudinary par upload karein
    const result = await uploadfile(file, "events");

    // 5. Database mein save karein
    const eventData = await Event.create({
      title,
      description,
      category,
      date,
      time,
      location,
      price,
      image: result.secure_url,
    });

    return res.status(200).json({
      success: true,
      message: "Event created and image uploaded successfully",
      data: eventData,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};
exports.allevent=async(req,res)=>{
    try{
    const allevents=await Event.find({})
    res.status(200).json({
        success:true,
        message:"allevent fetch successfuly",
        data:allevents
    })
}
catch(error){
    res.status(500).json({
        success:false,
        message:"error occured while fetching data"+error.message
    })
}

}