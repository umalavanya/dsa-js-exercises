//----------------------------------------------------------------------------------------------
//-------------------------- Priority Queues in JavaScript --------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Priority Queues =========================================

// A priority queue is an ABSTRACT DATA TYPE where each element has a PRIORITY
// Elements come out by PRIORITY, not by arrival order (unlike FIFO queue)
// Two flavors:
//   MIN-PRIORITY QUEUE — smallest priority dequeued first
//   MAX-PRIORITY QUEUE — largest priority dequeued first
// Core operations:
//   enqueue(item, priority) — insert with priority   O(log n)
//   dequeue()               — remove highest priority O(log n)
//   peek()                  — view highest priority   O(1)
//   isEmpty()               — check empty             O(1)
//   size()                  — number of items         O(1)
// JavaScript has NO built-in Priority Queue — implement with a BINARY HEAP
// A binary heap gives O(log n) enqueue/dequeue and O(1) peek — optimal for this ADT
// Naive alternatives (sorted array, unsorted array) are O(n) for one of the operations
// Priority queues are used by: Dijkstra, A*, Huffman coding, task schedulers,
//   event simulation, load balancing, bandwidth management, OS process scheduling

//---------------- Priority Queue vs Queue -----------------
// Queue:          FIFO — arrival order matters
// Priority Queue: priority order matters — ties broken by arrival (stable) or not
// A priority queue is NOT a queue in the FIFO sense — it's a HEAP-backed ADT
// Some implementations are STABLE (FIFO among equal priorities); many are not
// If you need stability, store (priority, insertionOrder, item) and compare lexicographically

//---------------- Why Not a Sorted Array? -----------------
// Sorted array (ascending):
//   enqueue  O(n) — insertion shifts elements (binary search + splice)
//   dequeue  O(n) — shift() is O(n) unless you use a head index
//   peek     O(1)
// Unsorted array:
//   enqueue  O(1) — push
//   dequeue  O(n) — linear scan for max/min
//   peek     O(n)
// Binary heap:
//   enqueue  O(log n)
//   dequeue  O(log n)
//   peek     O(1)
// Heap wins for large n — both operations are logarithmic, not linear

//---------------- Binary Heap Recap -----------------
// A binary heap is a COMPLETE binary tree stored in an ARRAY
// Index math (0-based):
//   parent(i) = Math.floor((i - 1) / 2)
//   left(i)   = 2 * i + 1
//   right(i)  = 2 * i + 2
// Min-heap property: parent <= children (root = minimum)
// Max-heap property: parent >= children (root = maximum)
// Insert: append at end, sift UP (bubble up)
// Remove: swap root with last, pop last, sift DOWN (bubble down)
// Build heap from n items: O(n) via Floyd's heapify (not n × O(log n))
// Heap sort: O(n log n) time, O(1) extra space (in-place)

//---------------- Min-Heap Implementation -----------------
// The foundation of a min-priority queue
// Stores raw values; for items with priorities, store objects and compare by priority

class MinHeap {
  constructor(compare = (a, b) => a - b) {
    this.heap = [] ;
    this.compare = compare ;   // custom comparator: negative if a has higher priority
  }

  // size() — O(1)
  size() {
    return this.heap.length ;
  }

  // isEmpty() — O(1)
  isEmpty() {
    return this.heap.length === 0 ;
  }

  // peek() — O(1): highest-priority element without removing
  peek() {
    return this.heap.length ? this.heap[0] : undefined ;
  }

  // push(val) — O(log n): insert and sift up
  push(val) {
    this.heap.push(val) ;
    this._siftUp(this.heap.length - 1) ;
    return this ;
  }

  // pop() — O(log n): remove and return highest-priority element
  pop() {
    if (this.heap.length === 0) return undefined ;
    const top = this.heap[0] ;
    const last = this.heap.pop() ;
    if (this.heap.length > 0) {
      this.heap[0] = last ;
      this._siftDown(0) ;
    }
    return top ;
  }

