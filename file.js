import { error, log } from "console";
import fs from "fs";

//const result = fs.readFileSync("./student.txt", "utf-8"); //it can return
fs.readFile("./student.txt", "utf-8", (error, result) => {
  //it takes an argument for return;
  if (error) {
    console.log("error", error);
  } else {
    console.log(result);
  }
});

//console.log(result);

const write = fs.writeFileSync("./student.txt", "hii i am lucky");

//console.log(write);

fs.cpSync("./student.txt", "./copy.txt"); //its copy a file

fs.unlinkSync("./copy.txt"); // it deletes the file

//fs.mkdirSync("./myFolder"); //it will create a folder

fs.appendFileSync("./student.txt", "heyy i am new  \n"); //its append after line

fs.unlinkSync("./myFolder");
