const mongoose=require('mongoose');

const routeSchema=mongoose.Schema({
    id:{type:ObjectId,},
    name:{type:String,enum:['MANAFER','SUPPORT','USER'],default:'user'}
})

module.exports=mongoose.model('Route',routeSchema)