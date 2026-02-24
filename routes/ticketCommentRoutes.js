const express = require('express');
const router = express.Router();
const TicketCommnet = require('../models/ticket_comments');
const auth = require('../middleware/authMiddleware');
const manageronly = require('../middleware/managerMiddleware');
const Ticket=require('../models/ticket')

//Get Comments
router.get("/:id/comments",auth,manageronly,async(req,res)=>{
    try{
        const data=await TicketCommnet.find();
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})

router.post("/:id/comments", auth,  async (req, res) => {
    try {
        const ticket=await Ticket.findOne({_id:req.params.id})
        if(
            req.user.role !=="MANAGER" &&
            !(req.user.role==="SUPPORT" && ticket.assigned_to?.toString()===req.user.id) &&
            !(req.user.role==="USER" && ticket.created_by?.toString()===req.user.id)
        ){
            return res.status(403).json({message:"Access Denied!"})
       }
        const ticketComment = new TicketCommnet({
            ticket_id: req.body.ticket_id,
            user_id: req.body.user_id,
            comment: req.body.comment,
            created_at: req.body.created_at
        })
        const data = await ticketComment.save()
        res.send(data)
    } catch (e) {
        res.status(500).json({ message: e.message })
    }

})

//delete
router.delete("/:id",auth,manageronly,async(req,res)=>{
    try{
        const data=await TicketCommnet.deleteOne({_id:req.params.id})
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})


//update
router.patch("/:id",auth,manageronly,async(req,res)=>{
    try{
        const cu=await TicketCommnet.findOne({_id:req.params.id})
            cu.ticket_id=req.body.ticket_id,
            cu.user_id=req.body.user_id,
            cu.comment=req.body.comment,
            cu.created_at=req.body.created_at
        const data=await cu.save()
        res.send(data)
    }catch(e){
        res.status(500).json({message:e.message})
    }
})
module.exports=router;