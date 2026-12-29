//----------------------------------------------------------------------------------------------
//-------------------------- Heaps in JavaScript -----------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Heaps =========================================

// A heap is a COMPLETE BINARY TREE with the HEAP PROPERTY
// It is a TREE conceptually, but stored in an ARRAY for efficiency
// Two heap properties:
//   MIN-HEAP: parent <= children  (root is the MINIMUM)
//   MAX-HEAP: parent >= children  (root is the MAXIMUM)
// The heap property is LOCAL (parent vs children), NOT global sorting
// A heap is NOT sorted — only the root is guaranteed to be the min/max
// Heaps are NOT suitable for searching arbitrary values (O(n))
// Heaps give O(1) peek and O(log n) insert/remove — perfect for priority queues
// The binary heap is the standard implementation of a PRIORITY QUEUE
// Other heap variants: Fibonacci heap, Binomial heap, Pairing heap (theoretical/advanced)

//---------------- Complete Binary Tree -----------------
// A COMPLETE binary tree: every level is fully filled except possibly the last,
// and the last level fills LEFT to RIGHT
// This shape property is why a heap fits perfectly in a contiguous array
// No pointers needed — index math navigates the tree

// Index math (0-based array):
//   root          = 0
//   parent(i)     = Math.floor((i - 1) / 2)
//   leftChild(i)  = 2 * i + 1
//   rightChild(i) = 2 * i + 2
//   last non-leaf = Math.floor(n / 2) - 1
//   leaf nodes    = indices from Math.floor(n / 2) to n - 1

// Example: array [1, 3, 6, 5, 9, 8] represents:
//            1
//          /   \
//         3     6
//        / \   /
//       5   9 8
// parent(4) = floor((4-1)/2) = 1 (value 3) ✓
// left(1) = 3 (value 5) ✓   right(1) = 4 (value 9) ✓

//---------------- Why an Array Works -----------------
// Because the tree is COMPLETE, nodes fill indices 0, 1, 2, ... with no gaps
// Array gives:
//   - O(1) index access (no pointer chasing)
//   - Excellent cache locality (contiguous memory)
//   - No object overhead per node (no left/right pointers)
//   - Simple index math replaces pointer navigation
// This is why heaps are FAST in practice — cache-friendly + no allocation per node

//---------------- Min-Heap Implementation -----------------
class MinHeap {
  constructor(compare = (a, b) => a - b) {
    this.heap = [] ;
    this.compare = compare ;   // negative if a should come before b (higher priority)
  }

  // size() — O(1)
  size() {
    return this.heap.length ;
  }

  // isEmpty() — O(1)
  isEmpty() {
    return this.heap.length === 0 ;
  }

  // peek() — O(1): root is always the minimum
  peek() {
    return this.heap.length ? this.heap[0] : undefined ;
  }

  // push(val) — O(log n): append, then sift up
  push(val) {
    this.heap.push(val) ;
    this._siftUp(this.heap.length - 1) ;
    return this ;
  }

  // pop() — O(log n): remove root, move last to root, sift down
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

  // replaceRoot(val) — O(log n): pop root + push val in one sift-down (faster than pop+push)
  replaceRoot(val) {
    if (this.heap.length === 0) {
      this.heap.push(val) ;
      return ;
    }
    const top = this.heap[0] ;
    this.heap[0] = val ;
    this._siftDown(0) ;
    return top ;
  }

