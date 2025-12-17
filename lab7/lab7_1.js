// Create a hello world webapp using “http” core module in NodeJS.
const http = require("http")
const server=http.createServer((req,res)=>{
    res.end("hello world..")
})
server.listen(3000,()=>{
    console.log("server started @ 3000")
})