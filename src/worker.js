import { factorial } from "./utils";

// src/worker.js
self.onmessage = (event) => {
  // Perform heavy computations or long-running tasks here
  self.postMessage({
    number: event.data,
    result: factorial(event.data).slice(0, 200),
  }); // Send the result back to the main thread
};