  // _siftUp(i) — bubble element up until heap property restored
  _siftUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2) ;
      if (this.compare(this.heap[parent], this.heap[i]) <= 0) break ; // parent has higher/equal priority
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]] ;
      i = parent ;
    }
  }

  // _siftDown(i) — bubble element down until heap property restored
  _siftDown(i) {
    const n = this.heap.length ;
    while (true) {
      let best = i ;
      const l = 2 * i + 1 ;
      const r = 2 * i + 2 ;
      if (l < n && this.compare(this.heap[l], this.heap[best]) < 0) best = l ;
      if (r < n && this.compare(this.heap[r], this.heap[best]) < 0) best = r ;
      if (best === i) break ;
      [this.heap[i], this.heap[best]] = [this.heap[best], this.heap[i]] ;
      i = best ;
    }
  }

  // build from array in O(n) via Floyd's heapify
  static fromArray(arr, compare = (a, b) => a - b) {
    const heap = new MinHeap(compare) ;
    heap.heap = [...arr] ;
    for (let i = Math.floor(heap.heap.length / 2) - 1; i >= 0; i--) {
      heap._siftDown(i) ;
    }
    return heap ;
  }
}

// Usage — plain numbers
const mh = new MinHeap() ;
mh.push(5) ; mh.push(1) ; mh.push(3) ;
console.log(mh.peek()) ;   // 1
console.log(mh.pop()) ;    // 1
console.log(mh.pop()) ;    // 3
console.log(mh.pop()) ;    // 5

//---------------- Max-Heap via Comparator -----------------
// The SAME MinHeap class becomes a max-heap by reversing the comparator
const maxHeap = new MinHeap((a, b) => b - a) ;
maxHeap.push(5) ; maxHeap.push(1) ; maxHeap.push(3) ;
console.log(maxHeap.peek()) ;  // 5
console.log(maxHeap.pop()) ;   // 5
console.log(maxHeap.pop()) ;   // 3

//---------------- PriorityQueue Class (item + priority) -----------------
// Separates the ITEM from its PRIORITY — the standard priority queue interface

class PriorityQueue {
  constructor() {
    // Store [priority, item] pairs; compare by priority first (lower = higher priority)
    this.heap = new MinHeap((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority ;
      return a.order - b.order ;   // stable: FIFO among equal priorities
    }) ;
    this.order = 0 ;               // insertion counter for stability
  }

  // enqueue(item, priority) — O(log n)
  enqueue(item, priority = 0) {
    this.heap.push({ item, priority, order: this.order++ }) ;
    return this ;
  }

  // dequeue() — O(log n): returns the ITEM (not the wrapper)
  dequeue() {
    const entry = this.heap.pop() ;
    return entry ? entry.item : undefined ;
  }

  // peek() — O(1): view the highest-priority ITEM without removing
  peek() {
    const entry = this.heap.peek() ;
    return entry ? entry.item : undefined ;
  }

  // peekPriority() — O(1): view the highest priority value
  peekPriority() {
    const entry = this.heap.peek() ;
    return entry ? entry.priority : undefined ;
  }

  // enqueueTuple([item, priority]) — convenience
  enqueueTuple([item, priority]) {
    return this.enqueue(item, priority) ;
  }

  isEmpty() { return this.heap.isEmpty() ; }
  size()    { return this.heap.size() ; }

  // toArray() — O(n log n) if sorted; here O(n) unordered for debugging
  toArray() {
    return this.heap.heap.map(e => ({ item: e.item, priority: e.priority })) ;
  }
}

// Usage
const pq = new PriorityQueue() ;
pq.enqueue("low", 10) ;
pq.enqueue("high", 1) ;
pq.enqueue("medium", 5) ;
pq.enqueue("high2", 1) ;   // same priority as "high"; stable -> "high" comes first

