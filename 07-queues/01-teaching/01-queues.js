//----------------------------------------------------------------------------------------------
//-------------------------- Queues in JavaScript -----------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Queues =========================================

// A queue is a LINEAR data structure that follows FIFO (First In, First Out)
// The first element added is the first one removed — like a line at a ticket counter
// Core operations:
//   enqueue(x) — add to BACK (rear)     O(1)
//   dequeue()  — remove from FRONT      O(1)
//   peek()/front() — view front         O(1)
//   isEmpty()  — check empty            O(1)
//   size()     — number of items        O(1)
// JavaScript has NO built-in Queue class — implement with Array or Linked List
// CRITICAL: JS arrays are BAD queues if you use shift() — it is O(n)!
// Correct array queue: use push() + a HEAD INDEX (not shift), or use a linked list
// Queues are used by: BFS, task scheduling, printer spoolers, message brokers,
//   rate limiters, sliding window problems, CPU scheduling, event loops

//---------------- Queue vs Stack -----------------
// Stack: LIFO — push/pop at the SAME end (top)
// Queue: FIFO — enqueue at BACK, dequeue at FRONT (two ends)
// Both are "restricted access" structures — the constraint communicates intent
// Queue operations touch both ends, which is why naive array shift() is O(n)

//---------------- The Array Queue Trap (IMPORTANT) -----------------
// WRONG — using shift() as dequeue:
const badQueue = [] ;
badQueue.push(1) ; badQueue.push(2) ; badQueue.push(3) ;
badQueue.shift() ;  // O(n) — re-indexes every element! Terrible in a loop
// A loop of n dequeues = O(n²) total. NEVER do this.

// RIGHT — array + head pointer (amortized O(1) dequeue):
class ArrayQueue {
  constructor() {
    this.items = [] ;
    this.head = 0 ;        // index of the FRONT element
    this.tail = 0 ;        // index AFTER the last element (count of enqueued)
  }

  // enqueue(x) — O(1) amortized
  enqueue(x) {
    this.items.push(x) ;
    this.tail++ ;
    return this ;
  }

  // dequeue() — O(1) amortized (just advance head, no re-indexing)
  dequeue() {
    if (this.isEmpty()) return undefined ;
    const val = this.items[this.head] ;
    this.items[this.head] = undefined ;  // help GC (optional)
    this.head++ ;
    // Occasional compaction to reclaim memory when head grows large
    if (this.head > 1000 && this.head * 2 > this.items.length) {
      this.items = this.items.slice(this.head) ;
      this.tail -= this.head ;
      this.head = 0 ;
    }
    return val ;
  }

  // peek()/front() — O(1)
  peek() {
    return this.isEmpty() ? undefined : this.items[this.head] ;
  }

  // isEmpty() — O(1)
  isEmpty() {
    return this.head === this.tail ;
  }

  // size() — O(1)
  size() {
    return this.tail - this.head ;
  }

  // toArray() — O(n) copy (front -> back)
  toArray() {
    return this.items.slice(this.head, this.tail) ;
  }

  // clear() — O(1)
  clear() {
    this.items = [] ;
    this.head = 0 ;
    this.tail = 0 ;
  }
}

// Usage
const q = new ArrayQueue() ;
q.enqueue(1).enqueue(2).enqueue(3) ;
console.log(q.peek()) ;       // 1
console.log(q.dequeue()) ;    // 1
console.log(q.size()) ;       // 2
console.log(q.toArray()) ;    // [2, 3]
console.log(q.isEmpty()) ;    // false

//---------------- The Simple Array Queue (for small/one-off use) -----------------
// For small queues where n is tiny, push + shift is fine and readable
// ONLY acceptable when you know n is small and dequeue count is low
const smallQ = [] ;
smallQ.push("a") ; smallQ.push("b") ;
smallQ.shift() ;  // "a" — fine for 2 items, disaster for 100,000

// Rule of thumb: if dequeues happen in a loop over large data, use ArrayQueue or LinkedQueue

//---------------- Linked-List-Based Queue (guaranteed O(1)) -----------------
// Head = front (dequeue from head), Tail = back (enqueue at tail)
// O(1) worst case for both operations, no resizing, exact memory
// Trade-off: pointer overhead, poor cache locality, more code

class QueueNode {
  constructor(val, next = null) {
    this.val = val ;
    this.next = next ;
  }
}

class LinkedQueue {
  constructor() {
    this.front = null ;   // head of the linked list
    this.back = null ;    // tail of the linked list
    this.count = 0 ;
  }

