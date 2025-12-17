// Create a webapp with 5 pages like about, contact etc.. using “http” core module in 
// NodeJS.
const http = require("http")
const server=http.createServer((req,res)=>{
    res.setHeader("content-type","text/plain")
    if(req.url==="/"){
        res.statusCode=200
        res.end("HOME PAGE....")
    }
    else if(req.url==="/contact"){
        res.statusCode=200
        res.end("CONTACT PAGE....")
    }
    else if(req.url==="/about"){
        res.statusCode=200
        res.end("ABOUT PAGE....")
    }
    else if(req.url==="/login"){
        res.statusCode=200
        res.end("LOGIN PAGE....")
    }
    else if(req.url==="/details"){
        res.statusCode=200
        res.end("DETAILS PAGE....")
    }
    else{
        res.statusCode=400
        console.log("page not found..")
        res.end("page not found..")

    }
})
server.listen(3000,()=>{
    console.log("server started @ 3000")
})