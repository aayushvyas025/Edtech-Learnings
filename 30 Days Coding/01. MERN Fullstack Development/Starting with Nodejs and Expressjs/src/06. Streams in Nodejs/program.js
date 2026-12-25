/**
 * * Streams in Nodejs
 * Streams in Nodejs are built-in interfaces for handling data sequentially in small chunks over time rather than loading an entire dataset into a memory all at once.
 *
 */

const fs = require("node:fs");
const http = require("node:http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200);
    return res.end("Welcome to Home Page !!!");
  }

  if (req.url === "/read-file") {
    res.writeHead(200);
    // const fileContent = fs.readFileSync("./file.txt", "utf-8");
    // return res.end(fileContent);

    /**
     * instead of `fs.readFileSync()` which load entire dataset into a memory all at once.
     * ? Instead of fs we used stream methods which create on top of fs module
     */
    const readableStream = fs.createReadStream("./file.txt");
    // This method fs.createReadStream(file-name) which helps to read file.
    readableStream.on("data", (chunk) => {
      res.write(chunk);
    });

    readableStream.on('end', () => {
        res.end(); 
    });

    readableStream.on('error', (err) => {
        console.log(err); 
        res.statusCode = 500; 
        res.end('Internal Server Error'); 
    })
  }
});

server.listen(8000, () => {
  console.log(`Server is running and up on http://localhost:${8000}`);
});
