import http from "http";

const server = http.createServer((req, res) => {
  const host = req.headers.host;
  const browser = req.headers["user-agent"];

  const myUrl = new URL(req.url, `http://${host}`);

  if (myUrl.pathname === "/api/info") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ host, browser }));
  } else {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "Routes not found" }));
  }
});

server.listen(3000);