  // enqueue(x) — O(1): append at tail
  enqueue(x) {
    const node = new QueueNode(x) ;
    if (!this.back) {
      this.front = this.back = node ;    // empty queue
    } else {
      this.back.next = node ;
      this.back = node ;
    }
    this.count++ ;
    return this ;
  }

  // dequeue() — O(1): remove from head
  dequeue() {
    if (!this.front) return undefined ;
    const val = this.front.val ;
    this.front = this.front.next ;
    if (!this.front) this.back = null ;  // queue became empty
    this.count-- ;
    return val ;
  }

  // peek()/front() — O(1)
  peek() {
    return this.front ? this.front.val : undefined ;
  }

  // isEmpty() — O(1)
  isEmpty() {
    return this.count === 0 ;
  }

  // size() — O(1)
  size() {
    return this.count ;
  }

  // toArray() — O(n) (front -> back)
  toArray() {
    const arr = [] ;
    let cur = this.front ;
    while (cur) { arr.push(cur.val) ; cur = cur.next ; }
    return arr ;
  }
}

const lq = new LinkedQueue() ;
lq.enqueue(10).enqueue(20).enqueue(30) ;
console.log(lq.dequeue()) ;   // 10
console.log(lq.peek()) ;      // 20
console.log(lq.size()) ;      // 2
console.log(lq.toArray()) ;   // [20, 30]

//---------------- Comparison: Array Queue vs Linked Queue -----------------
// OPERATION      | ARRAY QUEUE (head idx)  | LINKED QUEUE
// ---------------|-------------------------|------------------------
// enqueue()      | O(1) amortized          | O(1) worst case
// dequeue()      | O(1) amortized          | O(1) worst case
// peek()         | O(1)                    | O(1)
// isEmpty/size   | O(1)                    | O(1)
// memory         | contiguous, can waste   | exact, pointer overhead
// cache locality | excellent               | poor
// resize         | occasional O(n) spike   | never
// compaction     | needed if head grows    | not needed
// Use ArrayQueue by default in JS; LinkedQueue when you need guaranteed O(1)

//---------------- The Two-Stack Queue (classic interview question) -----------------
// Implement a FIFO queue using two LIFO stacks:
//   inStack  — receives enqueues
//   outStack — serves dequeues (filled by transferring from inStack)
// Amortized O(1) per operation — each element moves at most twice
// Note: JS array shift() is O(n), so this is an alternative to ArrayQueue's head index

class TwoStackQueue {
  constructor() {
    this.inStack = [] ;
    this.outStack = [] ;
  }

  // enqueue(x) — O(1)
  enqueue(x) {
    this.inStack.push(x) ;
    return this ;
  }

  // transfer() — moves all from inStack to outStack (reverses order)
  _transfer() {
    if (this.outStack.length === 0) {
      while (this.inStack.length) {
        this.outStack.push(this.inStack.pop()) ;
      }
    }
  }

  // dequeue() — amortized O(1) (occasional O(n) transfer)
  dequeue() {
    this._transfer() ;
    return this.outStack.pop() ;
  }

  // peek() — amortized O(1)
  peek() {
    this._transfer() ;
    return this.outStack[this.outStack.length - 1] ;
  }

  // isEmpty() — O(1)
  isEmpty() {
    return this.inStack.length === 0 && this.outStack.length === 0 ;
  }

  // size() — O(1)
  size() {
    return this.inStack.length + this.outStack.length ;
  }
}

const tsq = new TwoStackQueue() ;
tsq.enqueue(1) ; tsq.enqueue(2) ; tsq.enqueue(3) ;
console.log(tsq.dequeue()) ;  // 1
console.log(tsq.peek()) ;     // 2
console.log(tsq.dequeue()) ;  // 2
console.log(tsq.dequeue()) ;  // 3

//---------------- The Deque (Double-Ended Queue) -----------------
// Supports O(1) insertion/removal at BOTH ends — a queue + a stack
// Core ops: addFront, addBack, removeFront, removeBack, peekFront, peekBack
// Implemented with a doubly linked list (or two stacks, or a circular buffer)
// JS has no built-in Deque; many libraries provide one

class Deque {
  constructor() {
    this.front = null ;   // head
    this.back = null ;    // tail
    this.count = 0 ;
  }

  // Doubly linked node
  _node(val) {
    return { val, prev: null, next: null } ;
  }

