/*const rawUrl = new URL(
  "https://myshop.in/search?item=headphones&budget=2000&brand=sony",
);

console.log(rawUrl.pathname);
console.log(rawUrl.searchParams.get("item"));
const budget = rawUrl.searchParams.get("budget");
console.log(Number(budget));

console.log(rawUrl.searchParams.get("brand"));
console.log(rawUrl.searchParams.get("color"));*/

import http from "http";

const server = http.createServer((req, res) => {
  const myUrl = new URL(req.url, "http://localhost:3000/");
  if (myUrl.pathname === "/home") {
    const name = myUrl.searchParams.get("name");
    if (!name) {
      res.end("welcome guest");
      return;
    }
    res.end(`home page - welcome ${name}`);
  } else if (myUrl.pathname === "/about") {
    res.end("about page");
  } else if (myUrl.pathname === "/api/profile") {
    const name = myUrl.searchParams.get("name") || "Guest";
    const userData = {
      name: name,
      status: "Active",
    };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(userData));
  } else {
    res.statusCode = 404;
    res.end("page not found");
  }
});

server.listen(3000);