  // _siftUp(i) — bubble element up until parent <= element
  _siftUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2) ;
      if (this.compare(this.heap[parent], this.heap[i]) <= 0) break ;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]] ;
      i = parent ;
    }
  }

  // _siftDown(i) — bubble element down until children >= element
  _siftDown(i) {
    const n = this.heap.length ;
    while (true) {
      let smallest = i ;
      const left = 2 * i + 1 ;
      const right = 2 * i + 2 ;
      if (left < n && this.compare(this.heap[left], this.heap[smallest]) < 0) smallest = left ;
      if (right < n && this.compare(this.heap[right], this.heap[smallest]) < 0) smallest = right ;
      if (smallest === i) break ;
      [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]] ;
      i = smallest ;
    }
  }

  // remove(val) — O(n) find + O(log n) remove (not typical for heaps, but possible)
  remove(val) {
    const i = this.heap.indexOf(val) ;
    if (i === -1) return false ;
    const last = this.heap.pop() ;
    if (i < this.heap.length) {
      this.heap[i] = last ;
      this._siftUp(i) ;
      this._siftDown(i) ;
    }
    return true ;
  }

  // build from array in O(n) via Floyd's heapify — NOT O(n log n)
  static fromArray(arr, compare = (a, b) => a - b) {
    const heap = new MinHeap(compare) ;
    heap.heap = [...arr] ;
    for (let i = Math.floor(heap.heap.length / 2) - 1; i >= 0; i--) {
      heap._siftDown(i) ;
    }
    return heap ;
  }

  // toArray() — O(n) copy, NOT sorted
  toArray() {
    return [...this.heap] ;
  }

  // heapSort — O(n log n) time, O(n) space (non-mutating version)
  sorted() {
    const copy = new MinHeap(this.compare) ;
    copy.heap = [...this.heap] ;
    const result = [] ;
    while (copy.heap.length) result.push(copy.pop()) ;
    return result ;
  }
}

// Usage
const mh = new MinHeap() ;
mh.push(5).push(1).push(3).push(8).push(2) ;
console.log(mh.peek()) ;       // 1
console.log(mh.size()) ;       // 5
console.log(mh.pop()) ;        // 1
console.log(mh.pop()) ;        // 2
console.log(mh.toArray()) ;    // [3, 5, 8] (heap order, not sorted)
console.log(mh.sorted()) ;     // [3, 5, 8] (fully sorted copy)

//---------------- Max-Heap via Comparator -----------------
// Same MinHeap class, flipped comparator — no new class needed
const maxHeap = new MinHeap((a, b) => b - a) ;
maxHeap.push(5).push(1).push(3).push(8) ;
console.log(maxHeap.peek()) ;  // 8
console.log(maxHeap.pop()) ;   // 8
console.log(maxHeap.pop()) ;   // 5

//---------------- Heapify: O(n) Build -----------------
// Building a heap from n elements:
//   Option A: n × push = O(n log n)
//   Option B: Floyd's heapify = O(n) — sift down from last non-leaf to root
// Why O(n)? Most nodes are near the leaves and sift down very little.
// Sum over all levels: n/2 + n/4 + n/8 + ... = O(n)
// The last non-leaf node is at index Math.floor(n/2) - 1

// O(n) heapify from array
function heapify(arr, compare = (a, b) => a - b) {
  const heap = new MinHeap(compare) ;
  heap.heap = [...arr] ;
  for (let i = Math.floor(heap.heap.length / 2) - 1; i >= 0; i--) {
    heap._siftDown(i) ;
  }
  return heap ;
}

const heap = heapify([9, 4, 7, 1, 8, 2, 6, 3, 5]) ;
console.log(heap.peek()) ;  // 1

//---------------- Heap Sort -----------------
// Classic O(n log n) sort using a max-heap, in-place
// 1. Build a max-heap from the array — O(n)
// 2. Repeatedly swap root with last, shrink heap, sift down — O(n log n)
// Result: sorted ASCENDING in the original array

function heapSort(arr) {
  const n = arr.length ;

  // Build max-heap in place — O(n)
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDownMax(arr, i, n) ;
  }

  // Extract elements from largest to smallest — O(n log n)
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]] ;  // move max to end
    siftDownMax(arr, 0, end) ;                  // restore heap on [0, end)
  }
  return arr ;
}

