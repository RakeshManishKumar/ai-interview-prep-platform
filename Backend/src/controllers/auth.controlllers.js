// const { moduleRunnerTransform } = require("vite");
const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blackList.model");

/**
 * @route POST /api/auth/register
 * @desc register a new user
 * @access public 
 */ 

//creating the  register controller 
async function registerUserController(req,res){
 try {
  const {username,email,password} = req.body;
  if(!username || !email || !password)
  {
    return res.status(400).json({message:"all fields are required"});
  }
  const user = await userModel.findOne({
   $or: [{email}, {username}] 
   // if email or username already exists
  });
  if(user)
  {
    return res.status(400).json({message:"user already exists"});
  }
  // hash the password
  const hashedPassword = await bcrypt.hash(password,10);

  // create the user
  const newUser = await userModel.create({
    username,
    email,
    password: hashedPassword
  });

  // create the token for the user
  const token  = jwt.sign(
   {
      id:newUser._id,username:newUser.username
   },
   process.env.JWT_SECRET,
   {
      expiresIn:"1d"
   }
  )
  // set the token into cookie
  res.cookie("token",token,{
   httpOnly:true,
   secure:process.env.NODE_ENV === 'production',
   maxAge:24*60*60*1000
  })

  res.status(201).json({
     message:"user registered successfully",
     user:{
        username : newUser.username,
        email : newUser.email
     }
  })
 }
 catch(error) {
    console.error("Registration error:", error);
    res.status(500).json({
      message:"Internal server error during registration",
      error: process.env.NODE_ENV === 'development' ? error.message : 'Server error'
    });
 }
}

/**
 * @route POST /api/auth/login
 * @desc login a user
 * @access public 
 */

// creating the login controller
async function loginUserController(req,res){
   const {email,password} = req.body;
   
   if(!email || !password)
   {
      return res.status(400).json({message:"all fields are required"});
   }
   const user = await userModel.findOne({email});
   if(!user)
   {
      return res.status(400).json({message:"user not found"});
   }
   const isMatch = await bcrypt.compare(password,user.password);
   if(!isMatch)
   {
      return res.status(400).json({message:"invalid credentials"});
   }
   // create the token for the user

const token  = jwt.sign(
   {
      id:user._id,username:user.username
   },
   process.env.JWT_SECRET,
   {
      expiresIn:"1d"
   }
)
// set the token into cookie

res.cookie("token",token,{
   httpOnly:true,
   secure:process.env.NODE_ENV === 'production',
   maxAge:24*60*60*1000
})

res.status(200).json({
   message:"user logged in successfully",
   user:{
      id:user._id,  
      username : user.username,
      email : user.email
   }
})
    
}

/**
 * @route POST /api/auth/logout
 * @desc clear token form user cookie and add the token in the blacklist
 * @access public 
 */
// creating the logout controller
async function logoutUserController(req,res){
    const token   = req.cookies.token;
    if(token)
    {
         await tokenBlackListModel.create({token});
    } 
    res.clearCookie("token");
    res.status(200).json({
        message:"user logged out successfully"
    });
}


/**
 * @route GET /api/auth/get-me
 * @desc get the current user
 * @access private 
 */

// creating the get me controller
async function getMeController(req,res){
    const user = req.user;
    res.status(200).json({
        message:"user found",
        user:
        {
         id:user._id,
         username:user.username,
         email:user.email
        }
    });
}

module.exports = {registerUserController,loginUserController,logoutUserController,getMeController}
