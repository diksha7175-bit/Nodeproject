const mongoose=require('mongoose')
const dotenv=require('dotenv')
dotenv.config()
const url=process.env.DBURL 
console.log("url=",url)
 const dbconnect=()=>{
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("database connected successfully")
}).catch(error=>{
     console.log("error occured while connecting to database",error.message)
})
}
module.exports={dbconnect}