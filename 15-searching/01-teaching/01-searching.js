//----------------------------------------------------------------------------------------------
//-------------------------- Searching in JavaScript --------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. WHAT IS SEARCHING =========================================

// Searching is the process of finding the LOCATION (index/key) or EXISTENCE of a target
// element within a collection (array, list, tree, hash table, graph, file, database).
//
// Formally: given a collection C and a target key K, find an element x in C such that
//   x == K  (or x.key == K), and return its position — or report NOT FOUND.
//
// Searching is the DUAL of sorting:
//   - Sorting arranges data so it can be searched efficiently.
//   - Searching retrieves data; many search structures (BST, B-tree) are maintained sorted.
//
// A search can return:
//   - an INDEX (array position)
//   - a REFERENCE / NODE (object, pointer)
//   - a BOOLEAN (exists / not exists)
//   - a VALUE (associated data — e.g., value for a key in a map)
//   - ALL MATCHES (find all occurrences)
//   - a POSITION/RANGE (first, last, lower_bound, upper_bound)
//
// Searching is one of the most fundamental operations in computer science — every
// dictionary lookup, database query, autocomplete, spell check, and file search is a search.


//============= 2. WHY IS SEARCHING NECESSARY =========================================

// Searching is a FOUNDATIONAL operation that powers almost every algorithm and system:
//
// 1.  LOOKUP / RETRIEVAL      — find a record by key (user by ID, product by SKU)
// 2.  MEMBERSHIP TESTING      — does x exist in the set? (deduplication, validation)
// 3.  RANGE QUERIES           — find all elements between lo and hi (SQL BETWEEN)
// 4.  PREDECESSOR/SUCCESSOR   — nearest smaller/larger key (order statistics)
// 5.  AUTOCOMPLETE / PREFIX   — find all strings with a given prefix (tries)
// 6.  INDEXING                — databases, search engines, inverted indexes
// 7.  ROUTING / GRAPH SEARCH  — BFS/DFS/Dijkstra/A* find paths between nodes
// 8.  PATTERN MATCHING        — find a substring in text (Ctrl+F, grep, regex)
// 9.  OPTIMIZATION            — binary search on the answer (min capacity, max value)
// 10. SPAM / ANOMALY DETECTION — membership in blocklists, bloom filters
// 11. CACHING                 — hash table lookups are O(1) average
// 12. COMPILERS / INTERPRETERS — symbol tables resolve variable/function names
// 13. NETWORKING              — routing tables, DNS lookups
// 14. GAMES                   — AI move lookup, transposition tables
// 15. CRYPTO / SECURITY       — searching for collisions, rainbow tables
//
// Real-world examples:
//   - Google/Bing: search results for a query (inverted index + ranking)
//   - Ctrl+F: find text on a page (substring search)
//   - Dictionary app: find word by key (hash table / trie)
//   - GPS: find shortest path (graph search)
//   - Database: SELECT ... WHERE (B-tree index)
//   - Git: object lookup by SHA (hash table)
//   - npm: package resolution (hash map / trie for prefixes)


//============= 3. TYPES OF SEARCHING =========================================

//---------------- 3.1 By Data Structure -----------------
// ARRAY / LIST SEARCH:     linear, binary, interpolation, exponential, jump
// TREE SEARCH:             BST, AVL, Red-Black, B-tree, trie, heap (priority)
// GRAPH SEARCH:            BFS, DFS, Dijkstra, A*, topological
// HASH-BASED SEARCH:       hash table, bloom filter, cuckoo filter
// STRING SEARCH:           naive, KMP, Rabin-Karp, Boyer-Moore, Aho-Corasick
// EXTERNAL SEARCH:         B-tree / B+ tree on disk, inverted index

//---------------- 3.2 By Whether Data Is Sorted -----------------
// UNORDERED (unsorted) — no precondition; linear scan O(n)
//   - Linear search, graph traversal, brute force
//
// ORDERED (sorted) — requires sorted input; enables O(log n) or better
//   - Binary search, interpolation search, exponential search, jump search,
//     BST search, B-tree search

//---------------- 3.3 By Comparison vs Non-Comparison -----------------
// COMPARISON-BASED: compare target against stored keys using <, >, ==, comparator
//   - Linear, binary, interpolation, BST, B-tree
//   - Lower bound for sorted arrays: O(log n) (decision tree argument)
//
// NON-COMPARISON / KEY-STRUCTURED: use hash functions or key structure
//   - Hash tables O(1) average, tries O(L), bloom filters O(k)
//   - Counting/radix-style key indexing (direct address table)

//---------------- 3.4 By Search Goal -----------------
// EXACT MATCH:        find key == target
// RANGE SEARCH:       find all keys in [lo, hi]
// PREFIX SEARCH:      find all keys starting with prefix (trie)
// NEAREST NEIGHBOR:   find key closest to target (BST predecessor/successor)
// FIRST/LAST MATCH:   lower_bound / upper_bound
// ALL MATCHES:        find every occurrence (string search, duplicates)
// KTH SMALLEST:       order-statistics tree

//---------------- 3.5 By Memory / Data Location -----------------
// INTERNAL SEARCH: all data in RAM (arrays, trees, hash tables)
// EXTERNAL SEARCH: data on disk/network (B-tree, inverted index, database index)
// STREAMING SEARCH: single pass, O(1) memory (linear scan of a stream)

//---------------- 3.6 By Determinism / Approximation -----------------
// DETERMINISTIC: always exact (linear, binary, hash)
// PROBABILISTIC: may have false positives (bloom filter, count-min sketch)
// APPROXIMATE: nearest neighbor, locality-sensitive hashing

//---------------- 3.7 Summary Table of Search Algorithms -----------------
// ALGORITHM          | PRECONDITION   | TIME (avg) | TIME (worst) | SPACE  | DATA STRUCTURE
// -------------------|----------------|------------|--------------|--------|------------------
// Linear (unordered) | none           | O(n)       | O(n)         | O(1)   | array/list/stream
// Linear (ordered)   | sorted         | O(n)       | O(n)         | O(1)   | array
// Binary search      | sorted         | O(log n)   | O(log n)     | O(1)*  | array
// Interpolation      | sorted+uniform | O(log log n)| O(n)        | O(1)   | array
// Exponential        | sorted         | O(log n)   | O(log n)     | O(1)   | array (bounded)
// Jump search        | sorted         | O(√n)      | O(√n)        | O(1)   | array
// Ternary search     | sorted/unimodal| O(log n)   | O(log n)     | O(1)   | array
// BST search         | BST built      | O(log n)   | O(n)         | O(n)   | BST
// AVL/RB search      | balanced BST   | O(log n)   | O(log n)     | O(n)   | AVL/RB
// B-tree search      | B-tree built   | O(log n)   | O(log n)     | O(n)   | B-tree (disk)
// Hash table lookup  | hash built     | O(1)       | O(n)         | O(n)   | hash table
// Trie lookup        | trie built     | O(L)       | O(L)         | O(nL)  | trie
// Bloom filter       | filter built   | O(k)       | O(k)         | O(m)   | bitset
// Naive string match | none           | O(nm)      | O(nm)        | O(1)   | text+pattern
// KMP string match   | none           | O(n+m)     | O(n+m)       | O(m)   | text+pattern
// Rabin-Karp         | none           | O(n+m)     | O(nm)        | O(1)   | text+pattern
// Boyer-Moore        | none           | O(n/m)     | O(n+m)       | O(m)   | text+pattern
// Aho-Corasick       | patterns built | O(n+m+z)   | O(n+m+z)     | O(m)   | multi-pattern
//
// (* recursive binary search uses O(log n) stack; iterative uses O(1))
//
// KEY OBSERVATIONS:
// - Unsorted data: linear search is optimal for a single query — O(n) worst
// - Sorted data: binary search is optimal for comparison-based exact search — O(log n)
// - Hash tables beat binary search for exact match — O(1) average — but lose range queries
// - BSTs give O(log n) plus range/predecessor/successor — the best all-round ordered structure
// - Tries give O(L) prefix search — unbeatable for autocomplete
// - String search is about scanning text; preprocess pattern or text for speed
// - Bloom filters trade memory for small false-positive probability — O(k) membership

