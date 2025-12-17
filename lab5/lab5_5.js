const url = require('url');
const myURL = new URL("https://example.com:8090");
myURL.pathname='/products/item';
myURL.searchParams.append("id","101");
myURL.searchParams.append("color","black");

console.log("Final URL",myURL)
console.log("Serialized URL :", myURL.toString());