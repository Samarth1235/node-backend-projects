const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    name : String , 
    catrgory : String , 
    price : Number ,
    inStock : Boolean , 
    tags : [String]
})

module.exports = mongoose.model('Product' ,ProductSchema);