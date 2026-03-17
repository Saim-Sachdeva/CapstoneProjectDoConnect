# Day 24 — Asynchronous Programming in Node.js: Challenges 7, 8 & 9

---

## Challenge 7: Callbacks

**File:** `challenge7-callbacks/index.js`

### Approach
- Uses `fs.readFile()` with a **callback function** to read `data.txt` asynchronously.
- Logs two synchronous lines *before* the file read completes, demonstrating that Node.js does **not block** the event loop.
- Inside the callback, logs the file contents.
- **Bonus ✅:** Uses `setTimeout()` to add a 1-second delay before printing `"Read operation completed"`.

### How to Run
```bash
cd challenge7-callbacks
node index.js
```

### Expected Output
```
→ Starting file read operation...
→ [Sync] This line runs immediately — before file read completes.
→ [Sync] File read dispatched asynchronously — event loop is free!

→ File contents:
Hello! This is the content of data.txt.
...

→ [Bonus] Waiting 1 second before confirmation...
→ Read operation completed          ← (after 1 second delay)
```

### Self-Evaluation
| Metric | Status |
|---|---|
| Used callback structure correctly | ✅ |
| No blocking behavior observed | ✅ (sync lines print first) |
| Bonus: setTimeout delay before confirmation | ✅ |

---

## Challenge 8: Promises

**File:** `challenge8-promises/index.js`

### Approach
- Uses `fs.promises` to chain async operations with `.then()`:
  1. `readFile("input.txt")` → reads file content
  2. `writeFile("output.txt", content)` → writes same content to output
  3. Logs `"File copied successfully!"` on success
- **Bonus ✅:** Uses `.catch()` for centralised error handling — no nested callbacks.

### How to Run
```bash
cd challenge8-promises
node index.js
```

### Expected Output
```
→ Starting file copy using Promises...

→ [Sync] Promise chain initiated — event loop continues freely.

→ File read successfully. Contents:
Hello from input.txt!
...

→ Writing content to output.txt...
→ File copied successfully!
```

### Self-Evaluation
| Metric | Status |
|---|---|
| Used Promises correctly | ✅ |
| Handled `.then()` and `.catch()` | ✅ |
| Bonus: Error handling with `.catch()` | ✅ |

---

## Challenge 9: Async/Await

**File:** `challenge9-async-await/index.js`

### Approach
- Converts the Challenge 8 Promise chain into clean **async/await** syntax.
- Wrapped in a `try/catch` block for graceful error handling.
- **Bonus ✅:** Includes an artificial 1-second delay using:
  ```js
  await new Promise((res) => setTimeout(res, 1000));
  ```
  to simulate a slow I/O operation.

### How to Run
```bash
cd challenge9-async-await
node index.js
```

### Expected Output
```
→ Starting file copy using Async/Await...

→ File read successfully. Contents:
Hello from input.txt!
...

→ [Bonus] Simulating a slow operation — waiting 1 second...
→ Delay complete. Proceeding to write...

→ File copied successfully!
```

### Self-Evaluation
| Metric | Status |
|---|---|
| Used async/await properly | ✅ |
| Wrapped logic in try/catch | ✅ |
| Graceful error handling implemented | ✅ |
| Bonus: Artificial delay with await + setTimeout | ✅ |

---

## Key Concept Comparison

| Feature | Callbacks | Promises | Async/Await |
|---|---|---|---|
| Syntax style | Nested functions | `.then()` chain | Linear / readable |
| Error handling | `if (err)` inside callback | `.catch()` | `try/catch` |
| Readability | Low (callback hell risk) | Medium | High |
| Modern standard | Legacy | ES6 | ES2017+ |
