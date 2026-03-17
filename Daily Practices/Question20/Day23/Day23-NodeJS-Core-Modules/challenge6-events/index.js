// Challenge 6: Events Module
// Simulating event-driven behavior like a notification system

const EventEmitter = require("events");

// Create an instance of EventEmitter
const notificationSystem = new EventEmitter();

// ─── Register Event Listeners ───────────────────────────────────────────────

// Listener: userLoggedIn
notificationSystem.on("userLoggedIn", (username) => {
  console.log(`User ${username} logged in.`);
});

// Listener: userLoggedOut
notificationSystem.on("userLoggedOut", (username) => {
  console.log(`User ${username} logged out.`);
});

// Bonus: Listener for sessionExpired event
notificationSystem.on("sessionExpired", (username) => {
  console.log(`Session expired for user ${username}. Please log in again.`);
});

// ─── Emit Events ────────────────────────────────────────────────────────────

const username = "John";

// Emit login event
notificationSystem.emit("userLoggedIn", username);

// Emit logout event
notificationSystem.emit("userLoggedOut", username);

// Bonus: Emit sessionExpired event after 5 seconds
console.log(`\n[Bonus] Session expiry timer started for ${username}...`);
setTimeout(() => {
  notificationSystem.emit("sessionExpired", username);
}, 5000);
