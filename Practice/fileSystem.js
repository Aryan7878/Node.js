const { create } = require("domain");
let fs=require("fs").promises;
let {promisify} = require("util");
let webDew = promisify(require("fs").readFile);

fs.writeFile("cb.txt","this is simple call_back file data",(error)=>{
    if(error){
        console.log("file is loading error",error);
    }else{
        console.log("File is crrated with simple call_back");
    }
});

async function readFileWithPromises(){
    try{
        let data = await fs.readFile("cb.txt","utf-8");
        console.log("async file data: ,data")

    }catch(error){

            console.log("Error is loading:" ,error)

    }
}

readFileWithPromises();

async function readWithpromisify(){
    try{
        let fileData = await webDew("cb.txt" ,"utf-8");
        console.log("Reading the fileData with custom", fileData)
    }catch(error){
        console.log(error)

    }
    
}

readWithpromisify();