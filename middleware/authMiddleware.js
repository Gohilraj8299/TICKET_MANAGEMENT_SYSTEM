const jwt=require('jsonwebtoken');

const verifyJWT= async(req,res,next)=>{
    try{
        const token=req.header("Authorization").split(" ")[1]

        if(!token){
           return res.status(401).json({message:"Token Not Found!"})
        }
        const user=await jwt.verify(token,process.env.jwtSecret)

        req.user=user;
        next();
    }catch(e){
        console.log(e)
        res.send(e)
    }
}
    
module.exports=verifyJWT