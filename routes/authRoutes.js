const express = require('express');
const router = express.Router();
const User = require('../models/user');
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')

router.post('/register',async(req,res)=>{
    try{
        const hashedPassword=await bcrypt.hash(req.body.password,10);

        const user=new User({
            name:req.body.name,
            email:req.body.email,
            password:hashedPassword,
            role:req.body.role
        })
        await user.save();
        res.status(201).json({message:"User Registerd Succesfully"})

    }catch(e){
        res.status(500).json({message:e.message})
    }
})
router.post('/login', async (req, res) => {
    try {
        const su = await User.findOne({ email: req.body.email })
        if (!su) {
            return res.status(400).json({ message: "User Not Found" })
        }
        const isMatch=await bcrypt.compare(req.body.password,su.password);
        console.log("Comparison result:", isMatch);

        if(!isMatch){
            return res.status(400).json({message:"Wrong Password"})
        }
        const token = jwt.sign(
            {
                id: su._id,
                role: su.role
            },
            process.env.jwtSecret,
            { expiresIn: "1h" }
        );
        res.json({ token })
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
})

module.exports=router