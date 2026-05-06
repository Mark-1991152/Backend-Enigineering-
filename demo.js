const { findKthLargest } = require('./src/kthLargest');
const { LRUCache } = require('./src/lruCache');

console.log('Kth Largest Tests');
console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2));
console.log(findKthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4));

console.log('\nLRU Cache Tests');

const cache = new LRUCache(2);

cache.put(1, 1);
cache.put(2, 2, 1000);

console.log(cache.get(1));
console.log(cache.get(2));

cache.put(3, 3);

console.log(cache.get(2));
console.log(findKthLargest([3], 1));