  addFront(x) {                         // O(1)
    const node = this._node(x) ;
    if (!this.front) {
      this.front = this.back = node ;
    } else {
      node.next = this.front ;
      this.front.prev = node ;
      this.front = node ;
    }
    this.count++ ;
    return this ;
  }

  addBack(x) {                          // O(1)
    const node = this._node(x) ;
    if (!this.back) {
      this.front = this.back = node ;
    } else {
      node.prev = this.back ;
      this.back.next = node ;
      this.back = node ;
    }
    this.count++ ;
    return this ;
  }

  removeFront() {                       // O(1)
    if (!this.front) return undefined ;
    const val = this.front.val ;
    this.front = this.front.next ;
    if (this.front) this.front.prev = null ;
    else this.back = null ;
    this.count-- ;
    return val ;
  }

  removeBack() {                        // O(1)
    if (!this.back) return undefined ;
    const val = this.back.val ;
    this.back = this.back.prev ;
    if (this.back) this.back.next = null ;
    else this.front = null ;
    this.count-- ;
    return val ;
  }

  peekFront() {
    return this.front ? this.front.val : undefined ;
  }

  peekBack() {
    return this.back ? this.back.val : undefined ;
  }

  isEmpty() { return this.count === 0 ; }
  size() { return this.count ; }

  toArray() {
    const arr = [] ;
    let cur = this.front ;
    while (cur) { arr.push(cur.val) ; cur = cur.next ; }
    return arr ;
  }
}

const dq = new Deque() ;
dq.addBack(1).addBack(2).addFront(0) ;
console.log(dq.toArray()) ;    // [0, 1, 2]
console.log(dq.removeFront()) ; // 0
console.log(dq.removeBack()) ;  // 2
console.log(dq.toArray()) ;    // [1]

//---------------- Circular Queue (Ring Buffer) -----------------
// Fixed-size queue backed by an array with wrap-around indexing
// Used in: streaming buffers, OS scheduling, producer-consumer with bounded size
// Full condition: (rear + 1) % capacity === front
// Empty condition: front === rear (start both at 0)

class CircularQueue {
  constructor(capacity) {
    this.capacity = capacity ;
    this.arr = new Array(capacity) ;
    this.front = 0 ;    // index of the front element
    this.rear = 0 ;     // index where next enqueue goes
    this.count = 0 ;
  }

  enqueue(x) {                           // O(1)
    if (this.isFull()) return false ;
    this.arr[this.rear] = x ;
    this.rear = (this.rear + 1) % this.capacity ;
    this.count++ ;
    return true ;
  }

  dequeue() {                            // O(1)
    if (this.isEmpty()) return undefined ;
    const val = this.arr[this.front] ;
    this.arr[this.front] = undefined ;
    this.front = (this.front + 1) % this.capacity ;
    this.count-- ;
    return val ;
  }

  peek() {
    return this.isEmpty() ? undefined : this.arr[this.front] ;
  }

  isEmpty() { return this.count === 0 ; }
  isFull()  { return this.count === this.capacity ; }
  size()    { return this.count ; }
}

const cq = new CircularQueue(3) ;
cq.enqueue(1) ; cq.enqueue(2) ; cq.enqueue(3) ;
console.log(cq.isFull()) ;   // true
console.log(cq.enqueue(4)) ; // false (full)
console.log(cq.dequeue()) ;  // 1
console.log(cq.enqueue(4)) ; // true (wrap-around)
console.log(cq.peek()) ;     // 2

//---------------- Classic Queue Problems -----------------

// 1. BFS traversal (the canonical queue use) — O(V + E)
function bfs(graph, start) {
  const visited = new Set([start]) ;
  const queue = [start] ;          // small graph: array + head index
  const order = [] ;
  let head = 0 ;
  while (head < queue.length) {
    const node = queue[head++] ;   // O(1) dequeue via head index
    order.push(node) ;
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor) ;
        queue.push(neighbor) ;     // O(1) enqueue
      }
    }
  }
  return order ;
}
const graph = {
  A: ["B", "C"],
  B: ["D"],
  C: ["E"],
  D: [],
  E: ["F"],
  F: [],
} ;
console.log(bfs(graph, "A")) ; // ["A", "B", "C", "D", "E", "F"]

