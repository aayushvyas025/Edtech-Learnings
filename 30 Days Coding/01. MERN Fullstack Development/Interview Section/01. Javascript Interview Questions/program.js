document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM Content loaded Successfully");

  //? Q1. Print Hello World to the Console
  // console.log("Hello World");

  //? Q2. Print the number from 1 to 5 through loop

  // for loop
  // for (let num = 1; num <= 5; num++) {
  //   console.log(num);
  // }

  // while loop
  // let numOne = 1;

  // while (numOne <= 5) {
  //   console.log(numOne);
  //   numOne++;
  // }

  // Do-while loop
  //   let numTwo = 1;
  //   do {
  //     console.log(numTwo);
  //     numTwo++;
  //   } while (numTwo <= 5);

  //? Q3. Write a function to add two numbers and return the result

  // function sum(valOne, valTwo) {
  //   return valOne + valTwo;
  // }

  // let result = sum(5, 15);
  // console.log(result);

  //? Q4. Write a function to calculate area of rectangle

  // function areaOfRectangle(width, length) {
  //   return width * length;
  // }

  // let areaResult = areaOfRectangle(22, 30);
  // console.log(areaResult);

  //? Q5. Write a function that takes a string and returns the reversed version of it

  // version first : for loop
  // function reverseStrOne(str="") {
  //   let reverseStr = '';
  //   for(let idx = str.length - 1; idx >=0; idx--) {
  //     reverseStr += str[idx];
  //   }

  //   return reverseStr;
  // }

  // let resultStr = reverseStrOne('Aayush');
  // console.log(resultStr);

  // version second: array and string conversion methods

  // function reverseStrTwo(str="") {
  //   const strArr = str.split("");
  //   return strArr.reverse().join("")
  // }

  // resultStr = reverseStrTwo('Kratik');
  // console.log(resultStr);

  //? Q6. Write a function that checks if a given number is even or odd and return string output as 'Even' or 'Odd'

  // function checkEvenOdd(num) {
  //   if(typeof num !== 'number') console.log('Please, pass number as an args');

  //   if(num % 2 === 0) {
  //     console.log('Even');
  //   }else {
  //     console.log('Odd');
  //   }
  // }

  // checkEvenOdd('QQ');
  // checkEvenOdd(555);
  // checkEvenOdd(200);

  //? Q7. Create program which checks if the given year is a leap or not
  // function checkLeapYear(year) {
  //   const lastTwoDigit = year % 100;
  //   if (lastTwoDigit % 4 === 0) {
  //     console.log(`${year} is Leap year`);
  //   } else {
  //     console.log(`${year} is not a Leap year`);
  //   }
  // }

  // checkLeapYear(2000);
  // checkLeapYear(2024);
  // checkLeapYear(2030);
  // checkLeapYear(2018);
  // checkLeapYear(3012);
  // checkLeapYear(2036);

  //? Q8. Find the sum of all elements in an array

  // function totalSum(arr) {
  //   const sum = arr.reduce((accumulator, value) => accumulator + value, 0);
  //   console.log(sum);
  // }

  // totalSum([20, 45, 55, 66, 100, 220, 240, 300]);
  /**
   * Output: 1046
   */

  /**
   * Sum with loop
   */
  // function findArrSum(arr) {
  //   let sum = 0;

  //   for (let idx = 0; idx < arr.length; idx++) {
  //     sum += arr[idx];
  //   }

  //   console.log(sum);
  // }

  // findArrSum([10, 20, 30, 40, 60, 80]);

  //? Q9. Create an Object representing a car with properties like make, model and year. Add a method to the car object to start the engine.
  // function Car(make, model, year) {
  //   this.make = make;
  //   this.model = model;
  //   this.year = year;

  //   this.startEngine = () => `Engine Started Wroooom !!!!`;
  // }

  // Car.prototype.carName = function () {
  //   return this.make;
  // };
  // const carOne = new Car("toyota", "XLV", 2012);
  // console.log(carOne);
  // const engine = carOne.startEngine();
  // console.log(engine);
  // const carName = carOne.carName();
  // console.log(carName);

  //? Q 10. Change the text of a paragraph on a webpage using Javascript
  // function manipulateParagraph(text) {
  //   const para = document.getElementById("q-10");
  //   para.textContent = `${text}`;
  // }

  // manipulateParagraph("This paragraph is manipulate through Javascript");

  //? Q 11. Create a button dynamically and add into web-page
  // const button = document.createElement('button');
  // button.textContent = "Click Me"
  // document.querySelector('body').appendChild(button);

  //? Q 12. Add a click event listener to a button that displays an alert when clicked.
  // const button = document.getElementById('btn');
  // button.addEventListener('click', function() {
  //   alert('You click button')
  // })

  //? Q 13. Write a function that calculates the factorial of the number
  // function factorial(num) {
  //   let facResult = 1;
  //   if (num === 1 || num === 0) {
  //     return 1;
  //   }

  //   for (let i = 1; i <= num; i++) {
  //     facResult *= i;
  //   }

  //   return facResult;
  // }

  // const outputOne = factorial(3);
  // console.log(outputOne);
  // const outputTwo = factorial(1);
  // console.log(outputTwo);
  // const outputThree = factorial(5);
  // console.log(outputThree);

  //? Q 14. Create a function that generates a random number between a given range
  // function generateRandomNum(min, max) {
  //   const randomNum = Math.floor(Math.random() * (max- min + 1) + min);
  //   console.log(randomNum);
  // }

  // generateRandomNum(6, 12); 

  //? Q 15. Write a function that takes an array of numbers and return a new array with only the even numbers 
  // function generateEvenNumber(arr=[]) {
  //  const filteredEvenNum = arr.filter((num) => num % 2 === 0); 
  //  return filteredEvenNum; 
  // }

  // const evenNumbers = generateEvenNumber([2, 5, 8, 9, 10, 11, 14, 29, 28]); 
  // console.log(evenNumbers); 
});
