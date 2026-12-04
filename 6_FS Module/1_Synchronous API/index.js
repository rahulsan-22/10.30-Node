const fs = require("fs")

//!1)mkdirSync() -- creates a folder
// fs.mkdirSync("C://Breakfast")
// fs.mkdirSync("C://Breakfast/Dosa")
// fs.mkdirSync("C://Lunch/Biryani/Chicken/Tikka/Spicy",{ recursive: true })

//!2)readdirSync() -- reads the files of a folder
// let files = fs.readdirSync("C://Breakfast")
// console.log(files)
// files.forEach((singleFile) => {
//   console.log(singleFile)
// })

//!3)rmdirSync -- deletes the folder
// fs.rmdirSync("C://Lunch/Biryani/Chicken/Tikka/Spicy")
// fs.rmdirSync("C://Breakfast")
// fs.rmSync("C://Breakfast", { recursive: true })
// fs.rmSync("C://Breakfast", { recursive: true, force: true })

//!4)writeFileSync() -- create a file
// fs.writeFileSync("Secret.txt", "Something is There")
// fs.writeFileSync("index.html", "<h1>Good Morning Everyone 💥</h1>")

//!5)readFileSync() -- reads a file
// let textFileData = fs.readFileSync("Secret.txt","utf8")
// console.log(textFileData)
// let htmlFileData = fs.readFileSync("index.html","utf8")
// console.log(htmlFileData)

//!6)appendFileSync() --keeping the earlier data will add new data
// fs.appendFileSync("Secret.txt","\nBut take is in serious way")

//!7)copyFileSync() -- copies the content of one file and adds into another
// fs.copyFileSync("Secret.txt","Someting.txt")

//!8)statSync() -- gives information about a file
// let stats = fs.statSync("Someting.txt")
// console.log(stats)
// console.log(stats.isDirectory()) //false
// console.log(stats.isFile()) //true
// console.log(stats.size)
// console.log(stats.birthtime)
// console.log(stats.mtime)

//!9)unlinkSync() -- deletes a file
// fs.unlinkSync("index.html")