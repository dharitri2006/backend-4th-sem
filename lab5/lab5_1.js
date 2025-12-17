const { exec } = require("child_process");

exec("node --version", (err, stdout, stderr) => {
    if (err) {
        console.log("Error from js file", err);
        return;
    }
    if (stderr) {
        console.log("Error from js file", stderr);
        return;
    }
    console.log("Node Version:", stdout);
});

exec("ls -R /", (err, stdout, stderr) => {
    if (err) {
        console.log("Error from js file", err);
        return;
    }
    if (stderr) {
        console.log("Error from js file", stderr);
        return;
    }
    console.log("Directory List:", stdout);
});


exec("python3 p1.py", (err, stdout, stderr) => {
    if (err) {
        console.log("Error from js file", err);
        return;
    }
    if (stderr) {
        console.log("Error from js file", stderr);
        return;
    }
    console.log("Python Output:", stdout);
});