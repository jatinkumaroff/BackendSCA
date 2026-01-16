// used for creating server

const http = require("http");
// server function param=> callback function (request, response)
// res.end() is like return statement
 const server = http.createServer(function (req,res) {
    res.end("server created");
})
//  listen function => param - port number
server.listen(7894);