const mongoose = require('mongoose');

const productSchema=new mongoose.Schema({
    productName:String,
    productId:{
        type:String,
        require:true
    },
    category:String,
    price:Number,
    description:String
})

module.exports=mongoose.model('products', productSchema);