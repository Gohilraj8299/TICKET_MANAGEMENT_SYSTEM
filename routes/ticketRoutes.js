const express=require('express');
const router=express.Router();
const Ticket=require('../models/ticket');
const auth=require('../middleware/authMiddleware');
const manageronly=require('../middleware/managerMiddleware');
const userOnly=require('../middleware/userMiddleware')
const supportOnly=require('../middleware/supportMiddleware')
const User=require('../models/user')
router.post("/",auth,userOnly,async(req,res)=>{
    try{
        const ticket=new Ticket({
            title:req.body.title,
            description:req.body.description,
            status:req.body.status,
            priority:req.body.priority,
            created_by:req.body.created_by,
            assigned_to:req.body.assigned_to,
            created_at:req.body.created_at
        })
        const data=await ticket.save()
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})

// router.get("/",auth,manageronly,async(req,res)=>{
//     try{
//         const data=await Ticket.find();
//         res.send(data)
//     }catch(e){
//         res.status(500).json({message:e.message})
//     }
// })

router.get("/",auth,async(req,res)=>{
    try{
        const userId=req.user.id
        const role=req.user.role;
        let data;

        if(role=="MANAGER"){
        data=await Ticket.find()
        }
        else if(role=="SUPPORT"){
            data=await Ticket.find({assigned_to:userId})
        }
        else if(role=="USER"){
            data=await Ticket.find({created_by:userId})
        }
        else{
            res.status(403).json({message:"Unauthorized person trying to access"})
        }
        res.json(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})



//delete
router.delete("/:id",auth,manageronly,async(req,res)=>{
    try{
        const data=await Ticket.deleteOne({_id:req.params.id})
        res.send(data)
    }catch(e){
        res.status(500).message({message:e.message})
    }
})

//update
router.patch("/:id/assign",auth,supportOnly,async(req,res)=>{
    try{
        const tu=await Ticket.findOne({_id:req.params.id})
            tu.title=req.body.title,
            tu.description=req.body.description,
            tu.status=req.body.status,
            tu.priority=req.body.priority,
            tu.created_by=req.body.created_by,
            tu.assigned_to=req.body.assigned_to,
            tu.created_at=req.body.created_at
            const data=await tu.save()
            res.send(data)
        }
        catch(e){
            res.status(500).json({message:e.message})
        }
    })
    
    //status update
    router.patch("/:id/status",auth,supportOnly,async(req,res)=>{
        try{
            const tu=await Ticket.findOne({_id:req.params.id})
            tu.status=req.body.status
            const data=await tu.save()
            res.send(data)
        }catch(e){
            res.status(500).json({message:e.message})
        }
    })
module.exports=router