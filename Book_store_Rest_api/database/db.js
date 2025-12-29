const mongoose = require('mongoose');

const connectToDB = async()=>{
    try{
        await mongoose.connect('mongodb+srv://admin123:admin123@cluster0.dxet9nt.mongodb.net/');
        console.log("connection is done")
    }catch(error){
        console.log("connection failed",error);
        process.exit(1);
    }
    
   
}

 module.exports = connectToDB;