console.log(pq.peek()) ;       // "high"
console.log(pq.peekPriority()) ; // 1
console.log(pq.dequeue()) ;    // "high"
console.log(pq.dequeue()) ;    // "high2"  (stable FIFO among equal priorities)
console.log(pq.dequeue()) ;    // "medium"
console.log(pq.dequeue()) ;    // "low"
console.log(pq.isEmpty()) ;    // true

//---------------- Max-Priority Queue -----------------
// Flip the comparator to dequeue LARGEST priority first
class MaxPriorityQueue extends PriorityQueue {
  constructor() {
    super() ;
    this.heap = new MinHeap((a, b) => {
      if (a.priority !== b.priority) return b.priority - a.priority ;
      return a.order - b.order ;
    }) ;
  }
}

const maxPQ = new MaxPriorityQueue() ;
maxPQ.enqueue("A", 1) ; maxPQ.enqueue("B", 10) ; maxPQ.enqueue("C", 5) ;
console.log(maxPQ.dequeue()) ; // "B" (priority 10)
console.log(maxPQ.dequeue()) ; // "C" (priority 5)
console.log(maxPQ.dequeue()) ; // "A" (priority 1)

//---------------- Custom Priority with Objects -----------------
// Real-world items are objects; priority can be computed from fields
// Use a comparator that extracts the priority from the object

const tasks = [
  { name: "email", urgency: 3 },
  { name: "fire", urgency: 1 },
  { name: "report", urgency: 2 },
] ;

const taskPQ = new PriorityQueue() ;
for (const t of tasks) taskPQ.enqueue(t, t.urgency) ;
console.log(taskPQ.dequeue()) ; // { name: "fire", urgency: 1 }
console.log(taskPQ.dequeue()) ; // { name: "report", urgency: 2 }
console.log(taskPQ.dequeue()) ; // { name: "email", urgency: 3 }

// Multiple sort keys (priority, then deadline, then arrival):
const complexPQ = new PriorityQueue() ;
// Store priority as an object? Simplest: pack into a numeric key or use a custom heap
// Example: priority = urgency * 1000 + deadline (lower = earlier)
// Or use a custom comparator class — see "Custom Heap" below

//---------------- Custom Heap with Comparator -----------------
// For complex priorities, use a comparator function directly on items

class CustomHeap {
  constructor(compareFn) {
    this.items = [] ;
    this.compare = compareFn ;  // (a, b) => negative if a comes first
  }
  push(item) {
    this.items.push(item) ;
    this._up(this.items.length - 1) ;
  }
  pop() {
    if (!this.items.length) return undefined ;
    const top = this.items[0] ;
    const last = this.items.pop() ;
    if (this.items.length) {
      this.items[0] = last ;
      this._down(0) ;
    }
    return top ;
  }
  peek() { return this.items[0] ; }
  size() { return this.items.length ; }
  isEmpty() { return this.items.length === 0 ; }
  _up(i) {
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (this.compare(this.items[p], this.items[i]) <= 0) break ;
      [this.items[p], this.items[i]] = [this.items[i], this.items[p]] ;
      i = p ;
    }
  }
  _down(i) {
    const n = this.items.length ;
    while (true) {
      let best = i ;
      const l = 2 * i + 1, r = 2 * i + 2 ;
      if (l < n && this.compare(this.items[l], this.items[best]) < 0) best = l ;
      if (r < n && this.compare(this.items[r], this.items[best]) < 0) best = r ;
      if (best === i) break ;
      [this.items[i], this.items[best]] = [this.items[best], this.items[i]] ;
      i = best ;
    }
  }
}

// Compare tasks by urgency, then by earliest deadline, then by arrival order
const taskHeap = new CustomHeap((a, b) => {
  if (a.urgency !== b.urgency) return a.urgency - b.urgency ;
  if (a.deadline !== b.deadline) return a.deadline - b.deadline ;
  return a.arrived - b.arrived ;
}) ;

