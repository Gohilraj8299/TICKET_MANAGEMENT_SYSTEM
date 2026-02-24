const supportonly=(req,res,next)=>{
    if(req.user.role !=="SUPPORT" && req.user.role !== "MANAGER"){
        return res.status(403).json({message:"Access Denied.Only SUPPORT And Admin can do this"})
    }
    next()

}
module.exports=supportonly