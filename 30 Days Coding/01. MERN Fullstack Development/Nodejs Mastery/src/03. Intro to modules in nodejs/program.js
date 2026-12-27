/**
 * * Intro to Modules in Nodejs 
 * Let understand modules in nodejs 
 *  
 * 1. What are modules ? 
 *  A module is a reusable block of code that encapsulates specific functionality and can be shared with other files. 
 * 
 *  For example: imagine building an e-commerce application 
 *   
 * e-commerce app 
 *    |---------- server.js 
 *    |---------- auth.js 
 *    |---------- products.js 
 *    |---------- database.js 
 * 
 *  Each files handles a specific responsibility instead of writing everything inside `server.js`, we divide the application into smaller and manageable modules. 
 * 
 * 2. Why do we need modules ? 
 *   - Code reusability: Reuse the functionality across file. 
 *   - Maintainability: Easier to modify and debug the code. 
 *   - Encapsulation: Keep implementation details private. 
 *   - Separation of concerns: Give each module a specific responsibility. 
 *  
 * 3. Types of Modules in Node.js 
 *  Nodejs modules are generally categorized into three types: 
 *  1. Built-in modules: Provided by node.js itself. No installation required for example fs, os, http, path etc. 
 *  2. Local Modules: Modulus which created by developers with their own applications. 
 *  3. Third Party Modules: Developed by external developers and install through package managers like npm etc.     
 */