function siftDownMax(arr, i, size) {
  while (true) {
    let largest = i ;
    const left = 2 * i + 1 ;
    const right = 2 * i + 2 ;
    if (left < size && arr[left] > arr[largest]) largest = left ;
    if (right < size && arr[right] > arr[largest]) largest = right ;
    if (largest === i) break ;
    [arr[i], arr[largest]] = [arr[largest], arr[i]] ;
    i = largest ;
  }
}

console.log(heapSort([9, 4, 7, 1, 8, 2, 6, 3, 5])) ;
// [1, 2, 3, 4, 5, 6, 7, 8, 9]

// Heap sort characteristics:
//   Time:  O(n log n) WORST CASE (guaranteed — unlike quick sort)
//   Space: O(1) extra (in-place)
//   Stable: NO (swaps break relative order of equal elements)
//   Cache:  good (array-based), but worse than quick sort due to random jumps
//   Comparison: not adaptive (always O(n log n), even on sorted input)

//---------------- Heap vs Other Structures -----------------
// HEAP vs BST:
//   Heap:  O(1) peek min/max, O(log n) insert/delete, NO arbitrary search, NO sorted iteration
//   BST:   O(log n) search/insert/delete, sorted iteration, O(log n) min/max
//   Use heap when you only need min/max repeatedly; use BST when you need search/range/order
//
// HEAP vs SORTED ARRAY:
//   Heap:  O(log n) insert, O(1) peek, O(log n) delete
//   Sorted: O(n) insert (shift), O(1) peek, O(n) delete (shift)
//   Heap wins for dynamic inserts; sorted array wins for static data
//
// HEAP vs PRIORITY QUEUE:
//   Heap = the DATA STRUCTURE (complete binary tree + heap property)
//   Priority Queue = the ABSTRACT DATA TYPE (ordered by priority)
//   A binary heap is the most common IMPLEMENTATION of a priority queue
//   Not every priority queue uses a heap (could be sorted list, Fibonacci heap, etc.)

//---------------- Indexed Heap (decrease-key support) -----------------
// Standard binary heap has no O(log n) "update priority of existing item"
// Add a Map from item -> heap index to support decrease-key
// Needed for efficient Dijkstra without lazy deletion

class IndexedMinHeap {
  constructor(compare = (a, b) => a.priority - b.priority) {
    this.items = [] ;
    this.pos = new Map() ;   // item -> index
    this.compare = compare ;
  }

  has(item) { return this.pos.has(item) ; }
  isEmpty() { return this.items.length === 0 ; }
  peek() { return this.items.length ? this.items[0] : undefined ; }

  // Insert or decrease priority — O(log n)
  pushOrDecrease(item, priority) {
    if (this.pos.has(item)) {
      const i = this.pos.get(item) ;
      if (priority < this.items[i].priority) {
        this.items[i].priority = priority ;
        this._siftUp(i) ;
      }
      return ;
    }
    const entry = { item, priority } ;
    this.items.push(entry) ;
    this.pos.set(item, this.items.length - 1) ;
    this._siftUp(this.items.length - 1) ;
  }

  pop() {   // O(log n)
    if (this.items.length === 0) return undefined ;
    const top = this.items[0] ;
    const last = this.items.pop() ;
    this.pos.delete(top.item) ;
    if (this.items.length > 0) {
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
      const p = Math.floor((i - 1) / 2) ;
      if (this.compare(this.items[p], this.items[i]) <= 0) break ;
      this._swap(p, i) ;
      i = p ;
    }
  }

  _siftDown(i) {
    const n = this.items.length ;
    while (true) {
      let best = i ;
      const l = 2 * i + 1, r = 2 * i + 2 ;
      if (l < n && this.compare(this.items[l], this.items[best]) < 0) best = l ;
      if (r < n && this.compare(this.items[r], this.items[best]) < 0) best = r ;
      if (best === i) break ;
      this._swap(i, best) ;
      i = best ;
    }
  }
}

//---------------- Classic Heap Problems -----------------

