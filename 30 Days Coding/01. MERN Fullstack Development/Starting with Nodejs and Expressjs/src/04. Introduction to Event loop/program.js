/**
 * * Events loop, events and streams in nodejs javascript
 *
 * ? How javascript code executed
 * Let understand with example how javascript code execute in js engine.
 *
 * ? How Javascript execute the Synchronous task code
 * Let understand with example how js execute synchronous task.
 *                                                                                     JS Callstack
 *                                                                                    __________________
 *                                                                                    |  func2()       |  This Code will
 *       JS Code                                                                      |________________|  execute and out
 *    _________________________                                                       |  func1()      |  from the call stack
 *   | console.log('start');  |                          `First In and First Out`     |_______________| in FIFO Manner
 *   |  addTwo(1, 2);        |    This Js code first store in FIFO Stack              | addTwo(1,2)  |  `First In and First Out`
 *   |  func1();             |    ----------->                                        |______________|
 *   | func2();              |                                                        |clg('start') |
 *   |_______________________|                                                        |_____________|
 *
 *  Our javascript is single-threaded which means it execute our code in sequential manner only !!!
 *  If any chunk of code takes time to execute than main js engine loop is block upto that code executed
 *
 * ? How Javascript execute the Asynchronous task code
 * Let understand with example how js execute both sync and async task.
 *
 *  JS Code                                                            JS Callstack
 *  _____________________                                            __________
 *  |  async func1();   |                                           | func4() |
 *  |   func2();        |      This js code store in Callstack      |_________|
 *  | async func3();    | ------------------>                       | func3() | -------------- This two callback func3() & func2()
 *  |  func4();         |                                           |_________|              |  are async which store in libUV or
 *  |___________________|                                           | func2() |              |------------ event-loop
 *  In this code we have two async task                             |_________|              |           |
 *                                   async task load in call stack | func1() | -------------            |
 *                                |------------------------->      |_________|                          |
 *       Event Loop / Lib Uv      |                                                                     |
 *    ____________________________|_____ <--------------------------------------------------------------|
 *   |                                |
 *   | Those sync callback store in   |
 *   | libuv and operation complete   |
 *   | here and waits upto  callstack |
 *   | empty than this will async     |
 *   | operation execute  because of  |
 *   | single thread first sync task  |
 *   | than async task execute        |
 *   |________________________________|
 *
 *
 *
 *  Let understand with example Libuv/event Loop work
 */

const fs = require('node:fs'); 

function progressZero() {
  process.nextTick(() => console.log("Progress Zero"));
  /**
   * ? process.nextTick() method  
   *  process.nextTick() is a Nodejs method that schedules a callback to run asynchronously right after the current call stack finishes - Before the event loop moves to its next phase for handlers timers I/O
   */
}

function progressOne() {
  console.log("Progress One");
}

function progressTwo() {
  setTimeout(() => console.log("Progress Two"), 3000);
}

function progressThree() {
  console.log("Progress Three");
}

function progressFour() {
  setTimeout(() => console.log("Progress Four"), 1000);
}

function progressFive() {
  setTimeout(() => console.log("Progress Five"), 2000);
}

function progressSix() {
  console.log("Progress Six");
  setImmediate(() => console.log('Immediately Progress'), 0); 
}

progressZero();
progressOne();
progressTwo();
progressThree();
progressFour();
progressFive();
progressSix();

/**
 * ? Output:
 * Progress One 
 * Progress Three
 * Progress Six
 * Progress Zero
 * Progress Four
 * Progress Five
 * Progress Two
 */

/**
 * Using fs module 
 */

// Let read this file 
fs.readFile(__filename, 'utf-8', (err, data) => {
    if(err) {
        console.log(err); 
    }
    console.log(data); 
})

// again use async method process.nextTick which run after the current callstack finishes  
process.nextTick(() => "Again Process by Next Tick")