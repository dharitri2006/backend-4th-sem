const EventEmitter = require('events'); // it is a class like thing so objects can be created
const emitter = new EventEmitter

emitter.on("greet",()=>{
    console.log("Hello World");
})
emitter.emit("greet");

setInterval(()=>{
    emitter.emit("tick")
},1000);
emitter.on("tick",()=>{
    console.log("Tick event occured")
})