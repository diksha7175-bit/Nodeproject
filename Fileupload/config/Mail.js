const nodemailer=require("nodemailer")
require("dotenv").config()
 
const transporter=nodemailer.createTransport({
    host:process.env.MAIL_HOST,
    auth:{
        user:process.env.MAIL_USER,
        pass:process.env.MAIL_PASS,
    }
})

exports.sendmail=async(email)=>{
  try{
    const info=await transporter.sendMail({
    from: 'diksha',
    to: email,
    subject:"fileupload",
    text: 'Hello',
    html:"<b>hello word?</b><h>file upload successfully</h><p>thankyou</P>"
});
console.log("messsage send:%s",info.messageId)
  }
  catch(error){
    console.log(error)
  }
}