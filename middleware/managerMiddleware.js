const manageronly=(req,res,next) =>{
    if(req.user.role!=="MANAGER"){
        return res.status(403).json({message:"Access Denied.Only Manger Can Do This"})
    }
    next();
}

module.exports=manageronly;