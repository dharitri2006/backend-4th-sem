const { log } = require("console")
const os=require("os")

// 6) Write a program that prints: 
// • Operating system name
// • Release version
// • Platform
// • Architecture
console.log(os.type())
console.log(os.version())
console.log(os.platform())
console.log(os.arch())

// 7) Write a program that prints the total memory and free memory in GB
console.log(os.totalmem()/(1024 ** 3))
console.log(os.freemem()/(1024 ** 3))

// 8) Write a Node.js program that prints details about the currently logged-in user 
// in operating system
console.log(os.userInfo())

// 9) Write a program that prints how long the system has been running (uptime) in 
// seconds and in hours.
console.log(os.uptime()/36000)

// 10) Write a Node.js program that prints: (B)
// • Number of CPU cores
// • Model name of each core
// • Network interface details
console.log(os.cpus())
console.log(os.networkInterfaces())