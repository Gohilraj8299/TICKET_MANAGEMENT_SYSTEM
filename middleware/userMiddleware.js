const userOnly=(req,res,next)=>{
    if(req.user.role !== "USER" && req.user.role !=="MANAGER"){
        return res.status(403).json({message:"Acces Denied.Only User and manager can Do this"})
    }
    next();
}
module.exports=userOnly
