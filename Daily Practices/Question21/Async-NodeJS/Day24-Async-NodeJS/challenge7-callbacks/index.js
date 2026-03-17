// Challenge 7: Callbacks
// Read a file asynchronously using fs with a callback,
// then log a confirmation message — with a bonus setTimeout delay.

const fs = require("fs");
const path = require("path");

const FILE_PATH = path.join(__dirname, "data.txt");

console.log("→ Starting file read operation...");

// Demonstrate async behavior: this line runs BEFORE the file is read
console.log("→ [Sync] This line runs immediately — before file read completes.");

fs.readFile(FILE_PATH, "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err.message);
    return;
  }

  console.log("\n→ File contents:");
  console.log(data);

  // Bonus: intentional delay before confirmation using setTimeout
  console.log("→ [Bonus] Waiting 1 second before confirmation...");
  setTimeout(() => {
    console.log("→ Read operation completed");
  }, 1000);
});

// This runs synchronously WHILE the file read is happening in background
console.log("→ [Sync] File read dispatched asynchronously — event loop is free!\n");
