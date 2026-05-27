/*WRITE YOUR CODE HERE */
const express = require('express')
const{addUser, login, getAllUsers} = require('../services/userService')
const{auth, isAdmin} = require('../middleware/authenticationHandler')
const userRouter = express.Router();
userRouter.route("/").post(addUser)
userRouter.route("/login").post(login)
userRouter.route("/").get(auth, isAdmin, getAllUsers)

module.exports = userRouter