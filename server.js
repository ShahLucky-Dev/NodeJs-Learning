import { log } from "console";
import http from "http";

const server = http.createServer((req, res) => {
  res.end("hello lucky!! welcome to my server");
  console.log(req.url);
  console.log(req.method);
});

server.listen(3000, () => {
  console.log("server running on port 3000");
});