// 2. Level-order tree traversal — O(n)
function levelOrder(root) {
  if (!root) return [] ;
  const result = [] ;
  const queue = [root] ;
  let head = 0 ;
  while (head < queue.length) {
    const levelSize = queue.length - head ;
    const level = [] ;
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++] ;
      level.push(node.val) ;
      if (node.left) queue.push(node.left) ;
      if (node.right) queue.push(node.right) ;
    }
    result.push(level) ;
  }
  return result ;
}
// Tree:     1
//          / \
//         2   3
//        / \
//       4   5
const tree = {
  val: 1,
  left: { val: 2, left: { val: 4, left: null, right: null }, right: { val: 5, left: null, right: null } },
  right: { val: 3, left: null, right: null },
} ;
console.log(levelOrder(tree)) ; // [[1], [2, 3], [4, 5]]

// 3. Sliding window maximum — monotonic deque, O(n)
// For each window of size k, return the maximum
function slidingWindowMax(nums, k) {
  const result = [] ;
  const deque = [] ;     // stores INDICES, values decreasing
  let head = 0 ;         // simulate deque front without shift
  for (let i = 0; i < nums.length; i++) {
    // remove indices outside the window
    while (head < deque.length && deque[head] <= i - k) head++ ;
    // remove smaller values from the back
    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop() ;
    }
    deque.push(i) ;
    // window is complete
    if (i >= k - 1) result.push(nums[deque[head]]) ;
  }
  return result ;
}
console.log(slidingWindowMax([1, 3, -1, -3, 5, 3, 6, 7], 3)) ;
// [3, 3, 5, 5, 6, 7]

// 4. First unique character in a stream / queue of chars — O(n)
// Simple approach: build queue of chars; find first char with count 1
function firstUnique(s) {
  const counts = new Map() ;
  const queue = [] ;
  let head = 0 ;
  const results = [] ;
  for (const ch of s) {
    counts.set(ch, (counts.get(ch) || 0) + 1) ;
    queue.push(ch) ;
    while (head < queue.length && counts.get(queue[head]) > 1) head++ ;
    results.push(head < queue.length ? queue[head] : "#") ;
  }
  return results ;
}
console.log(firstUnique("aabc")) ; // ["a", "#", "b", "b"]

// 5. Design a hit counter / rate limiter — O(1) amortized
// Allow at most N requests per window of T ms
class RateLimiter {
  constructor(limit, windowMs) {
    this.limit = limit ;
    this.windowMs = windowMs ;
    this.timestamps = new ArrayQueue() ;
  }
  allow(now) {
    while (!this.timestamps.isEmpty() && now - this.timestamps.peek() >= this.windowMs) {
      this.timestamps.dequeue() ;
    }
    if (this.timestamps.size() < this.limit) {
      this.timestamps.enqueue(now) ;
      return true ;
    }
    return false ;
  }
}
const limiter = new RateLimiter(3, 1000) ;
console.log(limiter.allow(0)) ;    // true
console.log(limiter.allow(100)) ;  // true
console.log(limiter.allow(200)) ;  // true
console.log(limiter.allow(300)) ;  // false (limit reached)
console.log(limiter.allow(1100)) ; // true (window slid past 0)

// 6. Rotate an array using a queue — O(n)
function rotateRightQueue(nums, k) {
  const q = new ArrayQueue() ;
  for (const n of nums) q.enqueue(n) ;
  k = k % nums.length ;
  for (let i = 0; i < nums.length - k; i++) {
    q.enqueue(q.dequeue()) ;
  }
  return q.toArray() ;
}
console.log(rotateRightQueue([1, 2, 3, 4, 5], 2)) ; // [4, 5, 1, 2, 3]

// 7. Josephus problem (circular queue) — O(n × k)
function josephus(n, k) {
  const q = new ArrayQueue() ;
  for (let i = 1; i <= n; i++) q.enqueue(i) ;
  while (q.size() > 1) {
    for (let i = 0; i < k - 1; i++) q.enqueue(q.dequeue()) ;
    q.dequeue() ;  // eliminate
  }
  return q.dequeue() ;
}
console.log(josephus(5, 2)) ; // 3

// 8. Number of islands (BFS with queue) — O(m × n)
function numIslands(grid) {
  const rows = grid.length, cols = grid[0].length ;
  let count = 0 ;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "1") continue ;
      count++ ;
      const queue = [[r, c]] ;
      grid[r][c] = "0" ;
      let head = 0 ;
      while (head < queue.length) {
        const [cr, cc] = queue[head++] ;
        for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
          const nr = cr + dr, nc = cc + dc ;
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === "1") {
            grid[nr][nc] = "0" ;
            queue.push([nr, nc]) ;
          }
        }
      }
    }
  }
  return count ;
}

