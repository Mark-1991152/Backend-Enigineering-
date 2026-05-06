## Overview

This repository contains solutions for:

1. Kth Largest Element Finder using Quickselect
2. LRU Cache with Expiration using Hash Map + Doubly Linked List

No external npm packages are used.

---

## Requirements

- Node.js 18+

---

## Install

```bash
npm install
```

---

## Run Tests

```bash
npm test
```

---

## Project Structure

```text
src/
  kthLargest.js
  lruCache.js

test/
  kthLargest.test.js
  lruCache.test.js
```

---

## Task 1: Kth Largest Element

Implemented using Quickselect algorithm.

### Complexity

- Average Time: O(n)
- Worst Time: O(n²)
- Space: O(n)

---

## Task 2: LRU Cache with Expiration

Implemented using:

- Hash Map
- Doubly Linked List

### Complexity

- get(): O(1) average
- put(): O(1) average
- Space: O(capacity)

---