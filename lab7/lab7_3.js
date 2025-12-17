// Create a webapp in NodeJS which reads ƒles like about.txt, contact.txt and display 
// it using http core module
const http=require("http")
const fs=require("fs")

const server=http.createServer((req,res)=>{
    res.setHeader("content-type","text/plain")
    if(req.url==="/"){
        fs.readFile("home.txt",(err,data)=>{
            if(err){
                res.end(err)
            }
            res.end(data)
        })
    }
    else if(req.url==="/contact"){
        fs.readFile("contact.txt",(err,data)=>{
            if(err){
                res.end(err)
            }
            res.end(data)
        })
    }
    else if(req.url==="/about"){
        fs.readFile("about.txt",(err,data)=>{
            if(err){
                res.end(err)
            }
            res.end(data)
        })
    }
    else if(req.url==="/login"){
        fs.readFile("login.txt",(err,data)=>{
            if(err){
                res.end(err)
            }
            res.end(data)
        })
    }
    else if(req.url==="/details"){
        fs.readFile("details.txt",(err,data)=>{
            if(err){
                res.end(err)
            }
            res.end(data)
        })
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