//---------------- 3.8 Which Search to Use? -----------------
// - Default in JS:            arr.includes(x), arr.indexOf(x)  — O(n) linear
// - Sorted array, exact:      binary search  — O(log n)
// - Many lookups by key:      Map / Set (hash table) — O(1) average
// - Ordered + range queries:  BST / B-tree (need balanced tree lib)
// - Prefix search:            trie
// - Path in a graph:          BFS (unweighted), Dijkstra (weighted)
// - Substring in text:        String.prototype.indexOf, KMP for repeated use
// - Multiple patterns in text: Aho-Corasick
// - Huge data on disk:        B-tree / inverted index
// - Memory-constrained set:   Bloom filter (approximate)
// - Nearest value in sorted:  binary search for insertion point (lower_bound)
// - First true in monotonic:  binary search on predicate (binary search the answer)


//============= 4. UNORDERED LINEAR SEARCH =========================================

// Scan every element from start to end; compare against target.
// No preconditions — works on any collection (array, list, stream, linked list).
// Time: O(n) worst, O(1) best (target first), O(n) average
// Space: O(1) — in-place
// PRACTICAL: simple; the ONLY option for unsorted data or linked lists;
//            optimal in the worst case for a single query on unsorted data

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i ;      // first match
  }
  return -1 ;                              // not found
}
console.log(linearSearch([5, 1, 4, 2, 8], 4)) ; // 2
console.log(linearSearch([5, 1, 4, 2, 8], 9)) ; // -1

// Return ALL indices where target occurs
function linearSearchAll(arr, target) {
  const indices = [] ;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) indices.push(i) ;
  }
  return indices ;
}
console.log(linearSearchAll([1, 2, 2, 3, 2], 2)) ; // [1, 2, 4]

// Linear search from both ends simultaneously (small constant improvement)
function linearSearchTwoEnds(arr, target) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo <= hi) {
    if (arr[lo] === target) return lo ;
    if (arr[hi] === target) return hi ;
    lo++ ; hi-- ;
  }
  return -1 ;
}

// Linear search on a singly-linked list — no random access, must walk
class ListNode {
  constructor(val, next = null) { this.val = val ; this.next = next ; }
}
function linearSearchList(head, target) {
  let node = head, idx = 0 ;
  while (node) {
    if (node.val === target) return idx ;
    node = node.next ; idx++ ;
  }
  return -1 ;
}

// Linear search with a custom comparator (for objects)
function linearSearchBy(arr, target, compare = (a, b) => a === b) {
  for (let i = 0; i < arr.length; i++) {
    if (compare(arr[i], target)) return i ;
  }
  return -1 ;
}
console.log(linearSearchBy([{id:1},{id:2},{id:3}], {id:2}, (a,b) => a.id === b.id)) ; // 1

// Self-organizing heuristic — MOVE-TO-FRONT on hit (improves repeated searches)
// Average time improves for skewed access patterns; worst still O(n)
function moveToFrontSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      if (i > 0) { [arr[0], arr[i]] = [arr[i], arr[0]] ; }  // move found to front
      return 0 ;
    }
  }
  return -1 ;
}

// Note: JavaScript built-ins
//   arr.includes(x)  -> boolean, O(n)
//   arr.indexOf(x)   -> index or -1, O(n)
//   arr.find(fn)     -> first element or undefined
//   arr.findIndex(fn)-> index or -1
//   arr.lastIndexOf(x) -> last index or -1


//============= 5. SORTED / ORDERED LINEAR SEARCH =========================================

// Linear scan on a SORTED array — can STOP EARLY when arr[i] > target.
// Time: O(n) worst, O(1) best
// Space: O(1)
// PRACTICAL: rarely optimal (binary search is O(log n) on the same sorted input),
//            but useful for:
//            - linked lists (no random access -> can't binary search)
//            - streams (data arrives sorted, stop at first > target)
//            - small arrays where overhead of binary search isn't worth it

function orderedLinearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i ;
    if (arr[i] > target) return -1 ;      // sorted: target can't appear later
  }
  return -1 ;
}
console.log(orderedLinearSearch([1, 2, 4, 5, 8], 5)) ;  // 3
console.log(orderedLinearSearch([1, 2, 4, 5, 8], 3)) ;  // -1 (early exit at 4)

// Ordered linear search on a linked list (where binary search is impossible)
function orderedLinearSearchList(head, target) {
  let node = head, idx = 0 ;
  while (node) {
    if (node.val === target) return idx ;
    if (node.val > target) return -1 ;
    node = node.next ; idx++ ;
  }
  return -1 ;
}

// Insertion into a sorted array using ordered linear search — O(n) shift
function insertSorted(arr, value) {
  let i = 0 ;
  while (i < arr.length && arr[i] < value) i++ ;  // find insertion point
  arr.splice(i, 0, value) ;                        // shift right O(n)
  return arr ;
}


//============= 6. BINARY SEARCH =========================================

// Repeatedly halve the search interval by comparing target with the middle element.
// PRECONDITION: array MUST be sorted (ascending, by the same comparator).
// Time: O(log n) worst/average (log base 2)
// Space: O(1) iterative, O(log n) recursive stack
// PRACTICAL: the go-to for sorted arrays; also used for:
//            - lower_bound / upper_bound
//            - binary search on the answer (monotonic predicates)
//            - finding insertion point, nearest value, first/last occurrence
//
// KEY: use mid = lo + ((hi - lo) >> 1) to avoid overflow (matters in C/Java, harmless in JS)
//      and get the loop bounds right — off-by-one is the classic bug.

function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1) ;   // overflow-safe midpoint
    if (arr[mid] === target) return mid ;
    if (arr[mid] < target) lo = mid + 1 ;
    else hi = mid - 1 ;
  }
  return -1 ;
}
console.log(binarySearch([1, 2, 4, 5, 8], 4)) ; // 2
console.log(binarySearch([1, 2, 4, 5, 8], 3)) ; // -1

// Recursive binary search — O(log n) stack
function binarySearchRecursive(arr, target, lo = 0, hi = arr.length - 1) {
  if (lo > hi) return -1 ;
  const mid = lo + ((hi - lo) >> 1) ;
  if (arr[mid] === target) return mid ;
  if (arr[mid] < target) return binarySearchRecursive(arr, target, mid + 1, hi) ;
  return binarySearchRecursive(arr, target, lo, mid - 1) ;
}

//---------------- 6.1 Lower Bound / Upper Bound (Insertion Points) -----------------
// lower_bound: first index where arr[i] >= target (leftmost insertion point)
// upper_bound: first index where arr[i] >  target (rightmost insertion point)
// These are the most USEFUL variants — they work even when target is absent.