//---------------- Complexities -----------------
// BINARY HEAP-BASED PRIORITY QUEUE:
//   enqueue     O(log n)
//   dequeue     O(log n)
//   peek        O(1)
//   isEmpty     O(1)
//   size        O(1)
//   buildHeap   O(n)   (Floyd's heapify, better than n × O(log n))
//   space       O(n)
//
// Alternatives:
//   Sorted array:    enqueue O(n), dequeue O(n) with shift / O(1) with head index, peek O(1)
//   Unsorted array:  enqueue O(1), dequeue O(n), peek O(n)
//   Sorted linked list: enqueue O(n), dequeue O(1), peek O(1)
//   Binary search tree: O(log n) average if balanced, O(n) worst
//   Fibonacci heap: enqueue O(1), dequeue O(log n) amortized — theoretical, rarely used
//   Bucket queue (integer priorities): O(1) enqueue, O(1) dequeue — when priority range is small

//---------------- Classic Applications -----------------

// 1. Dijkstra's shortest path — min-priority queue by distance
//    O((V + E) log V) with binary heap
function dijkstra(graph, start) {
  const dist = {} ;
  const pq = new PriorityQueue() ;
  for (const node of Object.keys(graph)) dist[node] = Infinity ;
  dist[start] = 0 ;
  pq.enqueue(start, 0) ;

  while (!pq.isEmpty()) {
    const u = pq.dequeue() ;
    const d = dist[u] ;
    // Lazy deletion: skip stale entries
    // (In this simple version, we re-relax; for efficiency, store distance in PQ)
    for (const [v, w] of graph[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w ;
        pq.enqueue(v, dist[v]) ;
      }
    }
  }
  return dist ;
}
const graph = {
  A: [["B", 1], ["C", 4]],
  B: [["C", 2], ["D", 5]],
  C: [["D", 1]],
  D: [],
} ;
console.log(dijkstra(graph, "A")) ; // { A: 0, B: 1, C: 3, D: 4 }

// 2. A* search — priority = f(n) = g(n) + h(n)
//    Uses a min-priority queue of open nodes

// 3. Huffman coding — build a tree by repeatedly merging two lowest-frequency nodes
function huffman(frequencies) {
  const pq = new PriorityQueue() ;
  for (const [char, freq] of Object.entries(frequencies)) {
    pq.enqueue({ char, freq, left: null, right: null }, freq) ;
  }
  while (pq.size() > 1) {
    const a = pq.dequeue() ;
    const b = pq.dequeue() ;
    const merged = { char: null, freq: a.freq + b.freq, left: a, right: b } ;
    pq.enqueue(merged, merged.freq) ;
  }
  return pq.dequeue() ;   // root of the Huffman tree
}
const huffmanRoot = huffman({ a: 5, b: 9, c: 12, d: 13, e: 16, f: 45 }) ;
console.log(huffmanRoot.freq) ;  // 100

// 4. K largest / K smallest elements — O(n log k)
function kLargest(nums, k) {
  const minHeap = new MinHeap() ;
  for (const n of nums) {
    minHeap.push(n) ;
    if (minHeap.size() > k) minHeap.pop() ;  // keep only k largest
  }
  return minHeap.heap ;  // unordered k largest
}
console.log(kLargest([3, 1, 4, 1, 5, 9, 2, 6], 3)) ; // [4, 5, 9] (unordered)

// 5. Merge k sorted lists — O(N log k) where N = total elements
function mergeKLists(lists) {
  const pq = new PriorityQueue() ;
  for (let i = 0; i < lists.length; i++) {
    if (lists[i].length) pq.enqueue({ list: i, idx: 0, val: lists[i][0] }, lists[i][0]) ;
  }
  const result = [] ;
  while (!pq.isEmpty()) {
    const { list, idx, val } = pq.dequeue() ;
    result.push(val) ;
    const nextIdx = idx + 1 ;
    if (nextIdx < lists[list].length) {
      pq.enqueue({ list, idx: nextIdx, val: lists[list][nextIdx] }, lists[list][nextIdx]) ;
    }
  }
  return result ;
}
console.log(mergeKLists([[1, 4, 5], [1, 3, 4], [2, 6]])) ; // [1, 1, 2, 3, 4, 4, 5, 6]

