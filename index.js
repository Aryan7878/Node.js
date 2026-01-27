//import { createServer } from 'node:http';
const http = require('node:http');
const hostname = '127.0.0.1';
const port = 7000;

const server = createServer((req, res) => {
    res.setHeader('Content-Type' , 'text/plain');
     if (req.url === "/") {
        res.write("this is my page");
     } else if (req.url === "about_us") {
        res.write("this is about us page")
        }else if (req.url === "contact") {
            res.write("this is contact page")
        }else {
            res.write("404 page not found")
        }
        res.end();
    //res.end('Welcome to Node js\n');
});

server.listen(port,hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});