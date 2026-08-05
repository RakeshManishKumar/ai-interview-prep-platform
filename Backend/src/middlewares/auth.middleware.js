const jwt  = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blackList.model");
async function authMiddleware (req,res,next) {
    
const token = req.cookies.token;
if(!token){
    return res.status(401).json({
        success:false,
        message:"Unauthorized token not porvided"
    })
}

const isTokenBlacklisted = await tokenBlackListModel.findOne({token});

if(isTokenBlacklisted){
    return res.status(401).json({
        success:false,
        message:"Token is blacklisted"
    })
}
// to verify the user
 try
 {

 const decoded = jwt.verify(token,process.env.JWT_SECRET);
 if(!decoded){
    return res.status(401).json({
        success:false,
        message:"Token not found"
    })
 }
 req.user = decoded;
 next();
}
 catch(error){
    return res.status(401).json({
        success:false,
        message:"Invalid token"
    })
 }
}

module.exports = authMiddleware;