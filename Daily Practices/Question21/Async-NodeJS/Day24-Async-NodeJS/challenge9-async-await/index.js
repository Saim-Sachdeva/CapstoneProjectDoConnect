// Challenge 9: Async / Await
// Same file-copy operation as Challenge 8, rewritten with async/await syntax.
// Bonus: artificial 1-second delay to simulate a slow operation.

const fs = require("fs").promises;
const path = require("path");

const INPUT_PATH  = path.join(__dirname, "input.txt");
const OUTPUT_PATH = path.join(__dirname, "output.txt");

// Utility: artificial delay (Bonus)
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

async function copyFile() {
  try {
    console.log("→ Starting file copy using Async/Await...\n");

    // Step 1: Read input.txt
    const content = await fs.readFile(INPUT_PATH, "utf8");
    console.log("→ File read successfully. Contents:");
    console.log(content);

    // Bonus: simulate a slow operation with a 1-second artificial delay
    console.log("→ [Bonus] Simulating a slow operation — waiting 1 second...");
    await delay(1000);
    console.log("→ Delay complete. Proceeding to write...\n");

    // Step 2: Write to output.txt
    await fs.writeFile(OUTPUT_PATH, content, "utf8");

    // Step 3: Confirm success
    console.log("→ File copied successfully!");

  } catch (err) {
    // Graceful error handling with try/catch (Bonus)
    console.error("→ [Error] Operation failed:", err.message);
  }
}

copyFile();
