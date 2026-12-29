/**
 * * exports reference of module in nodejs
 * In nodejs (Common JS Module), `exports` is  simply shorthand variable that initially points to exact same object in memory as module.exports.
 *
 *  When nodejs executes a file, it wraps your code inside a function and passes module.exports into the exports parameter:
 *  (function (exports, require, module, __filename, __dirname) {
 *    your module code runs here
 *   })
 *
 * At the start of execution, `module.exports` is an empty object ({}), and exports reference that same object (exports === module.exports is true). However, require() only ever return module.exports.
 *
 * Let understand  exports with code example
 */

console.log(exports === module.exports);

exports.square = (num) => num ** 2;
exports.cube = (num) => num ** 3;

console.log(module.exports);
