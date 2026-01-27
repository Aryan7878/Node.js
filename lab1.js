//Create Secure File Upload Endpoint in Node.js
// const fs = require('fs');
// fs.writeFile(
//     "secure.txt",
//     "Private Data",
//     { flag: "wx", mode: 0o600 },
//     () => console.log("Secure file created!")
// );

// const fs = require("fs");

// fs.open("example.txt", "w", (err, fd) => {
//     if (err) {
//         console.log("Error opening file:", err);
//         return;
//     }

//     const data = "This data is written using w flag";

//     fs.write(fd, data, (err) => {
//         if (err) {
//             console.log("Error writing file:", err);
//             return;
//         }

//         console.log("Data written successfully");

//         fs.close(fd, () => {
//             console.log("File closed");
//         });
//     });
// });
 
//for read
// const fs = require("fs");

// const fd = fs.openSync("example.txt", "r");

// const buffer = Buffer.alloc(1024);
// const bytesRead = fs.readSync(fd, buffer, 0, buffer.length, 0);

// console.log(buffer.toString("utf-8", 0, bytesRead));

// fs.closeSync(fd);

//lab1
//read file using a flag
const fs= require("fs");
// fs.readFile("write.txt",{flag:"r",encoding:"utf8"},(err,data)=>{
//     if(err)throw err;
//     console.log(data);
// });

//lab 2
//Write file using a flag
// fs.writeFile("write.txt","Hello World",{flag:"w"},()=>{
//     console.log("File Written");
// });

//lab 3
//Append data using a flag
fs.writeFile("log.txt","Log Entry\n",{flag:"a"},()=>{
console.log("Data appended successfully")
});