
// Challenge 1: Node.js Fundamentals

console.log("Node.js Version:", process.version);
console.log("Current File:", __filename);
console.log("Current Directory:", __dirname);

console.log("Starting welcome message every 3 seconds...");

const interval = setInterval(() => {
    console.log("Welcome to Node.js!");
}, 3000);

// Stop after 10 seconds (Bonus)
setTimeout(() => {
    clearInterval(interval);
    console.log("Stopped welcome messages after 10 seconds.");
}, 10000);