// 6. Task scheduler (with cooldown) — uses a max-priority queue by frequency
function leastInterval(tasks, n) {
  const freq = {} ;
  for (const t of tasks) freq[t] = (freq[t] || 0) + 1 ;
  const maxPQ = new MaxPriorityQueue() ;
  for (const f of Object.values(freq)) maxPQ.enqueue(f, f) ;
  let time = 0 ;
  while (!maxPQ.isEmpty()) {
    const batch = [] ;
    let executed = 0 ;
    for (let i = 0; i <= n && !maxPQ.isEmpty(); i++) {
      const task = maxPQ.dequeue() ;
      if (task - 1 > 0) batch.push(task - 1) ;
      executed++ ;
    }
    time += executed ;
    if (batch.length) {
      for (const remaining of batch) maxPQ.enqueue(remaining, remaining) ;
      time += n + 1 - executed ;  // idle to fill cooldown
    }
  }
  return time ;
}
console.log(leastInterval(["A", "A", "A", "B", "B", "B"], 2)) ; // 8

// 7. Sliding window median — two heaps (max-heap for left, min-heap for right)
//    O(n log k) — advanced but classic

// 8. Top K frequent elements — hash map + min-heap of size k
function topKFrequent(nums, k) {
  const freq = new Map() ;
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1) ;
  const pq = new PriorityQueue() ;
  for (const [num, count] of freq) {
    pq.enqueue(num, count) ;
    if (pq.size() > k) pq.dequeue() ;  // keep top k
  }
  const result = [] ;
  while (!pq.isEmpty()) result.push(pq.dequeue()) ;
  return result ;
}
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)) ; // [3, 2] (or [2, 3])

//---------------- The Two-Heap Pattern -----------------
// Classic pattern: two priority queues to track median, balance, etc.
// Max-heap (small half) and min-heap (large half), sizes differ by at most 1

class MedianFinder {
  constructor() {
    this.low = new MaxPriorityQueue() ;   // max-heap: lower half
    this.high = new PriorityQueue() ;     // min-heap: upper half
  }

  addNum(num) {                           // O(log n)
    this.low.enqueue(num, num) ;
    // Ensure low's max <= high's min
    if (this.low.size() && this.high.size() &&
        this.low.peek() > this.high.peek()) {
      const lowMax = this.low.dequeue() ;
      const highMin = this.high.dequeue() ;
      this.low.enqueue(highMin, highMin) ;
      this.high.enqueue(lowMax, lowMax) ;
    }
    // Balance sizes: low can be at most 1 bigger than high
    if (this.low.size() > this.high.size() + 1) {
      const val = this.low.dequeue() ;
      this.high.enqueue(val, val) ;
    } else if (this.high.size() > this.low.size()) {
      const val = this.high.dequeue() ;
      this.low.enqueue(val, val) ;
    }
  }

  findMedian() {                          // O(1)
    if (this.low.size() === this.high.size()) {
      return (this.low.peek() + this.high.peek()) / 2 ;
    }
    return this.low.peek() ;
  }
}

const mf = new MedianFinder() ;
mf.addNum(1) ; mf.addNum(2) ;
console.log(mf.findMedian()) ; // 1.5
mf.addNum(3) ;
console.log(mf.findMedian()) ; // 2

//---------------- Indexed Priority Queue (decrease-key) -----------------
// Standard heaps don't support O(log n) "update priority of an existing item"
// Needed for efficient Dijkstra (decrease-key). Add a position map: item -> heap index
// This is advanced — implement when O(log n) decrease-key is needed

