const path = require("path")

//!1)basename() -- last portion of the path
// console.log(path.basename("E:/private/girlfriend/photos/img.jpg"))
// console.log(path.basename("C:/Users/Admin/Desktop/Red Plate/script.js"))
// console.log(path.basename("C:/Users/Admin/Desktop/Red Plate"))
// console.log(path.basename(__filename))
// console.log(path.basename(__filename, ".js"))

//!2)dirname() -- path where the file or folder is present
// console.log(path.dirname("E:/private/girlfriend/photos/img.jpg"))
// console.log(path.dirname("C:/Users/Admin/Desktop/Red Plate/script.js"))
// console.log(path.dirname("C:/Users/Admin/Desktop/Red Plate"))
// console.log(path.dirname(__filename))

//!3)extname() -- returns the extension of a file
// console.log(path.extname("index.html"))
// console.log(path.extname("hello.js"))
// console.log(path.extname("audio.mp3"))
// console.log(path.extname("video.mp4"))
// console.log(path.extname("pavan"))
// console.log(path.extname(__filename))
// console.log(path.extname(__dirname))

//!4)join() -- join the path segments
// console.log(path.join("C:","Users","Admin","Desktop","Node","index.js"))
// console.log(path.join("C:","Users","Admin","Desktop","Node","index.js",".."))
// console.log(path.join("C:","Users","Admin","Desktop","Node","index.js","."))
// console.log(path.join("C:", "Users", "Admin", "Desktop", "Node", "index.js", "..", ".."))

//!5)normalize() -- convert irregular path to regular path
// console.log(path.normalize("E:/private/girlfriend/photos/img.jpg"))
// console.log(path.normalize("E:///private//girlfriend//photos/img.jpg"))
// console.log(path.win32.normalize("E:///private//girlfriend//photos/img.jpg"))
// console.log(path.posix.normalize("E:///private//girlfriend//photos/img.jpg"))

//!6)parse() -- converts path into object
console.log(path.parse("E:/private/girlfriend/photos/img.jpg"))
console.log(path.parse(__filename))
console.log(path.parse(__filename).ext)
console.log(path.parse(__filename).name)
console.log(path.parse(__filename).dir)
console.log(path.parse(__filename).root)