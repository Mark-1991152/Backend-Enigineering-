# Nixplay Backend Engineer Coding Exam

## Overview

This project contains solutions for:

1. Kth Largest Element Finder using Quickselect
2. LRU Cache with Expiration using Hash Map + Doubly Linked List

The project uses only built-in Node.js modules and does not require external npm packages.

---

# Requirements

- Node.js 18 or higher

Check your Node version:

```bash
node -v
```

---

# Project Structure

```text
src/
  kthLargest.js
  lruCache.js

test/
  kthLargest.test.js
  lruCache.test.js
```

---

# Install

Clone the repository:

```bash
git clone git@github.com:Mark-1991152/Backend-Enigineering-.git
```

Go into project folder:

```bash
cd nixplay-backend-coding-exam
```

Install dependencies:

```bash
npm install
```

---

# Run Tests

Run all tests:

```bash
npm test
```

Expected output:

```text
All kthLargest tests passed.
All LRU cache tests passed.
```

---

# Run Individual Test Files

Run kth largest tests:

```bash
node test/kthLargest.test.js
```

Run LRU cache tests:

```bash
node test/lruCache.test.js
```

---

# Task 1: Kth Largest Element

Implemented using the Quickselect algorithm.

## Complexity

- Average Time Complexity: O(n)
- Worst Case Time Complexity: O(n²)
- Space Complexity: O(n)

---

# Task 2: LRU Cache with Expiration

Implemented using:

- Hash Map
- Doubly Linked List

## Complexity

- get(): O(1) average
- put(): O(1) average
- Space Complexity: O(capacity)

---
