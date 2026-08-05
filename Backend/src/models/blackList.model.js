const mongoose  = require("mongoose");

const blackListTokenSchema = new mongoose.Schema(
    {
      token:
      {
        type: String,
        required: true
      }
    },
    { timestamps: true }
)

const tokenBlackListModel = mongoose.model("TokenBlackList", blackListTokenSchema);

module.exports = tokenBlackListModel;