// 1. K largest elements — min-heap of size k, O(n log k)
function kLargest(nums, k) {
  const heap = new MinHeap() ;
  for (const n of nums) {
    if (heap.size() < k) {
      heap.push(n) ;
    } else if (n > heap.peek()) {
      heap.replaceRoot(n) ;    // faster than pop + push
    }
  }
  return heap.toArray() ;     // unordered k largest
}
console.log(kLargest([3, 1, 4, 1, 5, 9, 2, 6], 3)) ; // [4, 5, 9] (unordered)

// 2. K smallest elements — max-heap of size k, O(n log k)
function kSmallest(nums, k) {
  const maxHeap = new MinHeap((a, b) => b - a) ;
  for (const n of nums) {
    if (maxHeap.size() < k) {
      maxHeap.push(n) ;
    } else if (n < maxHeap.peek()) {
      maxHeap.replaceRoot(n) ;
    }
  }
  return maxHeap.toArray() ;
}
console.log(kSmallest([3, 1, 4, 1, 5, 9, 2, 6], 3)) ; // [1, 1, 2]

// 3. Kth largest — O(n log k) with a min-heap of size k
function kthLargest(nums, k) {
  const heap = new MinHeap() ;
  for (const n of nums) {
    heap.push(n) ;
    if (heap.size() > k) heap.pop() ;
  }
  return heap.peek() ;
}
console.log(kthLargest([3, 2, 1, 5, 6, 4], 2)) ; // 5

// 4. Merge k sorted arrays/lists — O(N log k)
function mergeKSorted(arrays) {
  const heap = new MinHeap((a, b) => a.val - b.val) ;
  for (let i = 0; i < arrays.length; i++) {
    if (arrays[i].length) {
      heap.push({ val: arrays[i][0], arr: i, idx: 0 }) ;
    }
  }
  const result = [] ;
  while (!heap.isEmpty()) {
    const { val, arr, idx } = heap.pop() ;
    result.push(val) ;
    if (idx + 1 < arrays[arr].length) {
      heap.push({ val: arrays[arr][idx + 1], arr, idx: idx + 1 }) ;
    }
  }
  return result ;
}
console.log(mergeKSorted([[1, 4, 5], [1, 3, 4], [2, 6]])) ;
// [1, 1, 2, 3, 4, 4, 5, 6]

// 5. Find median from a data stream — two heaps (max-heap low + min-heap high)
class MedianFinder {
  constructor() {
    this.low = new MinHeap((a, b) => b - a) ;  // max-heap: smaller half
    this.high = new MinHeap() ;                 // min-heap: larger half
  }

  addNum(num) {   // O(log n)
    if (this.low.isEmpty() || num <= this.low.peek()) this.low.push(num) ;
    else this.high.push(num) ;
    // Rebalance: low.size() >= high.size(), diff at most 1
    if (this.low.size() > this.high.size() + 1) {
      this.high.push(this.low.pop()) ;
    } else if (this.high.size() > this.low.size()) {
      this.low.push(this.high.pop()) ;
    }
  }

  findMedian() {  // O(1)
    if (this.low.size() === this.high.size()) {
      return (this.low.peek() + this.high.peek()) / 2 ;
    }
    return this.low.peek() ;
  }
}

const mf = new MedianFinder() ;
mf.addNum(1) ; mf.addNum(2) ;
console.log(mf.findMedian()) ;  // 1.5
mf.addNum(3) ;
console.log(mf.findMedian()) ;  // 2

// 6. Top K frequent elements — hash map + min-heap, O(n log k)
function topKFrequent(nums, k) {
  const freq = new Map() ;
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1) ;

  const heap = new MinHeap((a, b) => a.count - b.count) ;
  for (const [num, count] of freq) {
    heap.push({ num, count }) ;
    if (heap.size() > k) heap.pop() ;
  }
  return heap.toArray().map(e => e.num) ;
}
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)) ; // [2, 1] or [1, 2]

