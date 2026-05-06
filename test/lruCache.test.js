const assert = require("assert");
const { LRUCache } = require("../src/lruCache");

const cache = new LRUCache(2);

cache.put(1, 1);
cache.put(2, 2);

assert.strictEqual(cache.get(1), 1);

cache.put(3, 3);

assert.strictEqual(cache.get(2), -1);

cache.put(4, 4);

assert.strictEqual(cache.get(1), -1);
assert.strictEqual(cache.get(3), 3);
assert.strictEqual(cache.get(4), 4);

const ttlCache = new LRUCache(2);

ttlCache.put("temp", "value", 50);

setTimeout(() => {
  assert.strictEqual(ttlCache.get("temp"), -1);

  assert.throws(() => {
    ttlCache.put("bad", "value", -1);
  }, /TTL must be a non-negative integer/);

  const zeroCapacity = new LRUCache(0);

  zeroCapacity.put(1, 1);

  assert.strictEqual(zeroCapacity.get(1), -1);

  console.log("All LRU cache tests passed.");
}, 100);
