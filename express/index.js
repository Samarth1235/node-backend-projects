const express = require('express');
const app = express();


/*This app object has methods like:
.get() → handle GET requests
.post() → handle POST requests
.use() → add middleware
.listen() → start the serve*/




app.get('/',(req,res)=>{
    res.send("hey");
})

const port = 3000 ; 

app.listen(port,()=>{
    console.log(" Server is working ")
});