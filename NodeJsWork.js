import os from "os";
import fs from "fs";
console.log(os.cpus().length);

fs.readFile("student.txt", "utf-8", (err, result) => {
  console.log(result);
});

console.log(1);
console.log(2);
