/**
 * ? Built-in Modulus in Nodejs
 * - We understand that nodejs have built-in modulus which are core of nodejs to perform operation like file accessing, create web-server, accessing os level to perform system based operation etc.
 * - We don't required to install separately for our application/project
 * Let explore some nodejs core modulus
 */
const os = require("os");
// Importing operating system module from core nodejs library.
const path = require("path");
// Importing path module from core nodejs library
const fs = require("fs");

/**
 * ? Operating system  module methods and properties
 */
const systemFreeMem = os.freemem();
console.log(`Free Memory in ${systemFreeMem} Byte`);

const systemMem = os.totalmem();
console.log(`Total Memory in ${systemMem} Byte`);

const sysHostName = os.hostname();
console.log(sysHostName); // Output: aayush

const sysUserInfo = os.userInfo();
console.log(sysUserInfo);

/**
 * ? Path module methods and properties
 */
console.log("Directory Path", __dirname); // It give absolute direct directory  path of our current folder
console.log("Filename Path", __filename); // It give absolute file name path of our current folder
// ? We can use path.__direname or path.__filename also both is same

console.log(path.parse(__dirname));
console.log(path.basename(__dirname)); // Output: 02. Built-in Modulus in Nodejs
console.log(path.basename(__filename)); // Output: program.js

console.log(path.join("/my-folder", "/folder", "file.txt"));

/**
 * ? fs modules methods and properties
 * In fs module methods we have two types sync and async
 *   sync : sync method will block main loop of js execution
 *   async: async method will not block the main loop of js execution instead it will wait upto execute all sync operations completed than async operation start executing.
 */

/**
 * Reading file
 */
// async method
fs.readFile("./file.txt", "utf-8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});

// sync method
const fileContent = fs.readFileSync("./file.txt", "utf-8");
console.log(fileContent);

/**
 * Writing File
 */

// async method
fs.writeFile("./file-2.txt", "Writing something in this file", (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("File written successfully!!!");
});

// sync method
fs.writeFileSync(
  "script.js",
  `console.log('Hello World')\n 
       function greeting(){\n
          console.log("Hello how are you Aayush");\n
        }\n 
        greeting() `,
  "utf-8",
);
