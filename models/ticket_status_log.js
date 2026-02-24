const mongoose=require('mongoose')

const ticketStatusSchema=new mongoose.Schema({
    ticket_id:{type:mongoose.Schema.Types.ObjectId,ref:'Ticket'},
    old_status:{type:String,enum:['OPEN','IN_PROGRESS','RESOLVED','CLOSED']},
    new_status:{type:String,enum:['OPEN','IN_PROGRESS','RESOLVED','CLOSED']},
    changed_by:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
    changed_at:{type:Date,default:Date.now}
})

module.exports=mongoose.model('TicketStatus',ticketStatusSchema)