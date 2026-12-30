// Experiment 1 - Part 2: Simulate DOM-like event handling in Node.js using events
const EventEmitter = require('events');

class SimulatedElement extends EventEmitter {
  constructor(id, tagName = 'div') {
    super();
    this.id = id;
    this.tagName = tagName;
  }

  // DOM-like alias methods
  addEventListener(eventName, listener) {
    this.on(eventName, listener);
  }

  removeEventListener(eventName, listener) {
    this.off(eventName, listener);
  }

  dispatchEvent(eventName, detail = {}) {
    const event = {
      type: eventName,
      target: { id: this.id, tagName: this.tagName },
      detail,
      timestamp: new Date().toISOString(),
    };
    this.emit(eventName, event);
  }
}

console.log('--- DOM-like Event Handling Simulation ---');

const submitBtn = new SimulatedElement('submitBtn', 'button');
const emailInput = new SimulatedElement('emailInput', 'input');

const onHover = (e) => {
  console.log(`[hover] ${e.target.tagName}#${e.target.id} hovered`);
};

submitBtn.addEventListener('click', (e) => {
  console.log(
    `[click] ${e.target.tagName}#${e.target.id} clicked at (${e.detail.x}, ${e.detail.y})`
  );
});

submitBtn.addEventListener('hover', onHover);

emailInput.addEventListener('input', (e) => {
  console.log(`[input] ${e.target.tagName}#${e.target.id} value="${e.detail.value}"`);
});

// Dispatch simulated events
emailInput.dispatchEvent('input', { value: 'student@example.com' });
submitBtn.dispatchEvent('hover');
submitBtn.dispatchEvent('click', { x: 120, y: 45 });

// Remove hover listener and dispatch again
submitBtn.removeEventListener('hover', onHover);
console.log('Removed hover listener from #submitBtn.');
submitBtn.dispatchEvent('hover'); // Will not trigger onHover
