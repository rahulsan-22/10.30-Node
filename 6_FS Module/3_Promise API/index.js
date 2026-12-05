// import fs from "fs/promises"

//!mkdir()

//*Example 1:
// try {
//   await fs.mkdir("D://Weekend")
//   console.log("Folder Created Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//*Example 2:
// try {
//   await fs.mkdir("D://Weeday/Monday", { recursive: true })
//   console.log("Folder Created Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//!2)readdir()
// try {
//   let result = await fs.readdir("D://Weekday")
//   console.log(result)
// } catch (error) {
//   console.log(error)
// }

//!3)rmdir()

//*Example 1:
// try {
//   await fs.rmdir("D://Weekend")
//   console.log("Folder Deleted Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//*Example 2:
// try {
//   await fs.rm("D://Weekday", { recursive: true })
//   console.log("Folder Deleted Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//*Example 3:
// try {
//   await fs.rm("D://Weekday", { recursive: true, force: true })
//   console.log("Folder Deleted Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//!4)writeFile()
// try {
//   await fs.writeFile("main.java", `System.out.println("Hiii")`)
//   console.log("File Created Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//!5)readFile()
// try {
//   let result = await fs.readFile("main.java", "utf-8")
//   console.log(result)
// } catch (error) {
//   console.log(error)
// }

//!6)appendFile()
// let program = `
// int a = 10;
// int b = 20;
// System.out.println(a+b);
// `
// try {
//   await fs.appendFile("main.java", program)
//   console.log("Program Written Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//!7)copyFile()
// try {
//   await fs.copyFile("main.java", "app.java")
//   console.log("Copied Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }

//!8)stat()
// try {
//   let stats = await fs.stat("main.java")
//   console.log(stats)
//   console.log(stats.isDirectory())
//   console.log(stats.isFile())
//   console.log(stats.size)
//   console.log(stats.birthtime)
//   console.log(stats.mtime)
// } catch (error) {
//   console.log(error)
// }

//!9)unlink()
// try {
//   await fs.unlink("app.java")
//   console.log("Deleted File Successfully 🥳")
// } catch (error) {
//   console.log(error)
// }