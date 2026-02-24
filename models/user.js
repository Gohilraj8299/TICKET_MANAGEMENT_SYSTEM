const mongoose=require('mongoose');

const userSchema=mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true,unique:true},
    role:{type:String,enum:['MANAGER','SUPPORT','USER'],default:'USER'},
    created_at:{type:Date,default:Date.now}
})

module.exports=mongoose.model('User',userSchema);