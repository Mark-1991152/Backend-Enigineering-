const assert = require("assert");
const { findKthLargest } = require("../src/kthLargest");

assert.strictEqual(findKthLargest([3, 2, 1, 5, 6, 4], 2), 5);

assert.strictEqual(
  findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4),
  4
);

assert.strictEqual(findKthLargest([1], 1), 1);

assert.throws(() => {
  findKthLargest([], 1);
}, /Input array must not be empty/);

assert.throws(() => {
  findKthLargest([1, 2, 3], 0);
}, /Invalid k value/);

console.log("All kthLargest tests passed.");
