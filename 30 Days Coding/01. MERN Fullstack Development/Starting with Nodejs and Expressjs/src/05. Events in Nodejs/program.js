/**
 * * Events in Nodejs
 *  Nodejs is also event-driven js runtime environment which basically operates system based  i/o operation on the basis of events occur.
 *
 * Let understand events with the help of example:
 */

const EventEmitter = require("events");
// This inbuilt events module provide Class EventEmitter

const emitter = new EventEmitter();
// this EventEmitter class have methods but mainly understand two  emitter.on() & emitter.emit() method

emitter.on("checkPage", (data) => {
  console.log("Checking page....", data);
});

// This method start listening the event

emitter.emit("checkPage", { message: "Hello To Everyone" });
// This emitter.emit('event-name') will emit our event.

// We can pass multiple events also 
emitter.on("checkPage", (data, status) => {
  console.log("Checking page....", data, status);
});

emitter.emit('checkPage', {pages:200}, 200); 