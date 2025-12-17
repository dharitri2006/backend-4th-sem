const cp = require("child_process")
const child = cp.spawn("bash", ["-c", "ls -R /"])

child.stderr.on("data", (data) => {
    console.log(`STDERR: ${data}`)
})
child.stdout.on("data", (data) => {
    console.log(`STDOUT: ${data}`)
})
child.on("close", (code) => {
    console.log(`CLOSE: ${code}`)
});