// Write a program to delete a file named temp.txt using fs.unlink() and display 
// success or error.
const fs=require('fs')
fs.unlink('hello.txt',(err)=>{
    if(err){
        console.log("error: ",err)
        return
    }
    console.log("deleted successfully..")
})