const express=require('express');
const router=express.Router();
const auth=require('../middleware/authMiddleware');
const manageronly=require('../middleware/managerMiddleware');
const User=require('../models/user');
const bcrypt=require('bcryptjs')

router.get("/",auth,manageronly,async(req,res)=>{
    try{
        const data=await User.find()
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})

router.post('/',auth,manageronly,async(req,res)=>{
    try{
        const hashedPassword=await bcrypt.hash(req.body.password,10);
        const user=new User({
            id:req.body.id,
            name:req.body.name,
            email:req.body.email,
            password:hashedPassword,
            created_at:req.body.created_at
        })
        const data=await user.save()
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})


module.exports=router;