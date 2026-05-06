/**
 * Node for doubly linked list.
 */
class Node {
  constructor(key, value, expiresAt = null) {
    this.key = key;
    this.value = value;
    this.expiresAt = expiresAt;

    this.prev = null;
    this.next = null;
  }
}

/**
 * LRU Cache with optional expiration.
 *
 * get() Time Complexity: O(1) average
 * put() Time Complexity: O(1) average
 * Space Complexity: O(capacity)
 */
class LRUCache {
  /**
   * @param {number} capacity
   */
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 0) {
      throw new Error("Capacity must be a non-negative integer.");
    }

    this.capacity = capacity;
    this.cache = new Map();

    this.head = new Node(null, null);
    this.tail = new Node(null, null);

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  /**
   * Get value from cache.
   *
   * @param {*} key
   * @returns {*}
   */
  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const node = this.cache.get(key);

    if (this.isExpired(node)) {
      this.removeNode(node);
      this.cache.delete(key);
      return -1;
    }

    this.moveToFront(node);

    return node.value;
  }

  /**
   * Put value into cache.
   *
   * @param {*} key
   * @param {*} value
   * @param {number} ttl - optional time to live in milliseconds
   */
  put(key, value, ttl = null) {
    if (this.capacity === 0) {
      return;
    }

    if (ttl !== null && (!Number.isInteger(ttl) || ttl < 0)) {
      throw new Error("TTL must be a non-negative integer.");
    }

    const expiresAt = ttl === null ? null : Date.now() + ttl;

    if (this.cache.has(key)) {
      const existingNode = this.cache.get(key);

      existingNode.value = value;
      existingNode.expiresAt = expiresAt;

      this.moveToFront(existingNode);
      return;
    }

    const node = new Node(key, value, expiresAt);

    this.cache.set(key, node);
    this.addToFront(node);

    if (this.cache.size > this.capacity) {
      const lruNode = this.tail.prev;

      this.removeNode(lruNode);
      this.cache.delete(lruNode.key);
    }
  }

  addToFront(node) {
    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;
  }

  removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  moveToFront(node) {
    this.removeNode(node);
    this.addToFront(node);
  }

  isExpired(node) {
    return node.expiresAt !== null && Date.now() > node.expiresAt;
  }
}

module.exports = {
  LRUCache,
};