class IndexedMinHeap {
  constructor() {
    this.items = [] ;       // heap array
    this.pos = new Map() ;  // item -> index
  }

  has(item) { return this.pos.has(item) ; }

  pushOrDecrease(item, priority) {  // O(log n)
    if (this.pos.has(item)) {
      const i = this.pos.get(item) ;
      if (priority < this.items[i].priority) {
        this.items[i].priority = priority ;
        this._siftUp(i) ;
      }
      return ;
    }
    this.items.push({ item, priority }) ;
    this.pos.set(item, this.items.length - 1) ;
    this._siftUp(this.items.length - 1) ;
  }

  pop() {  // O(log n)
    if (this.items.length === 0) return undefined ;
    const top = this.items[0] ;
    const last = this.items.pop() ;
    this.pos.delete(top.item) ;
    if (this.items.length) {
      this.items[0] = last ;
      this.pos.set(last.item, 0) ;
      this._siftDown(0) ;
    }
    return top ;
  }

  _swap(i, j) {
    [this.items[i], this.items[j]] = [this.items[j], this.items[i]] ;
    this.pos.set(this.items[i].item, i) ;
    this.pos.set(this.items[j].item, j) ;
  }

  _siftUp(i) {
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (this.items[p].priority <= this.items[i].priority) break ;
      this._swap(p, i) ;
      i = p ;
    }
  }

  _siftDown(i) {
    const n = this.items.length ;
    while (true) {
      let best = i ;
      const l = 2 * i + 1, r = 2 * i + 2 ;
      if (l < n && this.items[l].priority < this.items[best].priority) best = l ;
      if (r < n && this.items[r].priority < this.items[best].priority) best = r ;
      if (best === i) break ;
      this._swap(i, best) ;
      i = best ;
    }
  }

  isEmpty() { return this.items.length === 0 ; }
  peek() { return this.items.length ? this.items[0] : undefined ; }
}

// Efficient Dijkstra with indexed heap (no lazy deletion):
function dijkstraIndexed(graph, start) {
  const dist = new Map() ;
  const heap = new IndexedMinHeap() ;
  for (const node of Object.keys(graph)) dist.set(node, Infinity) ;
  dist.set(start, 0) ;
  heap.pushOrDecrease(start, 0) ;

  while (!heap.isEmpty()) {
    const { item: u } = heap.pop() ;
    for (const [v, w] of graph[u]) {
      if (dist.get(u) + w < dist.get(v)) {
        dist.set(v, dist.get(u) + w) ;
        heap.pushOrDecrease(v, dist.get(v)) ;
      }
    }
  }
  return Object.fromEntries(dist) ;
}

//---------------- Bucket Queue (integer-priority fast path) -----------------
// When priorities are small non-negative integers, a bucket queue gives O(1) amortized
// Array of buckets indexed by priority; no heap needed
// Used in Dial's algorithm (Dijkstra with small integer weights)

class BucketQueue {
  constructor(maxPriority) {
    this.maxPriority = maxPriority ;
    this.buckets = Array.from({ length: maxPriority + 1 }, () => []) ;
    this.current = 0 ;
    this.count = 0 ;
  }

  enqueue(item, priority) {             // O(1)
    this.buckets[priority].push(item) ;
    this.count++ ;
    if (priority < this.current) this.current = priority ;
  }

  dequeue() {                           // O(1) amortized
    if (this.count === 0) return undefined ;
    while (this.current <= this.maxPriority && this.buckets[this.current].length === 0) {
      this.current++ ;
    }
    const item = this.buckets[this.current].pop() ;
    this.count-- ;
    return item ;
  }

  isEmpty() { return this.count === 0 ; }
}
const bq = new BucketQueue(10) ;
bq.enqueue("low", 8) ; bq.enqueue("high", 2) ; bq.enqueue("mid", 5) ;
console.log(bq.dequeue()) ; // "high"
console.log(bq.dequeue()) ; // "mid"
console.log(bq.dequeue()) ; // "low"

