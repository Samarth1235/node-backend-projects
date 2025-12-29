const express = require('express');
const app = express();

//root route
app.get('/',(req,res)=>{
    res.send("root route")
});

const port = 3000 ; 
app.listen(port,()=>{
    console.log("root route working ")
})
