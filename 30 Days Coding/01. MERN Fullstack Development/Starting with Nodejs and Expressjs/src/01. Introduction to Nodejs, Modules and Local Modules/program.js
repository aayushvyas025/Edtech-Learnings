/**
 * * Introduction to Nodejs, Modules and Local Modules.
 *
 * ? What is Nodejs ?
 * Node.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 engine. It allows developers to run JavaScript outside the browser to build server-side applications, command-line tools, and perform system-level tasks (like reading files or managing network requests) that were previously impossible due to browser security restrictions.
 *
 * Let's write first js program with node
 */

function greeting(msg) {
  console.log(`Hello ${msg} from nodejs`);
}

greeting("User");

/**
 * ? What is Nodejs Modules
 *  Node.js modules are reusable block of javascript code encapsulated in separated file or folders that keep applications organized, maintainable, and scalable. Every `.js` file in a Node.js project treated is own isolated module.
 *
 *  Three Types of Node.js Module
 *  - Core (Built-in) Modules: Included in natively with node.js and not required installation. common examples like `fs` (file system), `http` (web-servers), `path` (file-paths), and `os` (operating-system).
 * - Local Modules: Custom files which created inside our own project folder to break down the business logic, database connection, or helper functions.
 * - Third-Party Modules: Open-source packages created by the community and installed via `npm` (Node Package Manager) using npm install <package-name> (such as `express` or `lodash`). These live inside a project's node_modules folder.
 *
 *  Let's create local module
 */

const add = (one, two) => one + two;
const subtract = (one, two) => two - one;
const multiply = (one, two) => one * two;
const division = (one, two) => two / one;
const modulus = (one, two) => two % one;

// Above we create some methods of arithmetic operations add, subtract, multiply, division, modulus now we want to use as modules method so for that we have to use require/module.exports in CommonJS type or import/export in ES6 Type but we are using common js so module.export

module.exports = { add, subtract, multiply, division, modulus };
