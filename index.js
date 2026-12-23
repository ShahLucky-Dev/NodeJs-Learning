import http from "http";
import fs from "fs";

const myServer = http.createServer((req, res) => {
  const log = `${Date.now()} : "request recieved"\n`;
  fs.appendFile("request.txt", log, (err, data) => {
    res.end("request recieved");
  });
});

myServer.listen(8000, () => {
  console.log("server running ");
});