// 7. Reorganize string — max-heap by frequency, O(n log 26) = O(n)
function reorganizeString(s) {
  const freq = new Map() ;
  for (const ch of s) freq.set(ch, (freq.get(ch) || 0) + 1) ;

  const maxHeap = new MinHeap((a, b) => b.count - a.count) ;
  for (const [ch, count] of freq) maxHeap.push({ ch, count }) ;

  const result = [] ;
  let prev = null ;
  while (!maxHeap.isEmpty()) {
    const curr = maxHeap.pop() ;
    result.push(curr.ch) ;
    curr.count-- ;
    if (prev && prev.count > 0) maxHeap.push(prev) ;
    prev = curr ;
  }
  return result.length === s.length ? result.join("") : "" ;
}
console.log(reorganizeString("aab")) ; // "aba"

// 8. Connect ropes with minimum cost — min-heap, O(n log n)
// Repeatedly combine two smallest ropes; cost = sum of combined lengths
function connectRopes(ropes) {
  const heap = MinHeap.fromArray(ropes) ;
  let total = 0 ;
  while (heap.size() > 1) {
    const a = heap.pop() ;
    const b = heap.pop() ;
    const combined = a + b ;
    total += combined ;
    heap.push(combined) ;
  }
  return total ;
}
console.log(connectRopes([4, 3, 2, 6])) ; // 29

// 9. Sliding window median — two heaps, O(n log k)
// (Advanced — needs lazy deletion of outgoing elements)