function lowerBound(arr, target) {
  let lo = 0, hi = arr.length ;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    if (arr[mid] < target) lo = mid + 1 ;
    else hi = mid ;
  }
  return lo ;   // may be arr.length
}
console.log(lowerBound([1, 2, 2, 2, 5], 2)) ; // 1  (first 2)
console.log(lowerBound([1, 2, 2, 2, 5], 3)) ; // 4  (insertion point)

function upperBound(arr, target) {
  let lo = 0, hi = arr.length ;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    if (arr[mid] <= target) lo = mid + 1 ;
    else hi = mid ;
  }
  return lo ;   // first index > target
}
console.log(upperBound([1, 2, 2, 2, 5], 2)) ; // 4  (one past last 2)

// Count occurrences of target in sorted array using bounds
function countOccurrences(arr, target) {
  return upperBound(arr, target) - lowerBound(arr, target) ;
}
console.log(countOccurrences([1, 2, 2, 2, 5], 2)) ; // 3

// Find first and last occurrence of target (sorted, with duplicates)
function firstLastOccurrence(arr, target) {
  const first = lowerBound(arr, target) ;
  const last = upperBound(arr, target) - 1 ;
  if (first > last || arr[first] !== target) return [-1, -1] ;
  return [first, last] ;
}
console.log(firstLastOccurrence([1, 2, 2, 2, 5], 2)) ; // [1, 3]

// Find nearest value to target in sorted array (predecessor/successor)
function nearestBinarySearch(arr, target) {
  const idx = lowerBound(arr, target) ;
  if (idx === 0) return arr[0] ;
  if (idx === arr.length) return arr[arr.length - 1] ;
  const left = arr[idx - 1], right = arr[idx] ;
  return Math.abs(target - left) <= Math.abs(target - right) ? left : right ;
}
console.log(nearestBinarySearch([1, 4, 10, 20], 12)) ; // 10

// Predecessor: largest element < target; Successor: smallest element >= target
function predecessor(arr, target) {
  const idx = lowerBound(arr, target) ;
  return idx > 0 ? arr[idx - 1] : undefined ;
}
function successor(arr, target) {
  const idx = lowerBound(arr, target) ;
  return idx < arr.length ? arr[idx] : undefined ;
}
console.log(predecessor([1, 4, 10, 20], 12)) ; // 10
console.log(successor([1, 4, 10, 20], 12)) ;   // 20

// Binary search with a CUSTOM comparator (objects sorted by key)
function binarySearchBy(arr, target, compare) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    const cmp = compare(arr[mid], target) ;
    if (cmp === 0) return mid ;
    if (cmp < 0) lo = mid + 1 ;
    else hi = mid - 1 ;
  }
  return -1 ;
}
console.log(binarySearchBy([{id:1},{id:2},{id:3}], {id:2}, (a,b) => a.id - b.id)) ; // 1

//---------------- 6.2 Binary Search on the Answer (Monotonic Predicate) -----------------
// When you can't binary-search an array, but there's a monotonic TRUE/FALSE predicate:
//   find the MINIMUM x in [lo, hi] such that predicate(x) is true.
// This is "binary search the answer" — used for optimization problems.
// Requires: predicate is FALSE for small x, TRUE for large x (monotonic).

function binarySearchAnswer(lo, hi, predicate) {
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    if (predicate(mid)) hi = mid ;     // mid works — try smaller
    else lo = mid + 1 ;                // mid too small — go larger
  }
  return lo ;                          // first x where predicate is true
}

// Example: sqrt via binary search (find smallest integer i where i*i >= n)
function intSqrt(n) {
  return binarySearchAnswer(0, n, (x) => x * x >= n) ;
}
console.log(intSqrt(9)) ;   // 3
console.log(intSqrt(10)) ;  // 4

// Example: minimum capacity to ship packages (classic LeetCode 1011)
function minCapacity(weights, days) {
  const canShip = (cap) => {
    let d = 1, load = 0 ;
    for (const w of weights) {
      if (load + w > cap) { d++ ; load = 0 ; }
      load += w ;
    }
    return d <= days ;
  } ;
  return binarySearchAnswer(Math.max(...weights), weights.reduce((a, b) => a + b, 0), canShip) ;
}

//---------------- 6.3 Rotated Sorted Array (pivot unknown) -----------------
// A sorted array was rotated at an unknown pivot; find target in O(log n).
// KEY: one half is always sorted — decide which half by comparing arr[mid] with arr[lo].

function searchRotated(arr, target) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    if (arr[mid] === target) return mid ;
    if (arr[lo] <= arr[mid]) {                    // left half sorted
      if (arr[lo] <= target && target < arr[mid]) hi = mid - 1 ;
      else lo = mid + 1 ;
    } else {                                       // right half sorted
      if (arr[mid] < target && target <= arr[hi]) lo = mid + 1 ;
      else hi = mid - 1 ;
    }
  }
  return -1 ;
}
console.log(searchRotated([5, 6, 7, 1, 2, 3, 4], 2)) ; // 4

function findRotationPivot(arr) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    if (arr[mid] > arr[hi]) lo = mid + 1 ;
    else hi = mid ;
  }
  return lo ;   // index of minimum element
}
console.log(findRotationPivot([5, 6, 7, 1, 2, 3, 4])) ; // 3

//---------------- 6.4 Binary Search Pitfalls -----------------
// 1. Forgetting arr must be SORTED — garbage results on unsorted input
// 2. Off-by-one: use lo <= hi with hi = mid - 1 / lo = mid + 1 (inclusive bounds)
// 3. Infinite loop: with lo < hi, ensure progress (lo = mid + 1 or hi = mid)
// 4. mid = (lo + hi) / 2 can overflow in C/Java; JS is safe but use lo + ((hi-lo)>>1)
// 5. Duplicates: plain binary search may return ANY occurrence; use lower/upper bound
// 6. Comparator mismatch: sort with a - b but search with localeCompare -> wrong
// 7. Recursive version stack depth O(log n) — safe for n up to 2^53
// 8. JS sort() default is lexicographic — [10,9,2].sort() gives [10,2,9] -> breaks binary search


//============= 7. OTHER SEARCHES ON SORTED ARRAYS =========================================

//---------------- 7.1 Interpolation Search -----------------
// Like binary search, but guesses position by value distribution (like looking in a
// dictionary near the start for "A").
// Time: O(log log n) average for UNIFORM distributions, O(n) worst (skewed data)
// Space: O(1)
// PRACTICAL: great for uniform integer arrays; degrades badly on skewed or
//            exponentially growing values.
// Requires: sorted array of NUMBERS.

function interpolationSearch(arr, target) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
    if (arr[lo] === arr[hi]) return arr[lo] === target ? lo : -1 ;
    // guess position proportionally
    const mid = lo + Math.floor(((target - arr[lo]) * (hi - lo)) / (arr[hi] - arr[lo])) ;
    if (arr[mid] === target) return mid ;
    if (arr[mid] < target) lo = mid + 1 ;
    else hi = mid - 1 ;
  }
  return -1 ;
}
console.log(interpolationSearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 7)) ; // 6

//---------------- 7.2 Exponential Search -----------------
// Find the range where target must lie (1, 2, 4, 8, ...) then binary search that range.
// Time: O(log n) — good when target is near the BEGINNING of a huge array
// Space: O(1)
// Also called "galloping search" — used by TimSort and gdb.
// Requires: sorted array.

