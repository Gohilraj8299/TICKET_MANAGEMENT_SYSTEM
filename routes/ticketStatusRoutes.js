const express=require('express');
const router=express.Router();
const TicketStatus=require('../models/ticket_status_log')
const auth=require("../middleware/authMiddleware")
const manageronly=require("../middleware/managerMiddleware")


router.get("/",auth,manageronly,async(req,res)=>{
    try{
        const data=await TicketStatus.find()
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})


router.post("/",auth,manageronly,async(req,res)=>{
    try{
        const ticketStatus=new TicketStatus({
            ticket_id:req.body.ticket_id,
            old_status:req.body.old_status,
            new_status:req.body.new_status,
            changed_by:req.body.changed_by,
            changed_at:req.body.changed_at
        })
        const data=await ticketStatus.save()
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})

router.patch("/:id",auth,manageronly,async(req,res)=>{
    try{
        const tu=await TicketStatus.findOne({_id:req.params.id})
            tu.ticket_id=req.body.id,
            tu.old_status=req.body.old_status,
            tu.new_status=req.body.new_status,
            tu.changed_by=req.body.changed_by,
            tu.changed_at=req.body.changed_at
        const data=await tu.save()
        res.send(data)
        
    }catch(e){
        res.status(500).json({message:e.message})
    }
})

module.exports=router