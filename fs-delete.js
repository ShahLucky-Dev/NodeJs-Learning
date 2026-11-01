import fs from "fs";

fs.writeFileSync("lucky.txt", "its for deleting file");

fs.unlinkSync("lucky.txt");
