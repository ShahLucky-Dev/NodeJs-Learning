import fs from "fs";

//fs.writeFileSync("student.txt", "My name is lucky. i am learning Node.js");

fs.appendFileSync(
  "student.txt",
  "\n My goal is to become a Full Stack Developer.",
);

const data = fs.readFileSync("student.txt", "utf-8");

console.log(data);
