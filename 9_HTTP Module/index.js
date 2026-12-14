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
// import { URL } from "url"
// const server = http.createServer((req, res) => {
//   const myURL = new URL(req.url, `http://${req.headers.host}`)
//   console.log(myURL)
//   if (myURL.pathname === "/") {
//     res.writeHead(200, "OK", { "content-type": "text/html" })
//     res.end("<h1>Home Page</h1>")
//   } else if (myURL.pathname === "/product") {
//     if (req.url === "/product") {
//       res.writeHead(200, "OK", { "content-type": "text/html" })
//       return res.end("<h1>ALL PRODUCTS</h1>")
//     }
//     if (myURL.searchParams.get("category") === "phone") {
//       res.writeHead(200, "OK", { "content-type": "text/html" })
//       return res.end("<h1>Mobiles Page</h1>")
//     } else if (myURL.searchParams.get("category") === "watches") {
//       res.writeHead(200, "OK", { "content-type": "text/html" })
//       return res.end("<h1>Watches Page</h1>")
//     } else {
//       res.writeHead(404, "NOT FOUND", { "content-type": "text/html" })
//       return res.end(`<h1>${myURL.searchParams.get("category")} Not Found</h1>`)
//     }
//   } else {
//     res.writeHead(404, "Not Found", { "content-type": "text/html" })
//     res.end(`${req.url} Not Found`)
//   }
// })
// server.listen(5000, () => {
//   console.log("Server running on port : 5000")
// })

//!Serving Pages
import fs from "fs"
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    fs.readFile("./public/index.html", (error, data) => {
      if (error) {
        console.log(error);
        return;
      }
      res.writeHead(200, "OK", { "content-type": "text/html" })
      res.end(data)
    })
  }
  else if (req.url === "/about") {
    fs.readFile("./public/about.html", (error, data) => {
      if (error) {
        console.log(error);
        return;
      }
      res.writeHead(200, "OK", { "content-type": "text/html" })
      res.end(data)
    })
  } else if (req.url === "/contact") {
    fs.readFile("./public/contact.html", (error, data) => {
      if (error) {
        console.log(error);
        return;
      }
      res.writeHead(200, "OK", { "content-type": "text/html" })
      res.end(data)
    })
  } else {
    fs.readFile("./public/404.html", (error, data) => {
      if (error) {
        console.log(error);
        return;
      }
      res.writeHead(404, "NOT FOUND", { "content-type": "text/html" })
      res.end(data)
    })
  }
})
server.listen(8000, () => {
  console.log("Server running on port : 8000")
})