function exponentialSearch(arr, target) {
  if (arr.length === 0) return -1 ;
  if (arr[0] === target) return 0 ;
  let bound = 1 ;
  while (bound < arr.length && arr[bound] < target) bound *= 2 ;
  const lo = bound >> 1 ;
  const hi = Math.min(bound, arr.length - 1) ;
  // binary search in [lo, hi]
  let l = lo, r = hi ;
  while (l <= r) {
    const mid = l + ((r - l) >> 1) ;
    if (arr[mid] === target) return mid ;
    if (arr[mid] < target) l = mid + 1 ;
    else r = mid - 1 ;
  }
  return -1 ;
}
console.log(exponentialSearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2)) ; // 1

//---------------- 7.3 Jump Search -----------------
// Jump by √n steps, then linear scan the block where target lies.
// Time: O(√n) — worse than binary O(log n), but better than linear O(n)
// Space: O(1)
// PRACTICAL: rarely used; nice when jumps are cheaper than binary comparisons
// (e.g., disk seeks, linked-list traversal).

function jumpSearch(arr, target) {
  const n = arr.length ;
  let block = Math.floor(Math.sqrt(n)) ;
  let prev = 0 ;
  // jump until block end >= target
  while (prev < n && arr[Math.min(prev + block, n) - 1] < target) {
    prev += block ;
  }
  // linear scan within block
  const start = prev, end = Math.min(prev + block, n) ;
  for (let i = start; i < end; i++) {
    if (arr[i] === target) return i ;
  }
  return -1 ;
}
console.log(jumpSearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 7)) ; // 6

//---------------- 7.4 Ternary Search -----------------
// Split into 3 parts; compare target against two midpoints.
// Time: O(log₃ n) — slightly worse constants than binary for exact search
// Space: O(1)
// PRACTICAL: useful for finding extremum of a UNIMODAL function (convex/concave),
//            not for plain array exact search (binary is better).

function ternarySearchExact(arr, target) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo <= hi) {
    const m1 = lo + Math.floor((hi - lo) / 3) ;
    const m2 = hi - Math.floor((hi - lo) / 3) ;
    if (arr[m1] === target) return m1 ;
    if (arr[m2] === target) return m2 ;
    if (target < arr[m1]) hi = m1 - 1 ;
    else if (target > arr[m2]) lo = m2 + 1 ;
    else { lo = m1 + 1 ; hi = m2 - 1 ; }
  }
  return -1 ;
}

// Ternary search on a unimodal function — find peak (discrete)
function ternarySearchPeak(fn, lo, hi) {
  while (hi - lo > 2) {
    const m1 = lo + Math.floor((hi - lo) / 3) ;
    const m2 = hi - Math.floor((hi - lo) / 3) ;
    if (fn(m1) < fn(m2)) lo = m1 ;
    else hi = m2 ;
  }
  let best = lo ;
  for (let i = lo + 1; i <= hi; i++) if (fn(i) > fn(best)) best = i ;
  return best ;
}
console.log(ternarySearchPeak(x => -(x - 5) * (x - 5) + 10, 0, 10)) ; // 5

//---------------- 7.5 Fibonacci Search -----------------
// Like binary search but uses Fibonacci numbers to narrow the range.
// Time: O(log n)
// Space: O(1)
// PRACTICAL: historical; useful when division is expensive (embedded systems);
//            avoids multiplication/division in favor of addition/subtraction.
// Rarely used in JavaScript.

function fibonacciSearch(arr, target) {
  const n = arr.length ;
  let fib2 = 0, fib1 = 1, fib = fib1 + fib2 ;
  while (fib < n) { fib2 = fib1 ; fib1 = fib ; fib = fib1 + fib2 ; }
  let offset = -1 ;
  while (fib > 1) {
    const i = Math.min(offset + fib2, n - 1) ;
    if (arr[i] < target) {
      fib = fib1 ; fib1 = fib2 ; fib2 = fib - fib1 ;
      offset = i ;
    } else if (arr[i] > target) {
      fib = fib2 ; fib1 = fib1 - fib2 ; fib2 = fib - fib1 ;
    } else {
      return i ;
    }
  }
  if (fib1 && offset + 1 < n && arr[offset + 1] === target) return offset + 1 ;
  return -1 ;
}
console.log(fibonacciSearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 7)) ; // 6


//============= 8. COMPARING BASIC SEARCHING ALGORITHMS =========================================

// ALGORITHM          | PRECONDITION   | BEST   | AVERAGE    | WORST   | SPACE  | NOTES
// -------------------|----------------|--------|------------|---------|--------|---------------------------
// Linear (unsorted)  | none           | O(1)   | O(n)       | O(n)    | O(1)   | only option for unsorted
// Linear (sorted)    | sorted         | O(1)   | O(n)       | O(n)    | O(1)   | early exit; linked lists
// Binary             | sorted         | O(1)   | O(log n)   | O(log n)| O(1)*  | optimal comparison search
// Lower/Upper bound  | sorted         | O(1)   | O(log n)   | O(log n)| O(1)   | insertion points
// Interpolation      | sorted+uniform | O(1)   | O(loglog n)| O(n)    | O(1)   | bad on skewed data
// Exponential        | sorted         | O(1)   | O(log n)   | O(log n)| O(1)   | great near the start
// Jump               | sorted         | O(1)   | O(√n)      | O(√n)   | O(1)   | worse than binary
// Ternary            | sorted/unimodal| O(1)   | O(log n)   | O(log n)| O(1)   | better for peak finding
// Fibonacci          | sorted         | O(1)   | O(log n)   | O(log n)| O(1)   | avoids division
// BST search         | BST built      | O(1)   | O(log n)   | O(n)    | O(n)   | unbalanced degenerates
// AVL / Red-Black    | balanced BST   | O(1)   | O(log n)   | O(log n)| O(n)   | guaranteed log n
// B-tree             | B-tree built   | O(1)   | O(log n)   | O(log n)| O(n)   | disk-friendly
// Hash table         | hash built     | O(1)   | O(1)       | O(n)    | O(n)   | worst = all collide
// Trie               | trie built     | O(L)   | O(L)       | O(L)    | O(nL)  | prefix search
// Bloom filter       | filter built   | O(k)   | O(k)       | O(k)    | O(m)   | false positives possible
//
// (* recursive binary search uses O(log n) stack; iterative uses O(1))
//
// KEY OBSERVATIONS:
// - For a SINGLE query on UNSORTED data: linear search is optimal — O(n).
//   Sorting first costs O(n log n), so binary search loses for one query.
// - For MANY queries on static data: sort once O(n log n), then binary O(log n) each.
//   Break-even: binary wins when k queries and n log n + k log n < k n,
//   i.e., roughly k > log n (very few queries needed to justify sorting).
// - For EXACT-MATCH lookups: hash table O(1) average beats binary search O(log n),
//   but hash tables lose ORDER (no range, no predecessor/successor, no sorted iteration).
// - For ORDERED operations (range, predecessor, successor, min/max): BST/B-tree O(log n).
// - For PREFIX search: trie O(L) — unbeatable.
// - For DYNAMIC data (frequent insert/delete): hash table O(1) or balanced BST O(log n);
//   sorted array insert is O(n) — bad.
// - For DISK / external: B-tree (high fan-out) minimizes I/O — O(log_B n) disk reads.
// - For GRAPHS: BFS O(V+E) shortest unweighted path; Dijkstra O((V+E) log V) weighted.
// - For TEXT: String.indexOf (naive-ish) is fine for one-off; KMP O(n+m) for repeated;
//   Boyer-Moore fastest in practice for large alphabets; Aho-Corasick for many patterns.
//
// DECISION GUIDE:
//   Unsorted, one query            -> linear search
//   Unsorted, many queries         -> sort once + binary search, or build hash table
//   Sorted, exact match            -> binary search
//   Sorted, duplicates             -> lower_bound / upper_bound
//   Sorted, nearest value          -> lower_bound + compare neighbors
//   Sorted, target near start      -> exponential search
//   Sorted, uniform integers       -> interpolation search
//   Ordered + range/predecessor    -> balanced BST / B-tree
//   Exact match, no order needed   -> hash table (Map/Set)
//   Prefix search                  -> trie
//   Memory-constrained membership  -> Bloom filter (approximate)
//   Monotonic predicate            -> binary search on the answer
//   Graph path                     -> BFS / Dijkstra / A*
//   Substring in text              -> indexOf / KMP / Boyer-Moore
//   Multiple patterns              -> Aho-Corasick


