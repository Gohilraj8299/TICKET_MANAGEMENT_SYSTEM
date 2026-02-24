require('dotenv').config();
const express=require('express');
const mongoose=require('mongoose');
const cors=require('cors');
const bodyParser = require('body-parser');

const authRoutes=require('./routes/authRoutes')
const userRoutes=require('./routes/userRoutes')
const ticketRoutes=require('./routes/ticketRoutes')
const ticketCommentRoutes=require('./routes/ticketCommentRoutes')
const ticketStatusRoutes=require('./routes/ticketStatusRoutes')

const atlasUrl="mongodb://students:students@cluster0-shard-00-00.qcr6o.mongodb.net:27017,cluster0-shard-00-01.qcr6o.mongodb.net:27017,cluster0-shard-00-02.qcr6o.mongodb.net:27017/Ticket_Crud?ssl=true&authSource=admin&retryWrites=true&w=majority"
mongoose.connect(atlasUrl)
.then(()=>console.log("Connected Succesfully"))
.catch(err=>console.log(err))


const app=express();


app.use(bodyParser.json())

app.use('/auth',authRoutes);
app.use('/user',userRoutes);
app.use('/ticket',ticketRoutes);
app.use('/ticket',ticketCommentRoutes);
app.use('/comment',ticketCommentRoutes);
app.use('/status',ticketStatusRoutes);

app.listen(3000,()=>{
    console.log("Server Running on port 3000")
}
)