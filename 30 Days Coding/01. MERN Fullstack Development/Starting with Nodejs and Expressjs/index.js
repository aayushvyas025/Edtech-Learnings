/**
 * Here we import all Math module  with require method
 */
const mathOperation = require("./src/01. Introduction to Nodejs, Modules and Local Modules/program");

let result = mathOperation.add(5, 10);
console.log(result); // Output: 15

result = mathOperation.subtract(5, 10);
console.log(result); // Output: 5

result = mathOperation.multiply(8, 2);
console.log(result); // Output: 16

result = mathOperation.division(2, 20);
console.log(result); // Output: 10

result = mathOperation.modulus(2, 10);
console.log(result); // Output: 0
