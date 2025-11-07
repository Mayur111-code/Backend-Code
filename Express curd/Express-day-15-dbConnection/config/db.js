// const mongoose = require('mongoose');

// const connection = mongoose.connect('mongodb://localhost:27017/Curd-App')
// .then(()=>{console.log("db connected")})
// .catch((err) => {
//     console.log("db is not connected")
// })

// module.exports = connection 

const mongoose = require('mongoose');

const connection = mongoose.connect("mongodb://localhost:27017/Curd-App")
.then(() => {
    console.log("DB is connected");
}).catch((error)=>{
    console.log("db is not connected", error);
})

module.exports = connection;
