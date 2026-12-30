import http from "http";

const server = http.createServer((req, res) => {
  const myUrl = new URL(req.url, "http://localhost:3000");

  if (myUrl.pathname === "/api/profile") {
    if (req.method === "GET") {
      const name = myUrl.searchParams.get("name");
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ name: name || "guest", status: "Active" }));
    } else if (req.method === "POST") {
      res.writeHead(201, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "profile created successfully" }));
    } else {
      res.writeHead(405, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "method not allowed" }));
    }
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "route not found" }));
  }
  // console.log(req.headers.host);
  // console.log(req.headers["user-agent"]);
});

server.listen(3000);
