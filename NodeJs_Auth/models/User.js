const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username : {
        type : String , 
        required : true , 
        unique : true ,
        trim : true 
        
    },
    email :{
        type : String , 
        required : true ,
        trim :true, 
        lowercase : true  

    },

    password : {
        type : String , 
        required : true 
    },
    role : {
        type :String , 
        enum : ['user','admin'], // only allow user or admin role  
        default : 'user'
    }

} , {timestamps:true})

/*Mongoose will automatically add two fields to your schema:
createdAt → the date & time when the document was first created
updatedAt → the date & time when the document was last updated*/


module.exports = mongoose.model('User', UserSchema);

