const fs = require('node:fs');

// console.log("A");

setTimeout(() => console.log("B"), 0);       
setImmediate(() => console.log("C"));  

// fs.read('sample.txt','utf-8',()=>{
//     console.log("IO Polling Finish")
// })

// Promise.resolve().then(() => console.log("D")); 
// process.nextTick(() => console.log("E"));      

// console.log("F");


// console.log("start");

// Promise.resolve().then(() => console.log("microtask 1"));
// Promise.resolve().then(() => console.log("microtask 2"));
// process.nextTick(() => console.log("E")); 

// setTimeout(() => console.log("macrotask"), 0);

// console.log("end");

// timeout_vs_immediate.js
// setTimeout(() => {
//   console.log('timeout');
// }, 0);

// setImmediate(() => {
//   console.log('immediate');
// });