//============= 9. SYMBOL TABLES AND HASHING =========================================

// A SYMBOL TABLE (dictionary / map / associative array) maps KEYS to VALUES.
// Operations: put(key, value), get(key), delete(key), contains(key), size(), keys().
// Searching a symbol table is the core operation behind objects, Maps, Sets, caches,
// databases, compilers, and DNS.
//
// Implementations and their search costs:
//   Unsorted array   — get O(n),   put O(1),   ordered? no
//   Sorted array     — get O(log n), put O(n), ordered? yes (binary search)
//   Linked list      — get O(n),   put O(1),   ordered? no
//   Hash table       — get O(1) avg, put O(1) avg, ordered? no
//   BST (plain)      — get O(log n) avg, O(n) worst, ordered? yes
//   Balanced BST     — get O(log n) worst, ordered? yes (AVL, Red-Black, B-tree)
//   Trie             — get O(L), ordered? yes (lexicographic), prefix-friendly

//---------------- 9.1 Hash Table Fundamentals -----------------
// A hash table maps a key to an array index via a HASH FUNCTION:
//   index = hash(key) % tableSize
// COLLISIONS occur when two keys hash to the same index — must be resolved.
//
// COLLISION RESOLUTION:
//   Separate chaining   — each bucket holds a list of entries (simple; load factor > 1 ok)
//   Open addressing     — probe for next free slot (linear, quadratic, double hashing)
//     Linear probing    — check index+1, index+2, ... (cache-friendly, clustering)
//     Quadratic probing — check index + 1², 2², 3², ... (less clustering)
//     Double hashing    — step = hash2(key) (best distribution)
//
// LOAD FACTOR α = n / tableSize.
//   Chaining: α can exceed 1 but slows down; resize/rehash at α ≈ 0.75–1.
//   Open addressing: α MUST be < 1; resize at α ≈ 0.5–0.7.
//
// A GOOD HASH FUNCTION: deterministic, fast O(1), uniform distribution,
//   consistent with equality (a === b => hash(a) === hash(b)).
//
// HASHING PITFALLS:
//   - Worst case O(n): adversarial keys all collide (hash flooding / DoS)
//   - No order: cannot do range queries, predecessor/successor, sorted iteration
//   - Mutable keys: changing a key's hash after insertion makes it unreachable
//   - Memory overhead: ~1.5–2× a plain array
//   - Poor hash (e.g., key % 10 for all multiples of 10) -> all in one bucket

//---------------- 9.2 A Simple Hash Table (Separate Chaining) -----------------
class HashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.buckets = Array.from({ length: capacity }, () => []) ;
  }
  _hash(key) {
    // simple polynomial string hash (for demo; real impls use better)
    let h = 0 ;
    const s = String(key) ;
    for (let i = 0; i < s.length; i++) {
      h = (h * 31 + s.charCodeAt(i)) >>> 0 ;
    }
    return h % this.capacity ;
  }
  put(key, value) {
    const idx = this._hash(key) ;
    const bucket = this.buckets[idx] ;
    for (const entry of bucket) {
      if (entry.key === key) { entry.value = value ; return ; }  // update
    }
    bucket.push({ key, value }) ;
    this.size++ ;
    if (this.size / this.capacity > 0.75) this._resize() ;
  }
  get(key) {
    const idx = this._hash(key) ;
    for (const entry of this.buckets[idx]) {
      if (entry.key === key) return entry.value ;
    }
    return undefined ;
  }
  delete(key) {
    const idx = this._hash(key) ;
    const bucket = this.buckets[idx] ;
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1) ;
        this.size-- ;
        return true ;
      }
    }
    return false ;
  }
  contains(key) { return this.get(key) !== undefined ; }
  _resize() {
    const old = this.buckets ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.buckets = Array.from({ length: this.capacity }, () => []) ;
    for (const bucket of old) {
      for (const entry of bucket) this.put(entry.key, entry.value) ;
    }
  }
}
const ht = new HashTable() ;
ht.put("alice", 30) ;
ht.put("bob", 25) ;
console.log(ht.get("alice")) ;  // 30
console.log(ht.get("carol")) ;  // undefined
console.log(ht.delete("bob")) ; // true

//---------------- 9.3 Open Addressing (Linear Probing) -----------------
class OpenAddressHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.keys = new Array(capacity).fill(null) ;
    this.values = new Array(capacity).fill(null) ;
    this.DELETED = Symbol("deleted") ;
  }
  _hash(key) {
    let h = 0 ;
    const s = String(key) ;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  put(key, value) {
    if (this.size / this.capacity > 0.6) this._resize() ;
    let idx = this._hash(key) ;
    while (this.keys[idx] !== null && this.keys[idx] !== this.DELETED && this.keys[idx] !== key) {
      idx = (idx + 1) % this.capacity ;   // linear probe
    }
    if (this.keys[idx] === null || this.keys[idx] === this.DELETED) this.size++ ;
    this.keys[idx] = key ;
    this.values[idx] = value ;
  }
  get(key) {
    let idx = this._hash(key) ;
    while (this.keys[idx] !== null) {
      if (this.keys[idx] === key) return this.values[idx] ;
      idx = (idx + 1) % this.capacity ;
    }
    return undefined ;
  }
  delete(key) {
    let idx = this._hash(key) ;
    while (this.keys[idx] !== null) {
      if (this.keys[idx] === key) {
        this.keys[idx] = this.DELETED ;   // tombstone (can't just null — breaks probe chains)
        this.values[idx] = null ;
        this.size-- ;
        return true ;
      }
      idx = (idx + 1) % this.capacity ;
    }
    return false ;
  }
  _resize() {
    const oldK = this.keys, oldV = this.values ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.keys = new Array(this.capacity).fill(null) ;
    this.values = new Array(this.capacity).fill(null) ;
    for (let i = 0; i < oldK.length; i++) {
      if (oldK[i] !== null && oldK[i] !== this.DELETED) this.put(oldK[i], oldV[i]) ;
    }
  }
}

//---------------- 9.4 JavaScript Built-In Hash Structures -----------------
// Object  — string/symbol keys; integer-like keys iterated in ascending order
// Map     — any key type; preserves INSERTION order; O(1) average get/set/has
// Set     — unique values; O(1) average has/add/delete
// WeakMap — object keys only; garbage-collectable; not iterable
// WeakSet — object values only; garbage-collectable
//
// V8 (Chrome/Node) notes:
//   - Map/Set use hash tables with SipHash-like hashing for strings (DoS-resistant).
//   - Object keys: V8 stores a hidden hash (identity hash) for fast lookup.
//   - Map preserves insertion order (ES2015 spec) — iteration is O(n).

