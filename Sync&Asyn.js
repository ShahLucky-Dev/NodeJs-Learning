import fs from "fs";

console.log("1.start");
fs.readFile("lucky.txt", "utf-8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(data);
});

console.log("2.End");
