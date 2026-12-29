// const mathOperation = require('./src/04. Working with local modules in nodejs/commonjs modules/mathOperations');
// const multipleExportObj = require('./src/04. Working with local modules in nodejs/commonjs modules/multiData');
// const operations = require('./src/04. Working with local modules in nodejs/commonjs modules/exportsRef');
/**
 * ?  In common js if we need to import any type of module
 */

// const sumResult = mathOperation.add(19, 29);
// console.log(sumResult);

// const subtractResult = mathOperation.subtract(100, 50);
// console.log(subtractResult);

// const exponentResult = mathOperation.exponent(4, 2);
// console.log(exponentResult);

// console.log(multipleExportObj);

// const {superHeroes, userInfo} = multipleExportObj;
// console.log('SUPER-HEROES: ', superHeroes);
// console.log('USER-INFO: ', userInfo)

// const greetingMethod = multipleExportObj.greetingMethod;
// greetingMethod.sayHello();
// greetingMethod.sayThanks();

// const squareResult = operations.square(15);
// console.log(squareResult); // Output: 225
// const cubeResult = operations.cube(15);
// console.log(cubeResult); // Output: 3375

/**
 * ? ES6 Module
 *  In the es6 module we can directly use import and export statement to import our modules methods
 * Let understand with example
 */

//?  Here we use import statement for importing in es-6 module
import {
  sayHello,
  sayThanks,
} from "./src/04. Working with local modules in nodejs/es-6 modules/program.mjs";

import mathOperation from "./src/04. Working with local modules in nodejs/es-6 modules/program.mjs";
//! Here in es module system we have to give local modules extensions like mjs or js otherwise it give error
sayHello();
sayThanks();

const twiceRes = mathOperation.twiceOfNumber(2222);
console.log(twiceRes); // Output: 4444

const thriceRes = mathOperation.thriceOfNumber(99);
console.log(thriceRes); // Output: 297