const map = new Map() ;
map.set("alice", 30) ;
map.set("bob", 25) ;
console.log(map.get("alice")) ;   // 30
console.log(map.has("carol")) ;   // false
console.log(map.size) ;           // 2
console.log([...map.keys()]) ;    // ["alice", "bob"]  (insertion order)

const set = new Set([1, 2, 2, 3]) ;
console.log(set.has(2)) ;         // true
console.log(set.size) ;           // 3

//---------------- 9.5 Bloom Filter (Probabilistic Membership) -----------------
// A Bloom filter is a BIT ARRAY of m bits + k hash functions.
// add(x): set k bits at hash1(x), ..., hashk(x).
// contains(x): check all k bits — if ALL set, "maybe present"; if ANY 0, "definitely absent".
// NO false negatives; SOME false positives (probability controlled by m, k, n).
// Time: O(k) per operation. Space: O(m) — independent of key size.
// USE: blocklists, cache admission, DB (SSTable) skip lists, network routing.
// LIMITATION: cannot delete (deleting needs counting bloom filter).

class BloomFilter {
  constructor(sizeBits = 1024, numHashes = 3) {
    this.size = sizeBits ;
    this.k = numHashes ;
    this.bits = new Uint8Array(sizeBits) ;
  }
  _hashes(str) {
    // generate k hash values (demo: double hashing with two seeds)
    let h1 = 0, h2 = 0 ;
    for (let i = 0; i < str.length; i++) {
      h1 = (h1 * 31 + str.charCodeAt(i)) >>> 0 ;
      h2 = (h2 * 37 + str.charCodeAt(i) + 1) >>> 0 ;
    }
    const out = [] ;
    for (let i = 0; i < this.k; i++) out.push((h1 + i * h2) % this.size) ;
    return out ;
  }
  add(str) { for (const h of this._hashes(str)) this.bits[h] = 1 ; }
  contains(str) {
    for (const h of this._hashes(str)) if (this.bits[h] === 0) return false ;
    return true ;   // "maybe present"
  }
}
const bf = new BloomFilter(64, 3) ;
bf.add("alice") ;
console.log(bf.contains("alice")) ;  // true (definitely)
console.log(bf.contains("bob")) ;    // false (definitely absent)
// (may occasionally return true for absent keys — false positive)

//---------------- 9.6 Symbol Tables in Compilers / Databases -----------------
// - Compilers: symbol table maps identifier -> type/scope/address (hash table per scope)
// - Databases: B-tree index maps key -> row pointer (ordered symbol table on disk)
// - DNS: hash map domain -> IP (cached, TTL)
// - Caches: LRU cache = hash map + doubly linked list (O(1) get/put/evict)
// - Git: content-addressed store = SHA-1 hash -> object (hash table)
// - Search engines: inverted index = term -> list of document IDs (sorted postings)


//============= 10. STRING SEARCHING ALGORITHMS =========================================

// Given a TEXT of length n and a PATTERN of length m, find all occurrences of PATTERN
// within TEXT (the first match, all matches, or a boolean).
// Time and space depend on the algorithm; the naive algorithm is O(nm), which can be
// catastrophic (e.g., searching "aaaa...ab" in "aaaa...a").
//
// CLASSIFICATION:
//   Naive / brute force      — O(nm) worst, O(1) space; simple
//   KMP (Knuth-Morris-Pratt) — O(n+m) worst; preprocesses pattern into LPA array
//   Rabin-Karp               — O(n+m) average; rolling hash; good for many patterns
//   Boyer-Moore              — O(n/m) best, O(nm) worst; fast for large alphabets
//   Z-algorithm              — O(n+m); LCP with prefix; used in string compression
//   Aho-Corasick             — O(n + m + z) for MULTIPLE patterns; builds automaton
//   Suffix array / automaton — O(n log n) preprocess, O(m) query; range queries
//   String.indexOf           — JS built-in; typically naive or two-way (O(nm) worst)
//
// NOTE: JavaScript's String.prototype.indexOf / includes / search use an
//   implementation that is fast in practice but NOT guaranteed O(n+m) — worst case
//   can be O(nm). For guaranteed linear time, implement KMP or use a library.

//---------------- 10.1 Naive / Brute-Force String Search -----------------
// Try every starting position; compare character by character.
// Time: O((n-m+1)*m) worst, O(n) best (first char mismatch everywhere)
// Space: O(1)
// PRACTICAL: fine for short patterns / small texts; JS String.indexOf is usually
//            optimized better than this naive loop.

function naiveStringSearch(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return 0 ;
  const matches = [] ;
  for (let i = 0; i <= n - m; i++) {
    let j = 0 ;
    while (j < m && text[i + j] === pattern[j]) j++ ;
    if (j === m) matches.push(i) ;
  }
  return matches ;
}
console.log(naiveStringSearch("ababcabcab", "abc")) ; // [2, 5]

//---------------- 10.2 KMP (Knuth-Morris-Pratt) -----------------
// Precompute the Longest Proper Prefix which is also Suffix (LPS / failure) array.
// On mismatch, shift the pattern using the LPS array instead of starting over.
// Time: O(n + m) — guaranteed linear
// Space: O(m) — LPS array
// PRACTICAL: the standard O(n+m) algorithm for single pattern search;
//            also used in bioinformatics, editors, and streaming search.

function buildLPS(pattern) {
  const m = pattern.length ;
  const lps = new Array(m).fill(0) ;
  let len = 0, i = 1 ;
  while (i < m) {
    if (pattern[i] === pattern[len]) {
      lps[i] = ++len ; i++ ;
    } else if (len > 0) {
      len = lps[len - 1] ;     // fall back
    } else {
      lps[i] = 0 ; i++ ;
    }
  }
  return lps ;
}

function kmpSearch(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return [0] ;
  const lps = buildLPS(pattern) ;
  const matches = [] ;
  let i = 0, j = 0 ;   // i on text, j on pattern
  while (i < n) {
    if (text[i] === pattern[j]) { i++ ; j++ ; }
    if (j === m) {
      matches.push(i - m) ;   // match found
      j = lps[j - 1] ;        // continue searching for overlapping matches
    } else if (i < n && text[i] !== pattern[j]) {
      if (j !== 0) j = lps[j - 1] ;   // use LPS to shift
      else i++ ;
    }
  }
  return matches ;
}
console.log(kmpSearch("ababcabcab", "abc")) ; // [2, 5]
console.log(buildLPS("abab")) ;               // [0, 0, 1, 2]

// KMP shortest period / repeated substring
function kmpPeriod(pattern) {
  const lps = buildLPS(pattern) ;
  const p = pattern.length - lps[pattern.length - 1] ;
  return pattern.length % p === 0 ? p : pattern.length ;
}
console.log(kmpPeriod("ababab")) ; // 2

//---------------- 10.3 Rabin-Karp (Rolling Hash) -----------------
// Use a rolling hash to compare pattern with each window in O(1) per shift;
// verify character-by-character only on hash match (to avoid false positives).
// Time: O(n + m) average, O(nm) worst (all hash collisions)
// Space: O(1)
// PRACTICAL: great for MULTIPLE patterns (same length) and 2D pattern matching;
//            rolling hash underpins many string algorithms.

