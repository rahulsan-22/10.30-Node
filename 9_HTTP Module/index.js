import http from "http";
let server = http.createServer((req, res) => {
  // console.log(req)
  // console.log(res)
  // console.log("Server Created")
  // console.log(req.url)
  // console.log(req.method)
  // console.log(req.headers)
  // console.log(req.httpVersion)
  // res.statusCode = 200;
  // res.statusMessage = "OK"
  // res.setHeader('Content-Type', "text/html")
  // res.end("<h1>Welcome</h1>")
  res.writeHead(200, "Good", { 'Content-Type': "text/html" })
  res.write("<h1>Hope you understood HTTP Module</h1>")
  res.write("<p>If not ask me i will explain</p>")
  res.end()
})
server.listen(8000, () => {
  console.log("Server started at port : 8000")
})