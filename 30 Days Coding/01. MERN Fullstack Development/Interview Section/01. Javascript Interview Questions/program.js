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

  //? Q 16. Create Image gallery using dynamically generated elements
  // const imagesURL = [
  //   "https://images.unsplash.com/photo-1796577138913-d0f57103ff07?q=80&w=731&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //   "https://images.unsplash.com/photo-1796406966948-2dad4a73dd64?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //   "https://images.unsplash.com/photo-1791395275711-4b0806fd87a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  //   "https://plus.unsplash.com/premium_photo-1796423943061-c260b93f8d28?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //   "https://images.unsplash.com/photo-1790274742874-f75c8ac9c875?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  //   "https://images.unsplash.com/photo-1796577138913-d0f57103ff07?q=80&w=731&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //   "https://images.unsplash.com/photo-1796406966948-2dad4a73dd64?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //   "https://images.unsplash.com/photo-1791395275711-4b0806fd87a4?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  //   "https://plus.unsplash.com/premium_photo-1796423943061-c260b93f8d28?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //   "https://images.unsplash.com/photo-1790274742874-f75c8ac9c875?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  // ];
  // const wrapper = document.createElement("div");
  // const heading = document.createElement("h1");
  // heading.textContent = "Image Gallery";
  // heading.style.textAlign = "center";
  // wrapper.appendChild(heading);
  // wrapper.setAttribute("id", "wrapper");
  // document.querySelector("body").appendChild(wrapper);
  // function createImageGallery(src) {
  //   if (!src) return;
  //   const img = document.createElement("img");
  //   img.src = src;
  //   img.alt = "images";
  //   img.height = 300;
  //   img.width = 300;

  //   return img;
  // }

  // imagesURL.forEach((src) => {
  //   const image = createImageGallery(src);
  //   wrapper.appendChild(image);
  // });

  //? Q 17. Given a string, reverse all the words which have odd length. The even length words are not changed
  // function reverseOddLengthStr(str = "") {
  //   if (typeof str !== "string" || !str.trim()) {
  //     alert("Enter valid string");
  //   } else {
  //     if (str.length % 2 !== 0) {
  //       const reversedStr = str.split("").reverse().join("");
  //       return reversedStr;
  //     } else {
  //       return str;
  //     }
  //   }
  // }

  // console.log(reverseOddLengthStr("Aayush Vyas"));

  //? Q 18. Use map() method to double all the elements of an array
  // function twiceEleOfArr(arr = []) {
  //   if (!arr) return;
  //   return arr.map((ele) => ele * 2);
  // }

  // const result = twiceEleOfArr([1, 3, 4, 5, 20]);
  // console.log(result)

  //? Q 19. Find the Largest element in an array using reduce() method
  // function findLargestELement(arr) {
  //   if (!arr) return;
  // Approach one
  // return arr.reduce((currentEle, ele) => {
  //   if (currentEle > ele) return currentEle;
  //   return ele;
  // });

  // Approach two
  // return arr.reduce((currentEle, ele) => Math.max(currentEle, ele));
  // }

  // console.log(findLargestELement([2, 10, 44, 25]));
  // console.log(findLargestELement([15, 8, 32, 4, 50, 21]));

  //? Q 20. Remove all occurrence of a specific element from an array
  // function removeELeOccurrence(arr, target) {
  //   return arr.filter((ele) => ele !== target);
  // }

  // console.log(removeELeOccurrence([10, 10, 20 ,10, 30], 10));
  // console.log(removeELeOccurrence([10, 20 , 40, 50, 50, 30, 50, 60], 50))

  //? Q 21. Create a function that displays the current data and time in a specific format

  // function displayDateFormat(ele) {
  //   const currentDate = new Date();
  //   ele.textContent = `${currentDate.toDateString()}`;
  // }

  // function displayTimeFormat(ele) {
  //   const currentTime = new Date().toLocaleTimeString("en-US", {
  //   hour: "2-digit",
  //   minute: "2-digit",
  //   second: "2-digit",
  //   hour12: true,
  // });;
  //   ele.textContent = `${currentTime}`;
  // }

  // const wrapper = document.createElement("div");
  // wrapper.style.border = '2px solid #fff';
  // wrapper.style.width = '500px';
  // wrapper.style.fontSize = '1rem';
  // wrapper.style.padding = '16px';
  // wrapper.style.margin = 'auto';
  // wrapper.innerHTML = `Today Date: <span data-type="date"> </span> Current Time: <span data-type="time"> </span>`;
  // document.querySelector("body").appendChild(wrapper);
  // const spans = document.querySelectorAll("span");
  // spans.forEach((span) => {
  //   if (span.dataset.type === "date") {
  //     displayDateFormat(span);
  //   }

  //   if (span.dataset.type === "time") {
  //     displayTimeFormat(span)
  //   }
  // });

  //? Q 22. Write a recursive function to calculate the factorial of a given number
  // function recursiveFactorial(n) {
  //    if (!Number.isSafeInteger(n) || n < 0) {
  //   throw new Error("Provide a non-negative safe integer");
  // }

  //   if (n === 0 || n === 1) return 1;

  //   return n * recursiveFactorial(n - 1);
  // }

  // console.log(recursiveFactorial(5));
  // console.log(recursiveFactorial(3));

  //? Q 23. Write a recursive function to calculate the nth fibonacci number.

  //! Fibonacci sequence (often called fibonacci series) is a number pattern where each number is the sum of the two numbers right before it. How it works: Fn = Fn-1 + Fn-2

  // function recursiveFibonacci(n) {
  //   if (n <= 1) {
  //     return 1;
  //   }

  //   let fibonacci = recursiveFibonacci(n - 1) + recursiveFibonacci(n - 2);

  //   return fibonacci;
  // }
  // console.log(recursiveFibonacci(5));

  //? Q 24. Write a function to find fibonacci series upto nth number both in recursive and non-recursive way.
  // function nthFibonacci(n) {
  //   if (n < 0) return;
  //   let first = 0;
  //   let second = 1;
  //   for (let i = 0; i <= n; i++) {
  //     console.log(first);
  //     let next = first + second;
  //     first = second;
  //     second = next;
  //   }
  // }

  // nthFibonacci(10);

  // function recursiveNthFibonacci(n, first, second) {
  //   if(n <= 0) return;
  //   console.log(first)
  //   recursiveNthFibonacci(n - 1, second, first + second);
  // }
  // recursiveNthFibonacci(10, 1, 2)

  //? Q 25. Create a counter functions using closures that increments and return the count on each call

  // function count(num) {
  //   return () => console.log(++num);
  // }

  // const counter = count(0);
  // for(let i = 1;  i <=100; i++) {
  //   counter();
  // }

  //? Q 26. Implement a private variable using closures.
  // function counter(num) {
  //   return {
  //     increment: () => ++num,
  //     decrement: () => --num,
  //     fetchValue:() => console.log(num)
  //   };
  // }

  // const {increment, decrement, fetchValue} = counter(0);

  // for(let i = 0; i < 50; i++) {
  //    increment();
  // }
  // fetchValue();

  // for(let i = 0; i < 25; i++) {
  //   decrement();
  // }

  // fetchValue();

  //? Q 27. Create a prototype of a product object with properties like name, price, and quantity. Add method to the product prototype to calculate the total value.

  //   function Product(name, price,  quantity) {
  //     this.name = name;
  //     this.price = price;
  //     this.quantity = quantity;
  //   }

  //   Product.prototype.totalValue = function() {
  //     return `${(this.price * this. quantity).toLocaleString()} Rs`;
  //   }

  //   product one
  //   const productOne = new Product('PS-5', 50000, 2);
  //   console.log(productOne);
  //   const productOneBill = productOne.totalValue();
  //   console.log(productOneBill);

  //   product two
  //  const productTwo = new Product('LED', 150000, 3);
  //  console.log(productTwo);

  //  const productTwoBill = productTwo.totalValue();
  //  console.log(productTwoBill);

  //? Q 28. Implement a try-catch block to handle an error that occurs during API data fetching.

  // async function fetchData() {
  //   try {
  //     const response = await fetch(
  //       "https://jsonplaceholder.typicode.com/posts",
  //     );
  //     if (!response.ok) {
  //       throw new Error("Error, while fetching data");
  //     }

  //     const data = await response.json();

  //     return { success: true, message: "Data fetched successfully", data };
  // ! async-await function always return Promise Object
  //   } catch (error) {
  //     const message = `Error, while fetching data: ${error.message}`;
  //     console.error(message);
  //     return { success: false, message };
  //   }
  // }
  // fetchData()
  //   .then((data) => console.log(data))
  //   .catch((err) => console.error(err));

  //? Q 29. Implement a function that makes multiple API calls and process the data using callbacks.
  // async function fetchData(url, callback) {
  //   return await fetch(url)
  //     .then((response) => response.json())
  //     .then((data) => callback(data))
  //     .catch((err) => console.log(err));
  // }

  // function displayData(data) {
  //   console.log(data);
  // }

  // async function main() {
  //   try {
  //     await Promise.all([
  //       fetchData("https://jsonplaceholder.typicode.com/posts/1", displayData),
  //       fetchData("https://jsonplaceholder.typicode.com/posts", displayData),
  //     ]);
  //   } catch (error) {
  //     console.error(`Error while Fetching multiple data: ${error.message}`);
  //   }
  // }

  // main();

  //? Q 30. Implement a function that makes multiple API calls and process the data using promises

  // function fetchData(url) {
  //   return new Promise(async (resolve, reject) => {
  //     if (typeof url === "string" && url.trim()) {
  //       try {
  //         const response = await fetch(url);
  //         if (!response.ok) {
  //           throw new Error(`HTTP: error ${response.status}`);
  //         }
  //         const data = await response.json();
  //         resolve(data);
  //       } catch (error) {
  //         reject(error);
  //       }
  //     } else {
  //       rej("Error Invalid Url");
  //     }
  //   });
  // }

  // fetchData('https://jsonplaceholder.typicode.com/posts/1')
  //   .then((data) => console.log(data))
  //   .catch((error) => console.log(error));

  //? Q 31. Using promises to load multiple image asynchronously and display them in a web-page.
  //   const images =[
  //           "https://images.unsplash.com/photo-1796892335524-476440732705?q=80&w=1239&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //           "https://plus.unsplash.com/premium_photo-1796764989036-0ffb0c810fec?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //           "https://plus.unsplash.com/premium_photo-1792095219147-57cacdfca724?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //           "https://images.unsplash.com/photo-1791394893007-89de13690930?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  //           "https://images.unsplash.com/photo-1791395276218-ca17cdadaa04?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  //           "https://images.unsplash.com/photo-1796747345854-58a08ecd84db?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  //           "https://images.unsplash.com/photo-1791395183978-cf6bd6d9dda9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D",
  //           "https://images.unsplash.com/photo-1790274742874-f75c8ac9c875?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDE%3D"
  //         ] ;

  //   const fetchImages = () => {
  //     return new Promise(async (resolve, reject) => {
  //       if (true) {
  //         resolve(images);
  //       } else {
  //         reject("Error Invalid URL");
  //       }
  //     });
  //   };

  //   function renderHeading() {
  //     const heading = document.createElement("h1");
  //     heading.style.textAlign = "center";
  //     heading.textContent = "Image Gallery";
  //      document.querySelector("body").appendChild(heading);
  //   }

  //   function renderImage(img) {
  //     const imageEle = document.createElement("img");
  //     imageEle.style.width = "300px";
  //     imageEle.style.padding = "1rem";
  //     imageEle.style.height = "300px";
  //     document.querySelector("body").appendChild(imageEle);
  //     imageEle.src = img;
  //     imageEle.alt = `Images`;
  //   }

  //  renderHeading();

  //   fetchImages()
  //     .then((data) => {
  //       images.forEach((image) => {
  //         renderImage(image);
  //       });
  //     })
  //     .catch((error) => console.error(error));

  //? Q 32. Using async-await to load multiple image asynchronously and display them in a web-page.

  // function renderImage(img, alt) {
  //   const imageEle = document.createElement("img");
  //   imageEle.style.width = "300px";
  //   imageEle.style.padding = "1rem";
  //   imageEle.style.height = "300px";
  //   document.querySelector("body").appendChild(imageEle);
  //   imageEle.src = img;
  //   imageEle.alt = alt;
  // }

  // function renderHeading() {
  //   const heading = document.createElement("h1");
  //   heading.style.textAlign = "center";
  //   heading.textContent = "Image Gallery";
  //   document.querySelector("body").appendChild(heading);
  // }

  // const fetchImages = async (img) => {
  //   if (typeof img !== "string" || !img.trim()) return;
  //   try {
  //     const response = await fetch(img);
  //     if (!response.ok) {
  //       throw new Error(`HTTP: error ${response.status}`);
  //     }
  //     const data = await response.json();
  //     data.forEach((image) => {
  //       const {download_url, author} = image;
  //       renderImage(download_url, author);
  //       ;
  //     });
  //   } catch (error) {
  //     console.error(`Error, while fetching images`);
  //   }
  // };

  // renderHeading();
  // fetchImages("https://picsum.photos/v2/list");

  //? Q 33. Implement async-await function to fetch data from an API and handle errors using try/catch
  // const fetchImages = async () => {
  //   try {
  //     const response = await fetch("https://picsum.photos/v2/list");
  //     if (!response.ok) {
  //       throw new Error(`HTTP: error ${response.status}`);
  //     }
  //     const data = await response.json();
  //     return data;
  //   } catch (error) {
  //     console.error(`Error: while fetching images: ${error.images}`);
  //   }
  // };

  // fetchImages()
  //   .then((data) => console.log(data))
  //   .catch((error) => console.error(error));

  //? Q 34. Implement a form validation function that checks if all required fields are filled out.

  // function checkValidity() {
  //   if (!form.checkValidity()) {
  //     const invalidField = form.querySelector(":invalid");

  //   alert(`${invalidField.name} field is required`);

  //   return;
  //   }
  //   alert("Form submitted");
  // }

  // const form = document.getElementById("form");
  // form.addEventListener("submit", (e) => {
  //   e.preventDefault();
  //   checkValidity();
  // });

  //? Q 35. Create multiple nested elements and observe the event bubbling and capturing behavior.
  // const grandParent = document.getElementById("grand-parent");
  // const parent = document.getElementById("parent");
  // const child = document.getElementById("child");
  // const grandChild = document.getElementById("grand-child");

  // function giveBackgroundColor() {
  //   grandChild.style.backgroundColor = "orange";
  //   child.style.backgroundColor = " #87CEEB";
  //   parent.style.backgroundColor = "#E75480";
  //   grandParent.style.backgroundColor = "#FFD700";
  // }

  // giveBackgroundColor();

  /**
   * Event Bubbling is the event in which it's bubble from current element upto it's last ancestor element for understanding we can assume child -> grand parent
   *  Event Capturing which perform operation just opposite to event bubbling which traverse from top to bottom targeted element. we have to active with the help of passing true or {capture:true}
   */
  // grandParent.addEventListener(
  //   "click",
  //   () => {
  //     console.log("Event Bubbling of Grand Parent");
  //   },
  //   true,
  // );

  // parent.addEventListener(
  //   "click",
  //   () => {
  //     console.log("Event Bubbling of Parent which Bubble up to Grand Parent");
  //   },
  //   { capture: true },
  // );

  // child.addEventListener(
  //   "click",
  //   () => {
  //     console.log(
  //       "Event Bubbling of Child Which Bubble up to Grand Parent from Child, Parent in Between",
  //     );
  //   },
  //   true,
  // );

  // grandChild.addEventListener(
  //   "click",
  //   () => {
  //     console.log(
  //       "Event Bubbling of Grand Child Which Bubble up to Grand Parent from Grand Parent, Child, Parent in Between",
  //     );
  //   },
  //   { capture: true },
  // );

  //? Q 35. Implement a click event on a parent element that triggers different actions based on the which child element was clicked
  // const grandParent = document.getElementById("grand-parent");
  // const parent = document.getElementById("parent");
  // const child = document.getElementById("child");
  // const grandChild = document.getElementById("grand-child");
  // const result = document.getElementById("result");

  // function giveBackgroundColor() {
  //   grandChild.style.backgroundColor = "#FF7518";
  //   child.style.backgroundColor = " #87CEEB";
  //   parent.style.backgroundColor = "#E75480";
  //   grandParent.style.backgroundColor = "#FFD700";
  // }

  // giveBackgroundColor();

  // grandParent.addEventListener("click", (e) => {
  //   e.stopPropagation();
  //   result.innerHTML = "";
  //   result.textContent = "Grand Parent Clicked";
  //   grandParent.style.backgroundColor = "#FFDB58";
  // });

  // parent.addEventListener("click", (e) => {
  //   e.stopPropagation();
  //   result.innerHTML = "";
  //   result.textContent = "Parent Clicked Which Bubble ups to Grand Parent";
  //   parent.style.backgroundColor = "#F8C8DC";
  // });

  // child.addEventListener("click", (e) => {
  //   e.stopPropagation();
  //   result.innerHTML = "";
  //   result.textContent =
  //     "Child Clicked Which Bubble ups to Grand Parent through Parent";
  //   parent.style.backgroundColor = "#aae1ef85";
  // });

  // grandChild.addEventListener("click", (e) => {
  //   e.stopPropagation();
  //   result.innerHTML = "";
  //   result.textContent =
  //     "Grand Child which Bubble ups to Grand Parent through Parent, Child";
  //   grandChild.style.BackgroundColor = "#9c5d15";
  // });

  /**
   * ? Q 36. Your tasked is creating a countdown timer using javascript and the `setInterval` function. The countdown timer should start at 1 minute (60 seconds) and update every second until it reaches 00:00. when the countdown reaches zero, an alert should pop up to notify that the countdown is completed.
   */
  // const startBtn = document.getElementById("start-timer");
  // const timer = document.getElementById("timer");

  // let countdownSecond = 120;

  // function updateTimerDisplay() {
  //   const minute = Math.floor(countdownSecond / 60);
  //   const seconds = countdownSecond % 60; 
  //   const formattedTimer = `${minute.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  //   timer.textContent = formattedTimer;
  // }

 
  // startBtn.addEventListener("click", () => {
  //    function countDown() {
  //   if (countdownSecond > 0) {
  //     countdownSecond--;
  //     updateTimerDisplay();
  //   } else {
  //     clearInterval(timerId);
  //   }
  // }
  //   const timerId = setInterval(countDown, 1000);
  // });

  
});
