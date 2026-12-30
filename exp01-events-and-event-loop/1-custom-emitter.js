// Experiment 1 - Part 1: Custom EventEmitter that triggers "greet" or "exit"
const EventEmitter = require('events');

class CustomEmitter extends EventEmitter {
  greet(name = 'User') {
    this.emit('greet', name);
  }

  exit(reason = 'Normal shutdown') {
    this.emit('exit', reason);
  }
}

const emitter = new CustomEmitter();

// Register listeners for "greet" and "exit"
emitter.on('greet', (name) => {
  console.log(`[greet] Hello, ${name}! Welcome to Node.js EventEmitter.`);
});

emitter.once('exit', (reason) => {
  console.log(`[exit] Exiting application. Reason: ${reason}`);
});

// Trigger events
console.log('--- Custom EventEmitter Demo ---');
emitter.greet('Kush');
emitter.greet('Student');
emitter.exit('All tasks completed');

// Because "exit" uses .once(), firing it again will not invoke the listener
emitter.exit('Duplicate exit call (ignored)');
