// Challenge 4: File System (fs) Module
// Using fs.promises (Bonus) for async/await approach

const fs = require("fs").promises;
const path = require("path");

const FILE_PATH = path.join(__dirname, "feedback.txt");
const userInput = "Node.js is awesome!";

async function writeAndReadFile() {
  try {
    // Write user input to feedback.txt
    await fs.writeFile(FILE_PATH, userInput, "utf8");
    console.log("Data written successfully.");

    // Read and print the file contents
    console.log("Reading file...");
    const data = await fs.readFile(FILE_PATH, "utf8");
    console.log(data);
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
}

writeAndReadFile();
