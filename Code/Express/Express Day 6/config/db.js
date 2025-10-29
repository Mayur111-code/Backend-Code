const mongoose = require('mongoose');

//const connection =  mongoose.connect('mongodb://localhost:27017/day15db')
// .then(()=>{
//     console.log("connection sucessfull")
// }).catch((error)=>{
//     console.log(error);
//     console.log("failed data ")
// })

// module.exports={connection}

const connection =( async ()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/day15db');
        console.log("connection sucessfull");
        console.log(mongoose.connection.readyState)
    } catch (error) {
        console.log(error)
        console.log("db connection failed");
        console.log(mongoose.connection.readyState);
        
    }
})

connection()

module.exports={connection};