function rabinKarpSearch(text, pattern, base = 256, mod = 1_000_000_007) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return [0] ;
  if (m > n) return [] ;
  let h = 1 ;
  for (let i = 0; i < m - 1; i++) h = (h * base) % mod ;
  let pHash = 0, tHash = 0 ;
  for (let i = 0; i < m; i++) {
    pHash = (pHash * base + pattern.charCodeAt(i)) % mod ;
    tHash = (tHash * base + text.charCodeAt(i)) % mod ;
  }
  const matches = [] ;
  for (let i = 0; i <= n - m; i++) {
    if (pHash === tHash) {
      // verify to avoid false positives from hash collision
      let ok = true ;
      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) { ok = false ; break ; }
      }
      if (ok) matches.push(i) ;
    }
    if (i < n - m) {
      tHash = (tHash - text.charCodeAt(i) * h) % mod ;
      tHash = (tHash * base + text.charCodeAt(i + m)) % mod ;
      if (tHash < 0) tHash += mod ;   // keep positive
    }
  }
  return matches ;
}
console.log(rabinKarpSearch("ababcabcab", "abc")) ; // [2, 5]

// Rabin-Karp for multiple patterns of the same length
function multiPatternRabinKarp(text, patterns) {
  if (!patterns.length) return [] ;
  const m = patterns[0].length ;
  const set = new Set(patterns) ;
  const result = [] ;
  for (const idx of rabinKarpSearch(text, patterns[0])) {
    const sub = text.slice(idx, idx + m) ;
    if (set.has(sub)) result.push({ index: idx, pattern: sub }) ;
  }
  // (demo: assumes all patterns same length; a full impl hashes each pattern)
  return result ;
}

//---------------- 10.4 Boyer-Moore (Bad Character + Good Suffix) -----------------
// Scan pattern RIGHT-TO-LEFT; on mismatch, shift by the maximum of:
//   - bad-character rule (align mismatched text char with its rightmost occurrence in pattern)
//   - good-suffix rule (align the matched suffix with its rightmost occurrence in pattern)
// Time: O(n/m) best (sublinear!), O(nm) worst (rare with good suffix)
// Space: O(alphabet + m)
// PRACTICAL: fastest general-purpose string search for large alphabets (text editors,
//            grep). The "bad character only" variant is simple and usually very fast.

function boyerMooreBadChar(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return [0] ;
  const last = new Map() ;
  for (let i = 0; i < m; i++) last.set(pattern[i], i) ;   // rightmost occurrence
  const matches = [] ;
  let i = 0 ;
  while (i <= n - m) {
    let j = m - 1 ;
    while (j >= 0 && pattern[j] === text[i + j]) j-- ;
    if (j < 0) {
      matches.push(i) ;
      i += (i + m < n) ? m - (last.get(text[i + m]) ?? -1) : 1 ;
    } else {
      const shift = j - (last.get(text[i + j]) ?? -1) ;
      i += Math.max(1, shift) ;
    }
  }
  return matches ;
}
console.log(boyerMooreBadChar("ababcabcab", "abc")) ; // [2, 5]

// Full Boyer-Moore (bad character + good suffix) — sketch of good suffix table
function buildGoodSuffix(pattern) {
  const m = pattern.length ;
  const shift = new Array(m + 1).fill(m) ;
  const border = new Array(m + 1).fill(0) ;
  let i = m, j = m + 1 ;
  border[i] = j ;
  while (i > 0) {
    while (j <= m && pattern[i - 1] !== pattern[j - 1]) {
      if (shift[j] === m) shift[j] = j - i ;
      j = border[j] ;
    }
    i-- ; j-- ;
    border[i] = j ;
  }
  j = border[0] ;
  for (i = 0; i <= m; i++) {
    if (shift[i] === m) shift[i] = j ;
    if (i === j) j = border[j] ;
  }
  return shift ;
}
// (full implementation omitted for brevity — the bad-character variant above is
//  usually sufficient in practice; use a library for guaranteed performance)

//---------------- 10.5 Z-Algorithm -----------------
// Compute Z-array: Z[i] = length of longest substring starting at i that is also a prefix.
// Time: O(n) — linear
// Space: O(n)
// USE: pattern matching (Z of pattern + "$" + text), string compression, LCP.
// PRACTICAL: elegant O(n) alternative to KMP; useful for finding repeated prefixes.

function zAlgorithm(s) {
  const n = s.length ;
  const z = new Array(n).fill(0) ;
  let l = 0, r = 0 ;
  for (let i = 1; i < n; i++) {
    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]) ;
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++ ;
    if (i + z[i] - 1 > r) { l = i ; r = i + z[i] - 1 ; }
  }
  return z ;
}

function zSearch(text, pattern) {
  const combined = pattern + "$" + text ;
  const z = zAlgorithm(combined) ;
  const matches = [] ;
  const m = pattern.length ;
  for (let i = m + 1; i < combined.length; i++) {
    if (z[i] === m) matches.push(i - m - 1) ;
  }
  return matches ;
}
console.log(zSearch("ababcabcab", "abc")) ; // [2, 5]

//---------------- 10.6 Aho-Corasick (Multiple Patterns) -----------------
// Build a TRIE of patterns + FAILURE links (like KMP on a trie).
// Scan text once; report all patterns ending at each position.
// Time: O(n + m_total + z) where z = number of matches
// Space: O(m_total * alphabet) or sparse
// PRACTICAL: the standard for multi-pattern matching: antivirus signatures,
//            network IDS (Snort), spam filters, lexers, DNA motif search.
//
// Sketch (simplified with a Map-based trie):

class AhoCorasick {
  constructor() {
    this.goto = new Map() ;      // node -> Map(char -> node)
    this.fail = new Map() ;      // node -> failure node
    this.output = new Map() ;    // node -> array of patterns ending here
    this.nextId = 0 ;
    this.root = this._newNode() ;
  }
  _newNode() {
    const id = this.nextId++ ;
    this.goto.set(id, new Map()) ;
    this.output.set(id, []) ;
    return id ;
  }
  addPattern(pattern) {
    let node = this.root ;
    for (const ch of pattern) {
      const g = this.goto.get(node) ;
      if (!g.has(ch)) {
        const child = this._newNode() ;
        g.set(ch, child) ;
      }
      node = g.get(ch) ;
    }
    this.output.get(node).push(pattern) ;
  }
  build() {
    const queue = [] ;
    for (const [, child] of this.goto.get(this.root)) {
      this.fail.set(child, this.root) ;
      queue.push(child) ;
    }
    let head = 0 ;
    while (head < queue.length) {
      const node = queue[head++] ;
      for (const [ch, child] of this.goto.get(node)) {
        let f = this.fail.get(node) ;
        while (f !== this.root && !this.goto.get(f).has(ch)) f = this.fail.get(f) ;
        const failChild = this.goto.get(f).has(ch) ? this.goto.get(f).get(ch) : this.root ;
        this.fail.set(child, failChild) ;
        // merge output from failure node (patterns that are suffixes)
        this.output.get(child).push(...this.output.get(failChild)) ;
        queue.push(child) ;
      }
    }
  }
  search(text) {
    const matches = [] ;
    let node = this.root ;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i] ;
      while (node !== this.root && !this.goto.get(node).has(ch)) {
        node = this.fail.get(node) ;
      }
      node = this.goto.get(node).has(ch) ? this.goto.get(node).get(ch) : this.root ;
      for (const pattern of this.output.get(node)) {
        matches.push({ pattern, index: i - pattern.length + 1 }) ;
      }
    }
    return matches ;
  }
}
const ac = new AhoCorasick() ;
ac.addPattern("he") ;
ac.addPattern("she") ;
ac.addPattern("his") ;
ac.addPattern("hers") ;
ac.build() ;
console.log(ac.search("ushers")) ;
// [ { pattern: "she", index: 1 }, { pattern: "he", index: 2 }, { pattern: "hers", index: 2 } ]

