// Create a program that writes the text into a file named output.txt.
const fs=require("fs")
fs.writeFile('demo.txt','hello again from another file..',(err)=>{
    if(err){
        console.log("error: ",err)
        return
    }
    console.log("file created..")
})