const mongoose  = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        username:
        {
            type:String,
            unique:true,
            required:true,
        },
        email:
        {
          type:String,
          unique:true,
          required:true,
        },
        password:
        {
            type:String,
            required:true,
            unique:false,
        }
    }
)

const userModel  = mongoose.model("users",userSchema); 
//  store the userSchema into user model
module.exports  = userModel;