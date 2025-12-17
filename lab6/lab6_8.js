// Write a program that copies a file named source.txt to a new file named backup.txt 
// using fs.copyFile().
const fs=require("fs")
fs.copyFile('demo.txt','new.txt',(err)=>{
    if(err){
        console.log(err)
        return
    }
    console.log("file copied")
})