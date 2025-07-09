const mongoose=require('mongoose');


const userModel= new mongoose.Schema({
email:{
    type:String,
    required:true
},
username:{
    type:String,
    required:true
},
phone:{
    type:Number,
    required:true
},
address:{
    type:String,
    required:true
},
password:{
    type:String,
    required:true
}
},{timestamps:true})

module.exports= mongoose.model('user',userModel)