import fs from "fs"

//!Blocking Code (Synchronous)
console.log("Hi");
let data = fs.readFileSync("./demo.txt", "utf-8")
console.log(data);
console.log("Bye");

//!Non-Blocking Code (Asynchronous)
console.log("Hi");
fs.readFile("./demo.txt","utf8", (err,data) => {
 err  ? console.log(err) : console.log(data)
})
console.log("Bye");