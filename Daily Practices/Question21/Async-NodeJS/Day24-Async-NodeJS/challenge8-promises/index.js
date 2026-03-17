// Challenge 8: Promises
// Chain multiple async operations using fs.promises:
// Read input.txt → Write to output.txt → Log confirmation
// Bonus: Error handled with .catch()

const fs = require("fs").promises;
const path = require("path");

const INPUT_PATH  = path.join(__dirname, "input.txt");
const OUTPUT_PATH = path.join(__dirname, "output.txt");

console.log("→ Starting file copy using Promises...\n");

fs.readFile(INPUT_PATH, "utf8")
  .then((content) => {
    console.log("→ File read successfully. Contents:");
    console.log(content);
    console.log("→ Writing content to output.txt...");

    // Return the next Promise to chain it
    return fs.writeFile(OUTPUT_PATH, content, "utf8");
  })
  .then(() => {
    console.log("→ File copied successfully!");
  })
  .catch((err) => {
    // Bonus: centralised error handling with .catch()
    console.error("→ [Error] Something went wrong:", err.message);
  });

console.log("→ [Sync] Promise chain initiated — event loop continues freely.\n");
