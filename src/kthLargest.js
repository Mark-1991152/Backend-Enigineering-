/**
 * Find the kth largest element in an unsorted array using Quickselect.
 *
 * Average Time Complexity: O(n)
 * Worst Time Complexity: O(n^2)
 * Space Complexity: O(n) because we copy the input array.
 *
 * @param {number[]} nums - Array of integers.
 * @param {number} k - kth largest position.
 * @returns {number} kth largest element.
 */
function findKthLargest(nums, k) {
  if (!Array.isArray(nums) || nums.length === 0) {
    throw new Error("Input array must not be empty.");
  }

  if (!Number.isInteger(k) || k < 1 || k > nums.length) {
    throw new Error("Invalid k value.");
  }

  const arr = [...nums];
  const targetIndex = arr.length - k;

  return quickSelect(arr, 0, arr.length - 1, targetIndex);
}

function quickSelect(arr, left, right, targetIndex) {
  while (left <= right) {
    const pivotIndex = partition(arr, left, right);

    if (pivotIndex === targetIndex) {
      return arr[pivotIndex];
    }

    if (pivotIndex < targetIndex) {
      left = pivotIndex + 1;
    } else {
      right = pivotIndex - 1;
    }
  }
}

function partition(arr, left, right) {
  const randomIndex =
    left + Math.floor(Math.random() * (right - left + 1));

  swap(arr, randomIndex, right);

  const pivot = arr[right];
  let storeIndex = left;

  for (let i = left; i < right; i++) {
    if (arr[i] < pivot) {
      swap(arr, i, storeIndex);
      storeIndex++;
    }
  }

  swap(arr, storeIndex, right);

  return storeIndex;
}

function swap(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}

module.exports = {
  findKthLargest,
};
