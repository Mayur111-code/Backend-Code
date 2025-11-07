// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//     name:String,
//     email:String,
//     phone:Number,
//     password:String
// })
// //module.exports=mongoose.model('users', userSchema);

// module.exports=mongoose.model('user', userSchema);


const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    phone:Number,
    password:String
})

module.exports = mongoose.model("users", userSchema);
