const { type } = require('express/lib/response');
const mongoose = require('mongoose')

const userSchema = mongoose.Schema(
    /*WRITE YOUR CODE HERE */
    {
    userName: {
        type:String,
        required:true

    },
       fullName: {
        type:String,
        required:true

    },

    email: {
        type:String,
        required:true

    },

     password: {
        type:String,
        required:true

    },
     isAdmin: {
        type:Boolean,
        required:true,
        default:false

    },

    
     isActive: {
        type:Boolean,
        required:true,
        default:true

    },

    
     createdTs: {
        type:Date,
        default:new Date()

    },

    
     updateTs: {
        type:Date,
        default:new Date()

    }

}
);

const UserModel = mongoose.model('userss', userSchema);

module.exports = UserModel;