//---------------- Complexity Summary -----------------
// IMPLEMENTATION        | ENQUEUE       | DEQUEUE       | PEEK  | NOTES
// ----------------------|---------------|---------------|-------|--------------------
// Binary heap (min)     | O(log n)      | O(log n)      | O(1)  | Standard, best general
// Sorted array          | O(n)          | O(n) shift    | O(1)  | Use head index for dequeue
// Sorted array + head   | O(n)          | O(1) amortized| O(1)  | Memory grows unless compacted
// Unsorted array        | O(1)          | O(n)          | O(n)  | Only if dequeue is rare
// Sorted linked list    | O(n)          | O(1)          | O(1)  | No random access
// BST (balanced)        | O(log n)      | O(log n)      | O(log n) | Allows delete/update
// Fibonacci heap        | O(1) amortized| O(log n) amort.| O(1)  | Theoretical, complex
// Bucket queue          | O(1)          | O(1) amortized| O(1)  | Small integer priorities only
// Indexed heap          | O(log n)      | O(log n)      | O(1)  | Supports decrease-key

//---------------- Common Pitfalls -----------------
// 1. Using a SORTED ARRAY as a priority queue — enqueue O(n), dequeue O(n) with shift
// 2. Using shift() on a heap-backed array — never; heap pop is O(log n) with swap
// 3. Forgetting to sift UP after push -> heap property violated -> wrong pop order
// 4. Forgetting to sift DOWN after pop -> same problem
// 5. Using `this.compare` inconsistently — must be negative for "a comes before b"
// 6. Min-heap vs max-heap: flip comparator, don't rewrite the heap
// 7. Stability: equal priorities come out in heap order, NOT insertion order
//    -> store (priority, order, item) to get stable FIFO among ties
// 8. Storing objects without a comparator -> JS coerces to "[object Object]" -> NaN -> wrong
// 9. Dijkstra with lazy deletion: enqueue duplicates, skip stale entries when popping
// 10. Dijkstra without lazy deletion: use indexed heap with decrease-key
// 11. Heap build: n × push is O(n log n); Floyd's heapify is O(n)
// 12. `peek()` on empty heap -> undefined; guard with isEmpty()
// 13. Mutating the priority of an item already in the heap without re-heapifying
// 14. Comparing with `===` on objects — use compare(a, b) for ordering
// 15. Infinity priorities: handle specially if comparing with arithmetic
// 16. Overflow: priority arithmetic (e.g., f = g + h) can exceed Number.MAX_SAFE_INTEGER
// 17. Memory: lazy-deletion Dijkstra can enqueue O(E) entries; fine for sparse graphs
// 18. Bucket queue: negative or huge priorities won't fit — use offset or heap
// 19. Priority queue is not a FIFO queue — don't assume arrival order matters
// 20. Custom comparator must be consistent (transitive, antisymmetric) or heap breaks

//---------------- When to Use Priority Queues in JS -----------------
// 1. Shortest path / graph algorithms — Dijkstra, A*, Prim's MST
// 2. Task/event scheduling — by deadline, urgency, or cost
// 3. K largest/smallest — keep only top k with a bounded heap
// 4. Merge k sorted lists/streams — O(N log k)
// 5. Huffman coding — compression
// 6. Load balancing — pick least-loaded worker
// 7. Bandwidth management — QoS packet scheduling
// 8. OS process scheduling — priority-based CPU scheduling
// 9. Event simulation — process events in chronological order
// 10. Sliding window median — two-heap pattern
// 11. Best-first search — AI/game tree search
// 12. Rate limiting — schedule retries by earliest time
// 13. Cache eviction — priority-based eviction (not LRU)
// 14. Top-K frequent elements — hash map + bounded heap
// 15. Any "get the min/max repeatedly" system