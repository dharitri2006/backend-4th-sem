const { log } = require("console");
const path = require("path");

// 1) Write a Node.js program that prints the directory name, file name, file extension, 
// and full path of the code file.
console.log(path.dirname(__dirname));
console.log(path.basename(__filename));
console.log(path.extname('path.js'));

// 2) Create a program that joins "users", "arjun", "documents", "project" into a 
// single path using path.join().
console.log(path.join('users','arjun','documents','projects'));

//3) Write a program to fix the path="//folder//subfolder////file.txt" using 
// path.normalize() and display the clean normalised path. 
console.log(path.normalize('//folder//subfolder////file.txt'))

// 4) Write a program that checks whether the given path is absolute or relative paths.
console.log(path.isAbsolute('/Users/dharitri/Desktop/SEM4/bewtLab/lab4'))

// 5) Write a Node.js program that uses path.resolve() to convert "folder", "subfolder", 
// "app.js" into an absolute path. Print the final resolved path.
console.log(path.resolve("folder", "subfolder", "app.js" ))

