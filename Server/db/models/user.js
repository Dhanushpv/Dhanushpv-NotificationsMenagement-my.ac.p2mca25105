const mongoose = require('mongoose');

const users = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    email : {
        type: String,
        required: true,
        unique: true
    },
    phoneNumber : {
        type : Number,
        required: true
    },
    password:{
        type : String,
        required: true
    },





});

// Export the model so other modules can call User.create(), User.find(), etc.
module.exports = mongoose.model('User', users);

