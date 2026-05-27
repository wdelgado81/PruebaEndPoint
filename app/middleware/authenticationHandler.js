const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");
const UserModel = require("../models/userModel");
const UserSessionModel = require("../models/userSessionModel");
const { JWT_SECRET_KEY } = require("../constants");

const auth = asyncHandler(async (req, res, next) => {
  /*WRITE YOUR CODE HERE */
  let token

if (
  req.headers.authorization &&
  req.headers.authorization.startsWith("Bearer")
)   {
    try{
      token = req.headers.authorization.split(" ")[1]
      console.log(token)
      const userSessionObject = await UserSessionModel.findOne({
        sessionToke : token,
        isActive : true
      })
            console.log(userSessionObject)

      if(!userSessionObject){
        res.status(401)
        throw new  Error("No autorizado ")
      }
      const decodeSessionToken = jwt.verify(token, JWT_SECRET_KEY)
      req.user = await UserModel.findById(decodeSessionToken.userId)
      next();
    }catch(err){
      res.status(401).json({
        message:`No autorizado token ${err}`
      })
    }

  };
});

const isAdmin = asyncHandler(async (req, res, next) => {
  /*WRITE YOUR CODE HERE */
if(req.user && req.user.isAdmin){
  next()
}else{
  res.status(400).json({
    message: "Not is admin"
  })
}

});

module.exports = {
  auth,
  isAdmin,
};
