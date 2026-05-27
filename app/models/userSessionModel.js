const mongoose = require('mongoose');
const { default: UserModel } = require('./userModel');
const { type } = require('express/lib/response');

const userSessionSchema = mongoose.Schema({
    /*WRITE YOUR CODE HERE */
    userId: {

        type: mongoose.Schema.Types.ObjectId,
        required : true
    },
    sessionToke: {
        type:String,
        default:null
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
});

const UserSessionModel = mongoose.model('userSession', userSessionSchema);

module.exports = UserSessionModel;