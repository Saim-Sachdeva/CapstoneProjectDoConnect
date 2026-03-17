# Day 23 — Node.js Core Modules: Challenges 4, 5 & 6

## Challenge 4: File System (fs) Module

**File:** `challenge4-fs/index.js`

### Approach
- Uses `fs.promises` (Bonus ✅) with `async/await` for clean, non-callback code.
- Writes a user feedback string to `feedback.txt` using `fs.writeFile`.
- Reads it back using `fs.readFile` and prints the contents to the console.

### How to Run
```bash
cd challenge4-fs
node index.js
```

### Expected Output
```
Data written successfully.
Reading file...
Node.js is awesome!
```

### Self-Evaluation
| Metric | Status |
|---|---|
| File created and written successfully | ✅ |
| Read content printed on console | ✅ |
| Used fs.promises (async version) | ✅ Bonus |

---

## Challenge 5: HTTP Module

**File:** `challenge5-http/index.js`  
**Static HTML:** `challenge5-http/public/index.html`, `challenge5-http/public/about.html`

### Approach
- Creates an HTTP server using Node's built-in `http` module (no Express).
- Routes:
  - `GET /` → Serves `public/index.html` — "Hello from Node.js Server"
  - `GET /about` → Serves `public/about.html` — "About Page"
  - Any other route → Returns a custom 404 page
- **Bonus:** Serves static HTML files ✅ instead of plain text strings.
- Graceful shutdown handled via `SIGINT` (Ctrl+C).

### How to Run
```bash
cd challenge5-http
node index.js
# Visit http://localhost:3000 and http://localhost:3000/about
# Press Ctrl+C to stop the server
```

### Self-Evaluation
| Metric | Status |
|---|---|
| HTTP server created | ✅ |
| Handled multiple routes (/ and /about) | ✅ |
| Properly closed server using Ctrl+C | ✅ |
| Served static HTML file content | ✅ Bonus |

---

## Challenge 6: Events Module

**File:** `challenge6-events/index.js`

### Approach
- Uses Node's built-in `EventEmitter` to build a notification system.
- Registers listeners for `userLoggedIn` and `userLoggedOut` events.
- Emits both events with the username `"John"`.
- **Bonus:** Emits a `sessionExpired` event after a 5-second delay using `setTimeout`. ✅

### How to Run
```bash
cd challenge6-events
node index.js
```

### Expected Output
```
User John logged in.
User John logged out.

[Bonus] Session expiry timer started for John...
Session expired for user John. Please log in again.   ← (after 5 seconds)
```

### Self-Evaluation
| Metric | Status |
|---|---|
| Used EventEmitter correctly | ✅ |
| Registered event listeners | ✅ |
| Emitted events dynamically | ✅ |
| sessionExpired bonus event after 5 seconds | ✅ Bonus |
