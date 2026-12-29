/**
 * Let understand with example how we can use es-module statements
 */

/**
 * ? Name export
 * Named export use when a file provides multiple utilities, functions, or constants
 */

export const sayHello = () => console.log("Hello from Inside Nodejs");
export const sayThanks = () => console.log("Thanks for choosing Nodejs");

//? this export method helps to exports both utility methods

/**
 * ? Export default
 * export default when a file has one primary purpose—such as a single React component, class, or main function.
 */

const twiceOfNumber = (num) => num * 2;
const thriceOfNumber = (num) => num * 3;

export default {
  twiceOfNumber,
  thriceOfNumber,
}; 

//? this export default will export whole file as object 
