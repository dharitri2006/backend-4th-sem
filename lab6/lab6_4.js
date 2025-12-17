// Create a program that appends the text into a file named output.txt.
const fs=require("fs")
fs.appendFile('demo.txt','appened text',(err)=>{
    if(err){
        console.log("error: ",err)
        return
    }
    console.log("appended successfully..")
})