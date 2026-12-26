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

  /**
   * ? Q 37. Write a javascript code to implement quote change feature
   */
  // const simpleQuotes = [
  //   "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  //   "Start where you are. Use what you have. Do what you can. — Arthur Ashe",
  //   "Success is the sum of small efforts, repeated day-in and day-out. — Robert Collier",
  //   "The most effective way to do it is to do it. — Amelia Earhart",
  //   "It does not matter how slowly you go as long as you do not stop. — Confucius",
  //   "I have not failed. I've just found 10,000 ways that won't work. — Thomas A. Edison",
  //   "You don't have to be great to start, but you have to start to be great. — Zig Ziglar",
  //   "Believe you can and you're halfway there. — Theodore Roosevelt",
  //   "Life isn't about finding yourself. Life is about creating yourself. — George Bernard Shaw",
  //   "Never give up on a dream just because of the time it will take to accomplish it. The time will pass anyway. — Earl Nightingale",
  //   "The only way to do great work is to love what you do. — Steve Jobs",
  //   "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
  //   "Everything you've ever wanted is on the other side of fear. — George Addair",
  //   "Hardships often prepare ordinary people for an extraordinary destiny. — C.S. Lewis",
  //   "Do what you can, with what you have, where you are. — Theodore Roosevelt",
  //   "Action is the foundational key to all success. — Pablo Picasso",
  //   "Well done is better than well said. — Benjamin Franklin",
  //   "Whether you think you can or you think you can't, you're right. — Henry Ford",
  //   "The secret of getting ahead is getting started. — Mark Twain",
  //   "Quality is not an act, it is a habit. — Aristotle",
  //   "What you get by achieving your goals is not as important as what you become by achieving your goals. — Zig Ziglar",
  //   "Dream big and dare to fail. — Norman Vaughan",
  //   "You miss 100% of the shots you don't take. — Wayne Gretzky",
  //   "It always seems impossible until it's done. — Nelson Mandela",
  //   "Don't limit your challenges. Challenge your limits. — Jerry Dunn",
  //   "Discipline is the bridge between goals and accomplishment. — Jim Rohn",
  //   "If you're going through hell, keep going. — Winston Churchill",
  //   "Opportunities don't happen. You create them. — Chris Grosser",
  //   "Fall seven times, stand up eight. — Japanese Proverb",
  //   "Either you run the day or the day runs you. — Jim Rohn",
  //   "Your time is limited, don't waste it living someone else's life. — Steve Jobs",
  //   "If you want to lift yourself up, lift up someone else. — Booker T. Washington",
  //   "Strive not to be a success, but rather to be of value. — Albert Einstein",
  //   "I attribute my success to this: I never gave or took any excuse. — Florence Nightingale",
  //   "The best time to plant a tree was 20 years ago. The second best time is now. — Chinese Proverb",
  //   "An unexamined life is not worth living. — Socrates",
  //   "Eighty percent of success is showing up. — Woody Allen",
  //   "Winning isn't everything, but wanting to win is. — Vince Lombardi",
  //   "Every strike brings me closer to the next home run. — Babe Ruth",
  //   "Definiteness of purpose is the starting point of all achievement. — W. Clement Stone",
  //   "We become what we think about. — Earl Nightingale",
  //   "Life is 10% what happens to me and 90% of how I react to it. — Charles Swindoll",
  //   "The mind is everything. What you think you become. — Buddha",
  //   "The best revenge is massive success. — Frank Sinatra",
  //   "People often say that motivation doesn't last. Well, neither does bathing. That's why we recommend it daily. — Zig Ziglar",
  //   "Certain things catch your eye, but pursue only those that capture the heart. — Ancient Indian Proverb",
  //   "Believe and act as if it were impossible to fail. — Charles Kettering",
  //   "The difference between ordinary and extraordinary is that little extra. — Jimmy Johnson",
  //   "Change your thoughts and you change your world. — Norman Vincent Peale",
  //   "Nothing is impossible, the word itself says 'I'm possible'! — Audrey Hepburn",
  //   "The only limit to our realization of tomorrow will be our doubts of today. — Franklin D. Roosevelt",
  //   "Creativity is intelligence having fun. — Albert Einstein",
  //   "What lies behind us and what lies before us are tiny matters compared to what lies within us. — Ralph Waldo Emerson",
  //   "Do one thing every day that scares you. — Eleanor Roosevelt",
  //   "It is never too late to be what you might have been. — George Eliot",
  //   "Everything has beauty, but not everyone can see. — Confucius",
  //   "Happiness is not something readymade. It comes from your own actions. — Dalai Lama",
  //   "Whatever you are, be a good one. — Abraham Lincoln",
  //   "If you can dream it, you can do it. — Walt Disney",
  //   "Where there is a will, there is a way. — Pauline Kael",
  //   "A person who never made a mistake never tried anything new. — Albert Einstein",
  //   "You can never cross the ocean until you have the courage to lose sight of the shore. — Christopher Columbus",
  //   "Either write something worth reading or do something worth writing. — Benjamin Franklin",
  //   "Nothing will work unless you do. — Maya Angelou",
  //   "Go confidently in the direction of your dreams. Live the life you have imagined. — Henry David Thoreau",
  //   "Perfection is not attainable, but if we chase perfection we can catch excellence. — Vince Lombardi",
  //   "To handle yourself, use your head; to handle others, use your heart. — Eleanor Roosevelt",
  //   "Too many of us are not living our dreams because we are living our fears. — Les Brown",
  //   "Challenges are what make life interesting and overcoming them is what makes life meaningful. — Joshua J. Marine",
  //   "If you want to achieve greatness stop asking for permission. — Anonymous",
  //   "Things work out best for those who make the best of how things work out. — John Wooden",
  //   "To live a creative life, we must lose our fear of being wrong. — Joseph Chilton Pearce",
  //   "If you are not willing to risk the usual you will have to settle for the ordinary. — Jim Rohn",
  //   "Trust because you are willing to accept the risk, not because it's safe or certain. — Anonymous",
  //   "All our dreams can come true if we have the courage to pursue them. — Walt Disney",
  //   "Good things come to people who wait, but better things come to those who go out and get them. — Anonymous",
  //   "If you do what you always did, you will get what you always got. — Anonymous",
  //   "Successful entrepreneurs are givers and not takers of positive energy. — Anonymous",
  //   "Whenever you see a successful person you only see the public glories, never the private sacrifices to reach them. — Vaibhav Shah",
  //   "Try not to become a person of success, but rather try to become a person of value. — Albert Einstein",
  //   "Great minds discuss ideas; average minds discuss events; small minds discuss people. — Eleanor Roosevelt",
  //   "I have not failed. I've just found 10,000 ways that won't work. — Thomas Edison",
  //   "If you don't value your time, neither will others. Stop giving away your time and talents. — Kim Garst",
  //   "A successful man is one who can lay a firm foundation with the bricks others have thrown at him. — David Brinkley",
  //   "No one can make you feel inferior without your consent. — Eleanor Roosevelt",
  //   "The whole secret of a successful life is to find out what is one's destiny to do, and then do it. — Henry Ford",
  //   "If you're going through hell keep going. — Winston Churchill",
  //   "What seems to us as bitter trials are often blessings in disguise. — Oscar Wilde",
  //   "The distance between insanity and genius is measured only by success. — Bruce Feirstein",
  //   "When you stop chasing the wrong things, you give the right things a chance to catch you. — Lolly Daskal",
  //   "Don't be afraid to give up the good to go for the great. — John D. Rockefeller",
  //   "No masterpiece was ever created by a lazy artist. — Anonymous",
  //   "If you can't explain it simply, you don't understand it well enough. — Albert Einstein",
  //   "Blessed are those who can give without remembering and take without forgetting. — Elizabeth Bibesco",
  //   "Do one thing every day that scares you. — Anonymous",
  //   "What's the point of being alive if you don't at least try to do something remarkable. — John Green",
  //   "Life is not about finding yourself. Life is about creating yourself. — Lolly Daskal",
  //   "Nothing in the world is more common than unsuccessful people with talent. — Anonymous",
  //   "Knowledge is being aware of what you can do. Wisdom is knowing when not to do it. — Anonymous",
  //   "Your problem isn't the problem. Your reaction is the problem. — Anonymous"
  // ];

  // const quotesDisplay =  document.getElementById('quotes');
  // let timerId = null;
  // let quotesIndex = 0;
  // function displayDynamicQuotes() {
  //   if(quotesIndex < simpleQuotes.length) {
  //     quotesDisplay.textContent = simpleQuotes[quotesIndex];
  //      quotesIndex++;
  //   }else {
  //     clearInterval(timerId);
  //     here we can do two thing call again displayDynamicQuotes() or just show simple exit text
  //     quotesDisplay.textContent = 'Thanks for reading all the quotes'
  //     quotesIndex = 0;
  //     setInterval(displayDynamicQuotes, 1000)
  //   }
  // }

  // timerId = setInterval(displayDynamicQuotes, 2000)

  /**
   * ? Q 38. Write a regular expression to validate an email address
   */

  // const emailInput = document.getElementById('email-input');
  // const btn = document.getElementById('btn');
  // const emailRegularExpression = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  //   function validateEmail(email) {
  //     return emailRegularExpression.test(email);
  //   }

  //   btn.addEventListener('click', () => {
  //     const isValidEmail = validateEmail(emailInput.value);
  //     if(!isValidEmail) {
  //       alert('Invalid Email')
  //     }
  //     alert('Email Saved successfully')
  //   })

  /**
   * ? Q 39. Create a Javascript function that generates a 2D array with the specified numbers of row and columns. Each element in the array should contain the sum of it's row index and column index. Once you have created the array, write two more function to display the array in its original form and in reverse
   */

  // function createTwoDArray(row, col) {
  //   const twoDArr = [];

  //   for (let rowIdx = 0; rowIdx < row; rowIdx++) {
  //     const currentRow = [];
  //     for (let colIdx = 0; colIdx < col; colIdx++) {
  //       currentRow.push(rowIdx + colIdx);
  //     }
  //     twoDArr.push(currentRow);
  //   }
  //   return twoDArr;
  // }

  // function displayTwoDArray(arr) {
  //   console.log(arr);
  // }

  // function reverseArray(arr = []) {
  //   return arr.toReversed();
  //    It returns new array
  // }

  // const twoDArr = createTwoDArray(6, 3);
  // displayTwoDArray(twoDArr);
  // const reverseTwoDArr = reverseArray(twoDArr);
  // console.log(reverseTwoDArr);

  /**
   * ? Q 40. Destructure an objects to get its properties
   *
   */
  // const user = {
  //   name: "Aayush Vyas",
  //   age: 27,
  //   citizen: "Indian",
  //   city: "Indore",
  //   state: "Madhya Pradesh",
  //   country: "India",
  // };
  // console.log(user)
  // destructuring the object into distinct variable value
  // const { name, age, citizen, city, state, country } = user;
  // console.log(name, age, citizen, city, state, country);

  /**
   * ? Q 41. Create a class representing a book with properties like title, author, and year. Add a method to the book class to get the book's age (current year - year of publication)
   */

  // class Book {
  //   constructor(title, author, year) {
  //     this.title = title;
  //     this.author = author;
  //     this.year = year;
  //   }

  //   getBookAge() {
  //     return (new Date().getFullYear() - this.year);
  //   }
  // }

  // const book = new Book("You Don't Know JS", 'Kyle Simpson', 2015);
  // console.log(book);
  // const publicationAge = book.getBookAge();
  // console.log(publicationAge);

  /**
   * ? Q 42. Create a subclass `Magazine` that extends the `Book` class with an additional property `issue`. Add a method to the `Magazine` class to get the magazine's issue number.
   */

  // class Book {
  //   constructor(title, author, year) {
  //     this.title = title;
  //     this.author = author;
  //     this.year = year;
  //   }

  //   getBookAge() {
  //     return new Date().getFullYear() - this.year;
  //   }
  // }

  // class Magazine extends Book {
  //   constructor(title, author, year, issue) {
  //     super(title, author, year);
  //     this.issue = issue;
  //   }

  //   getIssue() {
  //     return this.issue;
  //   }
  // }

  // const magazine = new Magazine("Spider-man", "Marvel", 1990, "vol-1");
  // console.log(magazine);

  // console.log(magazine.getBookAge());
  // console.log(magazine.getIssue());

  /**
   * ? Q 43.  Create an Object `person` with properties like name and age. Then create a new object `student` that inherits from `person` and has additional property `studentId`. Add a method to the `person` object and demonstrate that `student` also has access to it.
   */
  //  const person = {
  //   name:'Aayush Vyas',
  //   age:27,
  //   getIntroduce:function() {
  //     return `Hello my name is ${this.name} and ${this.age} year old.`
  //   }
  //  }

  // Here we do prototypal inheritance  with dunder proto

  //  const student = {
  //   studentId:2
  //  }

  //  student.__proto__ = person;  here we are using dunder proto

  // We can use Object.create() method also for prototypal inheritance
  // const student  = Object.create(person);
  // student.studentId = 12344;
  //  console.log(student.getIntroduce());
  //  console.log(student);

  /**
   * ? Q 44. Create a function that determines whether a number is oddish or evenish. A number is Oddish if the sum of all of its digits is odd, and a number is Oddish, return Oddish. Otherwise, return Evenish.
   */

  //   function checkSumEvenOrOdd(...numbers) {
  //     const sum = numbers.reduce((curVal, nextVal) => curVal + nextVal);
  //     if(sum % 2 == 0) {
  //       return `Evenish: ${sum}`;
  //     }else {
  //       return `Oddish: ${sum}`;
  //     }
  //   }

  //  console.log(checkSumEvenOrOdd(1, 4, 8, 9 ,19, 20));
  //  console.log(checkSumEvenOrOdd(1, 2, 1));

  /**
   * ? Q 45. Given a string, reverse all the words which have odd length. then length words are not changed.
   */

  // function reverseOddLengthStr(str) {
  //   const wordStr = str.split(" ");

  //   const result = wordStr.map((word) => {
  //     if (word.length % 2 !== 0) {
  //       return word.split("").reverse().join("");
  //     }

  //     return word;
  //   });

  //   return result.join(" ");
  // }

  // console.log(reverseOddLengthStr("One two four"));
  // console.log(reverseOddLengthStr("Aayush"));

  /**
   * ? Q 46. Create a function that takes an array of objects (groceries) which calculates the total price and return it as a number.
   */

  // function calculatePrice(arr) {
  //   if (!arr) return;

  //   return arr.reduce((total, item) => total + item.price * item.quantity, 0);
  // }

  // console.log(
  //   calculatePrice([
  //     { title: "Bluetooth earbuds", price: 2000, quantity: 2 },
  //     { title: "milk", price: 60, quantity: 2 },
  //   ]),
  // );

  /**
   * ? Q 47. Create a  function that takes an array of numbers and return "Boom!" if the digit 7 appears in the array. Otherwise, return "there is no 7 in the array".
   */
  // function sevenBoom(arr) {
  //   for (const ele of arr) {
  //     if (ele === 7 || ele % 10 === 7) {
  //       return "Boom!";
  //     }
  //   }
  //   return "There is no 7";
  // }

  // console.log(sevenBoom([10, 80, 28, 30, 97]));
  // console.log(sevenBoom([120, 155, 197, 200]));
  // console.log(sevenBoom([2, 30, 34, 55, 78]));

  /**
   * ? Q 48. Create a function that takes a string as an argument. The function must return a string containing 1s and 0s based on the string argument words. If any word in the argument is not equal to "zero" or "one" (case sensitive), you should ignore it The return string should be a multiple of 8, if the string is not a multiple of 8 you should remove the number is excess.
   */

  // function strToBit(str) {
  //   if (str === "zero") return 0;
  //   if (str === "one") return 1;
  //   return "";
  // }

  // function stringToBinary(str) {
  //   const wordBits = str.toLowerCase().trim().split(" ");
  //   const bytes = wordBits.length % 8 === 0;
  //   const binary = [];

  //   if (!bytes) {
  //     alert("Binary Equivalent should be in Byte Format");
  //   }

  //   for (let bits of wordBits) {
  //     const convertedBits = strToBit(bits);
  //     if (convertedBits === "") {
  //       return "Invalid Bits";
  //     }
  //     binary.push(convertedBits);
  //   }

  //   return binary.join("");
  // }

  // console.log(
  //   stringToBinary(
  //     "Zero Zero Zero Zero Zero Zero Zero Zero Zero Zero Zero Zero Zero One One One",
  //   ),
  // );

  /**
   * ? Q 49 Create a function that takes in a sentence and return a running list o consonants per word.
   *
   */

  // function countVowels(str, count = 0, arr = []) {
  //   const strArr = str.toLowerCase().trim().split("");

  //   for (const char of strArr) {
  //     if (
  //       char === "a" ||
  //       char === "e" ||
  //       char === "i" ||
  //       char === "o" ||
  //       char === "u"
  //     ) {
  //       count++;
  //     }
  //   }

  //   arr.push(count);
  // }

  // function countConsonants(str, count = 0, arr = []) {
  //   const strArr = str.toLowerCase().trim().split("");
  //   for (const char of strArr) {
  //     if (
  //       char === "a" ||
  //       char === "e" ||
  //       char === "i" ||
  //       char === "o" ||
  //       char === "u"
  //     ) {
  //       count += 0;
  //     } else {
  //       count++;
  //     }
  //   }
  //   arr.push(count);
  // }

  // function findVowelsAndConsonants(str) {
  //   const wordsArr = str.trim().toLowerCase().split(" ");
  //   let vowels = [];
  //   let consonants = [];

  //   for (let word of wordsArr) {
  //     countVowels(word, 0, vowels);
  //     countConsonants(word, 0, consonants);
  //   }

  //   return {
  //     consonants: consonants.reduce((total, value) => total + value, 0),
  //     vowels: vowels.reduce((total, value) => total + value, 0),
  //   };
  // }

  // console.log(findVowelsAndConsonants("Aayush"));

  /**
   * ? Q 50. Create function that takes the month and year (as integers) and returns the numbers of day in that month.
   */

  // function days(month, year) {
  //   if (month === 2) {
  //     const isLeapYear = (year  % 4 === 0) ||   year % 400 === 0  ;
  //     if (isLeapYear) {
  //       return 29;
  //     }

  //     return 28;
  //   }

  //   if (month === 8 || month === 12) {
  //     return 31;
  //   }

  //   if (month % 2 === 0 || month === 11) {
  //     return 30;
  //   }

  //   return 31;
  // }

  // console.log(days(1, 2008));
  // console.log(days(2, 2000));
  // console.log(days(3, 2008));
  // console.log(days(4, 2008));
  // console.log(days(5, 2008));
  // console.log(days(11, 2008));
  // console.log(days(12, 2008));
});
