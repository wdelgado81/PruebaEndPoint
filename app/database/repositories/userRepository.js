const UserModel = require("../../models/userModel");
const UserSessionModel = require("../../models/userSessionModel");

const findUserByUsername = async (userName) => {
  /*WRITE YOUR CODE HERE */
  try{
    return await UserModel.findOne({userName: userName,isActive:true})

  }catch(err){
    throw new Error(`Error finding user ${err.message}`)

  }
};

const createUser = async (userData) => {
  /*WRITE YOUR CODE HERE */
  try{
return    await UserModel.create(userData)
  }catch(err){
      console.error(err);
   throw new Error(`Error create user ${err.message}`);

  }
  
   
};

const findUserById = async (id) => {
  /*WRITE YOUR CODE HERE */
};

const findActiveUsers = async () => {
  /*WRITE YOUR CODE HERE */
  return await UserSessionModel.find({
     isActive : true
  })
};

const findActiveUserSession = async (userId) => {
  /*WRITE YOUR CODE HERE */
  try{
    return await UserSessionModel.findOne({userId: userId, isActive:true } )

  }catch(err){
    throw new Error(`Error search the token ${err.message}`)
  }
};

const createUserSession = async (sessionData) => {
  try{
    return await UserSessionModel.create(sessionData)

  }catch(err){
    throw new Error(`Error created an usserSesion  ${err.message}`)
  }
};

const deactivateUserSession = async (userSessionObject) => {
  /*WRITE YOUR CODE HERE */
};

const updateUser = async (id, updateData) => {
  try {
    return await UserModel.findByIdAndUpdate(id, updateData, { new: true });
  } catch (err) {
    throw new Error(`Error while updating user: ${err.message}`);
  }
};

const deleteUser = async (id) => {
  try {
    return await UserModel.findByIdAndUpdate(id, { isActive: false });
  } catch (err) {
    throw new Error(`Error while deleting user: ${err.message}`);
  }
};

module.exports = {
  findUserByUsername,
  createUser,
  findUserById,
  updateUser,
  deleteUser,
  findActiveUsers,
  findActiveUserSession,
  createUserSession,
  deactivateUserSession,
};
