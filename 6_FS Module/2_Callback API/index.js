const fs = require("fs")

//!1)mkdir()

//*Example 1:
fs.mkdir("D://Cricket", (error) => {
  if (error) {
    console.log(error)
    return;
  }
  console.log("Folder Created Successfully 🥳")
})

//*Example 2:
fs.mkdir("D://Snacks/Samosa", { recursive: true }, (error) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log("Folder Created Successfully 🥳")
})

//!2)readdir()
fs.readdir("D://Cricket", (error, result) => {
  if (error) {
    console.log(error)
    return;
  }
  console.log(result)
})

//!3)rmdir() and rm()

//*Example 1:
fs.rmdir("D://Qspiders", (error) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log("Folder Deleted Successfully 🥳")
})

//*Example 2:
fs.rm("D://Cricket", { recursive: true }, (error) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log("Folder Deleted Successfully 🥳")
})

//*Example 3:
fs.rm("D://Cricket", { recursive: true, force: true }, (error) => {
  if (error) {
    console.log(error);
    return;
  }
  console.log("Folder Deleted Successfully 🥳")
})