//---------------- 10.7 Suffix Array / Suffix Automaton (sketch) -----------------
// A suffix array is a sorted array of all suffixes of a string.
// Query: is pattern a substring? — binary search the suffix array in O(m log n).
// Preprocess: O(n log n) (or O(n) with SA-IS).
// Space: O(n)
// USE: full-text search, LCP queries, bioinformatics, data compression (BWT).
// Practical: rarely hand-implemented in JS; use a library or built-in indexOf for small.

function suffixArray(s) {
  const n = s.length ;
  const suffixes = Array.from({ length: n }, (_, i) => i) ;
  suffixes.sort((a, b) => s.slice(a).localeCompare(s.slice(b))) ; // O(n² log n) demo
  return suffixes ;
}
function searchInSuffixArray(s, sa, pattern) {
  let lo = 0, hi = sa.length - 1 ;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    const suffix = s.slice(sa[mid], sa[mid] + pattern.length) ;
    if (suffix === pattern) return sa[mid] ;
    if (suffix < pattern) lo = mid + 1 ;
    else hi = mid - 1 ;
  }
  return -1 ;
}

//---------------- 10.8 JavaScript Built-in String Search -----------------
// String.prototype.indexOf(pattern, fromIndex)  — first index or -1
// String.prototype.lastIndexOf(pattern)         — last index or -1
// String.prototype.includes(pattern)            — boolean
// String.prototype.startsWith(prefix) / endsWith(suffix)
// String.prototype.search(regex)                — index of first regex match
// String.prototype.match / matchAll             — regex matches
// RegExp.prototype.test(str)                    — boolean regex test
//
// PERFORMANCE NOTE: V8 implements indexOf with a mix of naive and optimized
//   algorithms (two-way / Boyer-Moore-like for long patterns). It is NOT
//   guaranteed O(n+m) in all cases, but is fast in practice for typical inputs.
//   For adversarial inputs or guaranteed linear time, use KMP or a library.

console.log("ababcabcab".indexOf("abc")) ;       // 2
console.log("ababcabcab".lastIndexOf("abc")) ;   // 5
console.log("ababcabcab".includes("abc")) ;       // true
console.log("ababcabcab".search(/abc/)) ;         // 2

// Case-insensitive search (normalize both sides)
function caseInsensitiveSearch(text, pattern) {
  return text.toLowerCase().indexOf(pattern.toLowerCase()) ;
}


//============= 11. GRAPH SEARCH (OVERVIEW) =========================================

// Searching is not only for arrays — finding a NODE or PATH in a graph is search.
// BFS:  O(V + E) — shortest path in UNWEIGHTED graphs; level-order
// DFS:  O(V + E) — connectivity, topological sort, cycle detection, backtracking
// Dijkstra: O((V + E) log V) — shortest path in WEIGHTED graphs (non-negative)
// A*:   Dijkstra + heuristic — faster in practice when a good heuristic exists
// Bidirectional search: search from both ends — meets in the middle
//
// These are graph algorithms in their own right (see the graph algorithms file),
// but conceptually they are "search" — they explore the graph to find a target.

function bfsSearch(graph, start, target) {
  const visited = new Set([start]) ;
  const queue = [start] ;
  let head = 0 ;
  while (head < queue.length) {
    const node = queue[head++] ;
    if (node === target) return true ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor) ;
        queue.push(neighbor) ;
      }
    }
  }
  return false ;
}

function dfsSearch(graph, start, target, visited = new Set()) {
  if (start === target) return true ;
  visited.add(start) ;
  for (const neighbor of graph.get(start) || []) {
    if (!visited.has(neighbor) && dfsSearch(graph, neighbor, target, visited)) return true ;
  }
  return false ;
}


//============= 12. COMMON PITFALLS (ALL SEARCHES) =========================================

// 1.  Binary search on UNSORTED data — silently wrong; always verify sortedness
// 2.  Off-by-one in binary search: use lo <= hi with hi = mid - 1, lo = mid + 1
// 3.  Infinite loop: with lo < hi, must use lo = mid + 1 or hi = mid (not mid - 1)
// 4.  Overflow: mid = (lo + hi) / 2 is safe in JS but use lo + ((hi-lo)>>1) by habit
// 5.  Comparator mismatch: sort with (a,b) => a - b but search with localeCompare
// 6.  JS default sort is lexicographic — [10, 9, 2].sort() => [10, 2, 9] — breaks binary search
// 7.  Duplicates: plain binary search returns ANY occurrence; use lower/upper bound
// 8.  Not found: return -1 or null consistently — document the sentinel
// 9.  NaN in array: NaN !== NaN — linear search never finds NaN; use Object.is or isNaN
// 10. -0 vs +0: === says equal; Map/Set use SameValueZero (treats them equal)
// 11. Object equality: {} === {} is false — linear search on objects needs a comparator
// 12. Hash table worst case O(n): adversarial keys or bad hash -> linear
// 13. Hash table no order: cannot do range/predecessor/successor queries
// 14. Mutable keys in hash table: changing a key after insertion makes it unreachable
// 15. Bloom filter false positives: never assume contains() === true means definitely present
// 16. Bloom filter cannot delete (needs counting variant)
// 17. Naive string search O(nm) on adversarial input ("aaaa...ab") — use KMP
// 18. KMP LPS array off-by-one — test with overlapping patterns ("aaa" in "aaaaa")
// 19. Rabin-Karp hash collision — always verify candidates character-by-character
// 20. Boyer-Moore bad-character alone can be O(nm) worst — full version uses good suffix
// 21. Interpolation search on skewed data — degrades to O(n); only for uniform keys
// 22. Exponential search requires sorted array — bound doubling assumes monotonic
// 23. Binary search the answer: predicate must be MONOTONIC (false...false, true...true)
// 24. Lower_bound/upper_bound: careful with hi = arr.length (exclusive) vs arr.length - 1
// 25. Rotated array search: compare arr[lo] <= arr[mid] to detect which half is sorted
// 26. String indexOf is not guaranteed O(n+m) — adversarial inputs can be slow
// 27. Case sensitivity: "Alice" !== "alice" — normalize if case-insensitive needed
// 28. Unicode: string indexing is UTF-16 code units, not code points — emoji/accents break
// 29. Regex catastrophic backtracking: avoid (a+)+ on long strings — use linear algorithms
// 30. Graph search without visited set -> infinite loop on cycles
// 31. BFS uses a QUEUE (FIFO) for shortest path; DFS uses a STACK (LIFO)
// 32. Dijkstra requires non-negative weights; negative weights need Bellman-Ford
// 33. Searching a linked list: O(n), no binary search possible (no random access)
// 34. Searching a tree: BST invariant must be maintained on insert; otherwise O(n)
// 35. Map vs Object: Map allows any key type; Object coerces keys to strings
// 36. Map preserves insertion order; Object integer keys are sorted — iteration order differs
// 37. WeakMap keys must be objects — primitives throw
// 38. Set.has vs Array.includes: Set is O(1), Array is O(n) — convert for many lookups
// 39. Large arrays: arr.includes in a loop is O(n²) — build a Set/Map first
// 40. Searching with NaN: [NaN].indexOf(NaN) => -1; [NaN].includes(NaN) => true