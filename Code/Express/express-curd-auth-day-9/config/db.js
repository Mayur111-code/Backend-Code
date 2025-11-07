const mongoose = require('mongoose');

const connection = ( async ()=>{
    try {
        await mongoose.connect();
        console.log("connection is done")
        console.log(mongoose.connection.readyState)
    } catch (error) {
        console.log("connection failed", error)
        console.log(mongoose.connection.readyState);
    }
})

connection();

module.exports = {connection};