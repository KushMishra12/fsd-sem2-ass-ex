// Experiment 1 - Part 3: Visualize the Event Loop using setTimeout, setImmediate, and process.nextTick
const fs = require('fs');

console.log('1. [Sync] Script start');

setTimeout(() => {
  console.log('5. [Timers phase] setTimeout(..., 0)');
}, 0);

setImmediate(() => {
  console.log('6. [Check phase] setImmediate(...)');
});

Promise.resolve().then(() => {
  console.log('4. [Microtask - Promise] Promise.then(...)');
});

process.nextTick(() => {
  console.log('3. [Microtask - nextTick] process.nextTick(...)');
});

// Inside an I/O callback, setImmediate ALWAYS runs before setTimeout(..., 0)
fs.readFile(__filename, () => {
  console.log('--- Inside I/O Callback (fs.readFile) ---');

  setTimeout(() => {
    console.log('C. [I/O -> Timers] setTimeout(..., 0)');
  }, 0);

  setImmediate(() => {
    console.log('B. [I/O -> Check] setImmediate(...) runs before setTimeout');
  });

  process.nextTick(() => {
    console.log('A. [I/O -> nextTick] process.nextTick(...) runs first');
  });
});

console.log('2. [Sync] Script end');
