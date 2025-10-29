const mongoose = require('mongoose');

const connection = mongoose.connect('mongodb://localhost:27017/mydb')
.then(()=>{
   console.log("DB Connection Successfully ");
})
.catch((err)=>{
    console.log(err);
})

module.exports = {connection}