// const fs = require("fs")

//!1)mkdir()

//*Example 1:
// fs.mkdir("D://Cricket", (error) => {
//   if (error) {
//     console.log(error)
//     return;
//   }
//   console.log("Folder Created Successfully 🥳")
// })

//*Example 2:
// fs.mkdir("D://Snacks/Samosa", { recursive: true }, (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("Folder Created Successfully 🥳")
// })

//!2)readdir()
// fs.readdir("D://Cricket", (error, result) => {
//   if (error) {
//     console.log(error)
//     return;
//   }
//   console.log(result)
// })

//!3)rmdir() and rm()

//*Example 1:
// fs.rmdir("D://Qspiders", (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("Folder Deleted Successfully 🥳")
// })

//*Example 2:
// fs.rm("D://Cricket", { recursive: true }, (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("Folder Deleted Successfully 🥳")
// })

//*Example 3:
// fs.rm("D://Cricket", { recursive: true, force: true }, (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("Folder Deleted Successfully 🥳")
// })

//!4)writeFile()
// fs.writeFile("main.py", "print('Hello')", (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("File Created Successfully 🥳")
// })

//!5)readFile()
// fs.readFile("main.py", "utf-8", (error, result) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log(result)
// })

//!6)appendFile()
// let program = `
// a=10;
// b=20;
// print(a+b)
// `
// fs.appendFile("main.py", program, (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("Program Written Successfully 🥳")
// })

//!7)copyFile()
// fs.copyFile("main.py", "add.py", (error) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log("Copied Successfully 🥳")
// })

//!8)stat()
// fs.stat("main.py", (error, result) => {
//   if (error) {
//     console.log(error);
//     return;
//   }
//   console.log(result)
//   console.log(result.isDirectory())
//   console.log(result.isFile())
//   console.log(result.size)
//   console.log(result.birthtime)
//   console.log(result.mtime)
// })

//!9)unlink()
// fs.unlink("add.py", (error) => {
//     if (error) {
//       console.log(error);
//       return;
//     }
//   console.log("Deleted File Successfully 🥳")
// })