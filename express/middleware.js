const express = require('express');
const app = express();

const middleware_first = ( req,res,next)=>{
    console.log("middleware is running")
    next(); // pass control to the next middleware or route
};

app.use(middleware_first);

app.get('/',(req,res)=>{
    res.send("HEllo");
})

const port = 3000;
app.listen(port);


//everytime when i generate a req on the web using this server middleware is running will be shown on vs code 