// Write a program that creates a folder named my-data using fs.mkdir(). If the folder 
// already exists, show an appropriate message.
// const { log } = require("console");
const fs=require("fs")
console.log("hello");
fs.mkdir('my-folder',(err)=>{
    if(err){
        if(err.code==='EEXIST'){
            console.log("already exsits")
        }
        else{
            console.log("error creating folder");
            
        }
    }
    console.log("folder created sucessfully..")
})