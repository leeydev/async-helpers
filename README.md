# async-helpers

Async utility functions for JavaScript.

## Features
- Promise retry logic
- Parallel execution with concurrency limit
- Sequential task execution
- Async map and filter
- Sleep/delay functions

## Installation
```bash
npm install async-helpers
```

## Usage
```javascript
const { sleep, retry, parallel } = require('async-helpers');

// Delay execution
await sleep(1000);

// Retry failed operations
const data = await retry(() => fetch('/api/data'), 3, 1000);

// Run tasks in parallel with limit
const results = await parallel([
  () => task1(),
  () => task2(),
  () => task3()
], 2);
```

## Testing
```bash
npm test
```
