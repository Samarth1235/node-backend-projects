const http = require('http');

const server = http.createServer((req,res)=>{
    res.end("home page");
})

const port = 3000;
server.listen(port);