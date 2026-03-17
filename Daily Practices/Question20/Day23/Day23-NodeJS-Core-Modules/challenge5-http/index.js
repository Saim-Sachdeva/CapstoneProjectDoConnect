// Challenge 5: HTTP Module
// Simple HTTP server with route handling + Bonus: static HTML content

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

// Helper: serve static HTML files (Bonus)
function serveHTML(res, filePath, statusCode = 200) {
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(statusCode, { "Content-Type": "text/html" });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const url = req.url;

  console.log(`[${new Date().toISOString()}] ${req.method} ${url}`);

  if (url === "/") {
    // Bonus: serve static HTML file for home route
    serveHTML(res, path.join(__dirname, "public", "index.html"));
  } else if (url === "/about") {
    // Bonus: serve static HTML file for about route
    serveHTML(res, path.join(__dirname, "public", "about.html"));
  } else {
    // 404 Not Found
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(`
      <html>
        <body style="font-family:sans-serif;text-align:center;margin-top:80px;">
          <h1>404 - Page Not Found</h1>
          <p>The page you are looking for does not exist.</p>
          <a href="/">Go Home</a>
        </body>
      </html>
    `);
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Routes available:`);
  console.log(`  GET /       → Home Page`);
  console.log(`  GET /about  → About Page`);
  console.log(`Press Ctrl + C to stop the server.`);
});

// Graceful shutdown on Ctrl + C
process.on("SIGINT", () => {
  console.log("\nServer shutting down gracefully...");
  server.close(() => {
    console.log("Server closed. Goodbye!");
    process.exit(0);
  });
});
