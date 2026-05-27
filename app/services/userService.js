const expressAsyncHandler = require("express-async-handler");
const mongoose = require("mongoose");
const { generatingSessionToken } = require("../helpers/sessionHandling");
const userRepository = require("../database/repositories/userRepository");
const UserSessionModel = require("../models/userSessionModel");

const addUser = expressAsyncHandler(async (req, res) => {
  /*WRITE YOUR CODE HERE */
  const{userName, fullName,email,password,isAdmin} = req.body;
  const existUser = await  userRepository.findUserByUsername(userName)
  if(existUser){
    res.status(400)
    res.json({message:"User exists"})
    return;
  }

  const newUser = await userRepository.createUser(
    {userName, fullName, email, password, isAdmin}
  )
  if(newUser){
    res.status(200)
    res.json({message:"User created succesfully"})
    return;
  }
});

const login = expressAsyncHandler(async (req, res) => {
  /*WRITE YOUR CODE HERE */
  const {userName, password} = req.body

    

  console.log(userName)
  console.log(password)

  const user = await  userRepository.findUserByUsername(userName)
  

    if(!user){
      res.status(400)
      res.json({message: "user not found"})
      return
    }
    if(user.password !== password){
      res.status(400)
      res.json({message: "Incorrect password"})
      return
    }
    let userSessionObject = await userRepository.findActiveUserSession(user._id)
    if(!userSessionObject){
      console.log("userSessionObject")
      const userSesionToken = generatingSessionToken(user._id);
      userSessionObject = await userRepository.createUserSession({
        userId : user._id,
        sessionToke : userSesionToken
      })
    }
    res.status(200)
    res.json({
      message:"Usser logged succesfully",
      userData: {
        Id:user._id,
        userName:user.userName,
        fullName: user.fullName,
        email:user.email,
        isAdmin: user.isAdmin,
        sessionToken: userSessionObject.sessionToken


      }
    })
});

const getAllUsers = expressAsyncHandler(async (req, res) => {
  /*WRITE YOUR CODE HERE */
  try{
    const user = await userRepository.findActiveUsers()
    res.status(200).json({
      user : user,
      message: "Ready"

    })
  } catch(err){
res.status(400).json({
       
      message: "Not Ready"

    })
  }

});

const userDetails = expressAsyncHandler(async (req, res) => {
  /*WRITE YOUR CODE HERE */
});

const logout = expressAsyncHandler(async (req, res) => {
  /*WRITE YOUR CODE HERE */
});

const editUser = expressAsyncHandler(async (req, res) => {
  try {
    const userObject = await userRepository.findUserById(req.params.id);
    if (userObject) {
      userObject.fullname = req.body.fullname || userObject.fullname;
      userObject.isAdmin = req.body.isAdmin || userObject.isAdmin;
      userObject.email = req.body.email || userObject.email;
      userObject.password = req.body.password || userObject.password;

      const updatedUser = await userRepository.updateUser(
        userObject._id,
        userObject
      );
      if (!updatedUser) throw new Error("Unable to update the user details");

      res.status(200).json({
        message: "Details are successfully updated.",
      });
    } else {
      res.status(400);
      throw new Error("Unable to update the user details");
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Error updating the user details",
      error: err.message,
    });
  }
});

const deleteUserHandler = expressAsyncHandler(async (req, res) => {
  try {
    const userObject = await userRepository.findUserById(req.params.id);
    if (userObject) {
      userObject.isActive = false;
      const userSessionObject = await userRepository.findActiveUserSession(
        userObject._id
      );
      if (userSessionObject) {
        await userRepository.deactivateUserSession(userSessionObject);
      }
      await userRepository.updateUser(userObject._id, userObject);

      res.status(200).json({
        message: "User deleted successfully",
      });
    } else {
      res.status(400);
      throw new Error("Unable to delete the user");
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Error while deleting the user",
      error: err.message,
    });
  }
});



module.exports = {
  addUser,
  deleteUser: deleteUserHandler,
  editUser,
  getAllUsers,
  userDetails,
  login,
  logout,
};