// 10. Dijkstra with heap — O((V + E) log V)
function dijkstra(graph, start) {
  const dist = {} ;
  for (const node of Object.keys(graph)) dist[node] = Infinity ;
  dist[start] = 0 ;
  const heap = new MinHeap((a, b) => a.d - b.d) ;
  heap.push({ node: start, d: 0 }) ;

  while (!heap.isEmpty()) {
    const { node: u, d } = heap.pop() ;
    if (d > dist[u]) continue ;    // lazy deletion: skip stale entry
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w ;
        heap.push({ node: v, d: dist[v] }) ;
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

// 11. Task scheduler / least interval — max-heap by frequency
function leastInterval(tasks, n) {
  const freq = new Map() ;
  for (const t of tasks) freq.set(t, (freq.get(t) || 0) + 1) ;
  const maxHeap = new MinHeap((a, b) => b - a) ;
  for (const count of freq.values()) maxHeap.push(count) ;

  let time = 0 ;
  while (!maxHeap.isEmpty()) {
    const cooldown = [] ;
    let executed = 0 ;
    for (let i = 0; i <= n && !maxHeap.isEmpty(); i++) {
      const count = maxHeap.pop() ;
      if (count - 1 > 0) cooldown.push(count - 1) ;
      executed++ ;
    }
    time += executed ;
    for (const remaining of cooldown) maxHeap.push(remaining) ;
    if (!maxHeap.isEmpty()) time += n + 1 - executed ;
  }
  return time ;
}
console.log(leastInterval(["A", "A", "A", "B", "B", "B"], 2)) ; // 8

// 12. Verify heap property — O(n) validation
function isMinHeap(arr) {
  for (let i = 0; i < Math.floor(arr.length / 2); i++) {
    const left = 2 * i + 1 ;
    const right = 2 * i + 2 ;
    if (left < arr.length && arr[i] > arr[left]) return false ;
    if (right < arr.length && arr[i] > arr[right]) return false ;
  }
  return true ;
}
console.log(isMinHeap([1, 3, 6, 5, 9, 8])) ; // true
console.log(isMinHeap([1, 5, 3])) ;           // false

//---------------- Heap Variants (conceptual) -----------------
// BINARY HEAP:        parent has at most 2 children (the standard)
// BINOMIAL HEAP:      forest of binomial trees, merge O(log n) amortized
// FIBONACCI HEAP:     O(1) amortized insert/decrease-key, O(log n) delete
//                     — theoretical star, rarely implemented in JS
// PAIRING HEAP:       simpler Fibonacci alternative, good practical performance
// D-ARY HEAP:         each node has up to d children; d=4 trades insert/delete speed
//                     — better cache performance, used in some databases
// INDEXED HEAP:       binary heap + position map, supports decrease-key O(log n)
// SKEW HEAP /         functional heaps, merge O(log n) amortized, used in functional languages
// LEFTIST HEAP:
// BUCKET QUEUE:       not a heap, but O(1) when priorities are small integers

//---------------- Complexity Summary -----------------
// BINARY HEAP:
//   peek()          O(1)
//   push()          O(log n)
//   pop()           O(log n)
//   replaceRoot()   O(log n)  (faster than pop+push)
//   build (heapify) O(n)      (Floyd's algorithm)
//   search(x)       O(n)      (not what heaps are for)
//   remove(x)       O(n) find + O(log n) remove
//   heapSort()      O(n log n) time, O(1) space (in-place)
//   space           O(n)
//
// HEIGHT of a binary heap with n nodes = Math.floor(log₂ n)
// -> This is why operations are O(log n)

//---------------- Heap vs Priority Queue (clarification) -----------------
// HEAP          = data structure (complete binary tree + heap property)
// PRIORITY QUEUE = abstract data type (elements ordered by priority)
// A binary heap is the DEFAULT implementation of a priority queue
// But the terms are often used interchangeably in practice
// "Min-heap" = "min-priority queue" conceptually (smallest priority first)
// "Max-heap" = "max-priority queue" conceptually (largest priority first)

//---------------- Common Pitfalls -----------------
// 1. Using a heap to SEARCH for arbitrary values — O(n), not O(log n)
// 2. Assuming a heap array is SORTED — it is not; only root is guaranteed min/max
// 3. Confusing MIN-heap and MAX-heap — flip the comparator, don't rewrite the heap
// 4. Wrong index math: parent = floor((i-1)/2), left = 2i+1, right = 2i+2 (0-based)
// 5. Forgetting to sift UP after push -> heap property violated
// 6. Forgetting to sift DOWN after pop -> heap property violated
// 7. Building a heap with n × push (O(n log n)) instead of Floyd's heapify (O(n))
// 8. Using pop() then push() instead of replaceRoot() — twice the work
// 9. Comparator returning wrong sign: negative = first arg has higher priority
// 10. Comparator inconsistency (not transitive/antisymmetric) -> heap breaks silently
// 11. Heap is NOT stable — equal values can come out in any order
// 12. Removing from the middle: must sift UP AND DOWN after replacing with last element
// 13. `peek()` on empty heap -> undefined; always guard with isEmpty()
// 14. Confusing heap height (O(log n)) with tree height (could be O(n) if degenerate)
// 15. In heap sort: shrinking the heap size must be tracked separately from arr.length
// 16. D-ary heap index math differs: parent = floor((i-1)/d), children = d*i+1 .. d*i+d
// 17. Indexed heap: forgetting to update position map on every swap
// 18. Lazy deletion in Dijkstra: stale entries must be skipped with `if (d > dist[u]) continue`
// 19. Heap is not a BST — left child is NOT < parent < right child (only parent vs children)
// 20. Mutating an element in-place inside the heap without re-sifting breaks the invariant

//---------------- When to Use Heaps in JS -----------------
// 1. Priority queues — the primary use case
// 2. Dijkstra / A* / Prim's / best-first search
// 3. K largest / K smallest / Kth largest — O(n log k)
// 4. Merge K sorted lists — O(N log k)
// 5. Median from a stream — two heaps
// 6. Top K frequent elements — hash map + bounded heap
// 7. Task scheduling — by priority or deadline
// 8. Huffman coding — compression
// 9. Event simulation — chronological order
// 10. Heap sort — O(n log n) worst case, in-place
// 11. Connect ropes / optimal merge — greedy with min-heap
// 12. Reorganize string / rearrange with no adjacent duplicates
// 13. Sliding window median / max — two heaps
// 14. Bandwidth/load management — pick min-loaded worker
// 15. Any "repeatedly get the min/max" system