//---------------- Priority Queue (ordered by priority, not arrival) -----------------
// Not FIFO — elements come out by PRIORITY
// Usually implemented with a BINARY HEAP: enqueue O(log n), dequeue O(log n)
// JS has no built-in priority queue
// Use cases: Dijkstra, task scheduling, Huffman coding, event simulation

class MinHeap {
  constructor() {
    this.heap = [] ;
  }
  push(val) {                            // O(log n)
    this.heap.push(val) ;
    this._siftUp(this.heap.length - 1) ;
  }
  pop() {                                // O(log n)
    if (this.heap.length === 0) return undefined ;
    const top = this.heap[0] ;
    const last = this.heap.pop() ;
    if (this.heap.length > 0) {
      this.heap[0] = last ;
      this._siftDown(0) ;
    }
    return top ;
  }
  peek() { return this.heap[0] ; }       // O(1)
  size() { return this.heap.length ; }
  _siftUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2) ;
      if (this.heap[parent] <= this.heap[i]) break ;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]] ;
      i = parent ;
    }
  }
  _siftDown(i) {
    const n = this.heap.length ;
    while (true) {
      let smallest = i ;
      const l = 2 * i + 1, r = 2 * i + 2 ;
      if (l < n && this.heap[l] < this.heap[smallest]) smallest = l ;
      if (r < n && this.heap[r] < this.heap[smallest]) smallest = r ;
      if (smallest === i) break ;
      [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]] ;
      i = smallest ;
    }
  }
}

const pq = new MinHeap() ;
pq.push(5) ; pq.push(1) ; pq.push(3) ;
console.log(pq.pop()) ; // 1
console.log(pq.pop()) ; // 3

//---------------- Complexity Summary -----------------
// OPERATION       | ARRAY QUEUE (head idx) | LINKED QUEUE | TWO-STACK QUEUE | CIRCULAR QUEUE
// ----------------|------------------------|--------------|-----------------|---------------
// enqueue()       | O(1) amortized         | O(1) worst   | O(1)            | O(1)
// dequeue()       | O(1) amortized         | O(1) worst   | O(1) amortized  | O(1)
// peek()/front()  | O(1)                   | O(1)         | O(1) amortized  | O(1)
// isEmpty()       | O(1)                   | O(1)         | O(1)            | O(1)
// size()          | O(1)                   | O(1)         | O(1)            | O(1)
// Space           | O(n) + head offset     | O(n) pointers| O(n) across 2 stacks | O(capacity) fixed
// Resize spike    | occasional O(n)        | none         | occasional O(n) | none

//---------------- Common Pitfalls -----------------
// 1. Using shift() as dequeue — O(n) per call, O(n²) in a loop. THE classic JS queue bug
// 2. Using unshift() as enqueue — also O(n). Same trap at the other end
// 3. Forgetting the head index in array queue -> memory leaks (old elements stay referenced)
// 4. ArrayQueue compaction: head grows unboundedly without periodic slice
// 5. Two-stack queue: transferring when outStack is NOT empty corrupts order
// 6. Two-stack queue: forgetting to transfer before every dequeue/peek
// 7. Circular queue: off-by-one between full/empty — track a `count` or waste one slot
// 8. Circular queue: `rear = (rear + 1) % capacity` on a full check order
// 9. Linked queue: forgetting `this.back = null` when the last node is dequeued
// 10. Deque: forgetting to update `prev`/`next` when only one node exists
// 11. BFS: using queue.shift() on large graphs -> quadratic slowdown
// 12. Monotonic deque: using shift() on the deque -> same O(n) trap; use a head index
// 13. Priority queue is NOT FIFO — don't call it a "queue" in your head if it's a heap
// 14. Concurrency: JS is single-threaded, but async queues (microtasks) have their own FIFO semantics

//---------------- When to Use Queues in JS -----------------
// 1. BFS traversal — graph/tree level-by-level exploration
// 2. Level-order tree traversal — per-level grouping
// 3. Task scheduling — job runners, rate limiters, batch processing
// 4. Sliding window problems — monotonic deque for O(n) max/min
// 5. Producer-consumer buffers — with bounded size (circular queue)
// 6. Event/message queuing — event loop, microtasks, message brokers
// 7. CPU/disk scheduling — round-robin, FCFS (conceptually)
// 8. Undo/redo is NOT a queue (it's two stacks); browser history is a stack; but "forward" navigation can feel FIFO
// 9. Rate limiting / throttling — sliding-window with a queue of timestamps
// 10. Cache eviction — FIFO eviction policy (not LRU)
// 11. Data streaming — pipeline stages, async iterators
// 12. Any "process in arrival order" system