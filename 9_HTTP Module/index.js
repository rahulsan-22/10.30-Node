// //!Importing http module
import http from "http";

// //!Creating a server
// const server = http.createServer((req, res) => {
//   //*Basics
//   // console.log(req)
//   // console.log(res)
//   // console.log("Server Created Successfully 🥳")
//   //*Request Object
//   // console.log(req.url)
//   // console.log(req.method)
//   // console.log(req.headers)
//   // console.log(req.httpVersion)
//   //*Response Object
//   // res.statusCode = 200;
//   // res.statusMessage = "OK";
//   // res.setHeader("Content-Type", "text/html");
//   // res.end("<h1>Welcome to Qspsiders</h1>");
//   //*writeHead() and write()
//   res.writeHead(200, "OK", { "content-type": "text/html" })
//   res.write("<h1>Hello Everyone</h1>")
//   res.write("<p>Hope your life is going well</p>")
//   res.end()
// })

// //!Listening to server
// server.listen(8000, () => {
//   console.log("Server is running on port: 8000")
// })

//!Routing
// let server = http.createServer((req, res) => {
//   if (req.url === "/" && req.method === "GET") {
//     res.writeHead(200, "OK", { "content-type": "text/html" })
//     res.end("<h1>Home Page</h1>")
//   } else if (req.url === "/about" && req.method === "GET") {
//     res.writeHead(200, "OK", { "content-type": "text/html" })
//     res.end("<h1>About Page</h1>")
//   } else if (req.url === "/contact" && req.method === "GET") {
//     res.writeHead(200, "OK", { "content-type": "text/html" })
//     res.end("<h1>Contact Page</h1>")
//   }else if (req.url === "/students" && req.method === "GET") {
//     res.writeHead(200, "OK", { "content-type": "text/html" })
//     res.end("<h1>Students Page</h1>")
//   } else {
//     res.writeHead(404, "Not Found", { "content-type": "text/html" })
//     res.end(`<h1>${req.url} Page Not Found</h1>`)
//   }
// })
// server.listen(8080, () => {
//   console.log("Server running on port : 8080")
// })


//!Routing and URL Module
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, "OK", { "content-type": "text/html" })
    res.end("<h1>Home Page</h1>")
  }
  else if (myURL.pathname === "/student") {
    res.writeHead(200, "OK", { "content-type": "text/html" })
    res.end("<h1>Student Page</h1>")
  } else {
    res.writeHead(404, "Not Found", { "content-type": "text/html" })
    res.end(`<h1>${req.url} Not Page</h1>`)
  }
})
server.listen(1234, () => {
  console.log("Server running on port : 1234")
})