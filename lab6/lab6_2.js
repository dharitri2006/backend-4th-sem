// Use fs.readFileSync() to read info.txt and print the content, Compare execution with
// the asynchronous version.
const fs=require("fs")
console.log("start")
try{
    const data=fs.readFileSync('hello.txt','utf-8')
    console.log(data)
}
catch(err){
    console.log(err)
}
console.log("end")