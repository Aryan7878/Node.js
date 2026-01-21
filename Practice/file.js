// async methos

// let fs =require('fs');
// fs.writeFile("demo.txt","welcome to file module",(err)=>{
//     if(err){
//         console.log("Error creating file");
//     }else{
//         console.log("demo file created");
//     }
// });

//  sync method 
let fs = require('fs')
fs.writeFileSync("syncFile.txt","Welcome to file system module sync file");
console.log("Sync file created");



//READ a file 
//Async

// fs.readFile("asyncFile.txt","utf8",(err,data)=>{
//     if(err){
//         console.log("Error reading file");
//     }else{
//         console.log("Async File Data")
//     }
// })

// append data file 
// Async 

// fs.appendFile("asyncFile.txt","\nNew data added",(err)=>{
//     if(err){
//         console.log("Error appending ");

//     }else{
//         console.log("Asyn data appended");
//     }
// });

// Sync 

fs.appendFileSync("syncFile.txt","\nNew data added");
console.log("Sync data appended");