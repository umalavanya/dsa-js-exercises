//----------------------------------------------------------------------------------------------
//-------------------------- Algorithm Design Techniques in JavaScript ------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// An ALGORITHM DESIGN TECHNIQUE (also called a "strategy", "paradigm", or
// "algorithm design paradigm") is a GENERAL APPROACH for solving computational
// problems — a reusable template that you instantiate for a specific problem.
//
// Think of techniques as RECIPES for constructing algorithms:
//   - The technique tells you HOW to structure the solution
//   - You supply the problem-specific details (recurrence, state, choice, etc.)
//
// WHY STUDY DESIGN TECHNIQUES?
//   1.  Recognition:    identify which paradigm a new problem fits
//   2.  Reuse:          adapt a known technique instead of inventing from scratch
//   3.  Analysis:       each technique comes with a complexity-analysis framework
//   4.  Correctness:    each technique has a proof-of-correctness template
//                       (exchange argument, induction, invariant, etc.)
//   5.  Communication:  shared vocabulary ("this is a DP problem", "greedy works here")
//   6.  Interviews:     most coding-interview problems map to one of ~10 paradigms
//   7.  Optimization:   know when a faster paradigm applies
//   8.  Completeness:   know the limits — when no efficient algorithm exists (NP-hard)
//
// A DESIGN TECHNIQUE IS NOT AN ALGORITHM:
//   - "Merge sort" is an ALGORITHM (specific, concrete)
//   - "Divide and conquer" is a TECHNIQUE (general template — merge sort, quick sort,
//     binary search, Strassen's matrix multiplication all use it)
//
// The SAME problem can often be solved by MULTIPLE techniques:
//   - Fibonacci:  recursion, DP (top-down), DP (bottom-up), matrix exponentiation,
//                 closed form (Binet's formula), fast doubling
//   - Shortest path: BFS (unweighted), Dijkstra (greedy), Bellman-Ford (DP),
//                    Floyd-Warshall (DP), A* (heuristic search)
//   - Sorting:    divide and conquer (merge/quick), selection (heap), insertion,
//                 exchange (bubble), distribution (counting/radix/bucket)
//
// THE GOAL OF THIS FILE:
//   Provide a COMPLETE CLASSIFICATION of algorithm design techniques, with
//   working JavaScript examples for each major paradigm, plus a comparison guide
//   for choosing the right technique.
//
// NOTE: "Algorithm design techniques" is sometimes called "algorithm design
//   paradigms", "algorithm design methods", "algorithmic strategies", or
//   "problem-solving paradigms". The terminology overlaps; this file uses them
//   interchangeably and notes the most common name in each section.


//============= 2. CLASSIFICATION OVERVIEW =========================================

// Algorithm design techniques are classified along SEVERAL INDEPENDENT AXES:
//
// AXIS 1 — BY IMPLEMENTATION METHOD (how the algorithm is executed):
//   1.1  Recursion / Iteration
//   1.2  Procedural vs Object-Oriented vs Functional
//   1.3  Deterministic vs Randomized
//   1.4  Exact vs Approximate
//   1.5  Serial vs Parallel / Distributed
//   1.6  Online vs Offline
//
// AXIS 2 — BY DESIGN METHOD (the core problem-solving paradigm):
//   2.1  Brute Force (exhaustive search)
//   2.2  Divide and Conquer
//   2.3  Decrease and Conquer
//   2.4  Transform and Conquer
//   2.5  Dynamic Programming
//   2.6  Greedy
//   2.7  Backtracking
//   2.8  Branch and Bound
//   2.9  Randomized
//   2.10 Heuristic / Metaheuristic
//   2.11 Approximation
//   2.12 Reduction
//   2.13 Linear Programming / Mathematical Optimization
//   2.14 Data Structure-Driven (using specialized structures)
//   2.15 Pattern Matching / String Algorithms
//   2.16 Computational Geometry
//   2.17 Parallel / Concurrent
//   2.18 Space-Time Trade-off
//
// AXIS 3 — OTHER CLASSIFICATIONS:
//   3.1  By complexity class (P, NP, NP-hard, NP-complete, PSPACE, ...)
//   3.2  By problem type (search, optimization, decision, counting, enumeration)
//   3.3  By input model (static, streaming, dynamic, online)
//   3.4  By output guarantee (exact, approximate, probabilistic)
//   3.5  By memory model (in-place, O(1), O(n), external)
//   3.6  By adaptivity (adaptive, non-adaptive)
//   3.7  By determinism (deterministic, randomized, Las Vegas, Monte Carlo)
//   3.8  By time guarantee (worst-case, average-case, amortized, expected)
//   3.9  By paradigm family (imperative, declarative, constraint-based)
//   3.10 By domain (graph, string, geometric, numeric, combinatorial, ...)
//
// A COMPLETE CLASSIFICATION OF ONE ALGORITHM:
//   Example — QuickSort:
//     Implementation:  Recursive, deterministic (or randomized pivot), in-place
//     Design method:   Divide and Conquer
//     Complexity:      O(n log n) average, O(n²) worst
//     Problem type:    Sorting (optimization)
//     Memory:          O(log n) stack
//     Adaptivity:      Non-adaptive (standard); hybrid variants adapt
//     Determinism:     Deterministic (standard); randomized pivot variant
//     Domain:          Comparison-based sorting


//============= 3. CLASSIFICATION BY IMPLEMENTATION METHOD =========================================

// This axis asks: HOW is the algorithm IMPLEMENTED/EXECUTED?
// It is orthogonal to the design method — a divide-and-conquer algorithm can be
// implemented recursively OR iteratively; a greedy algorithm can be deterministic
// OR randomized.

//---------------- 3.1 Recursive vs Iterative -----------------
// RECURSIVE:  the algorithm calls itself on smaller subproblems
//   - Natural for divide and conquer, backtracking, tree/graph traversal
//   - Uses the CALL STACK for state
//   - Risk: stack overflow for deep recursion (n > ~10^4 in JS by default)
//   - JS engines do NOT optimize tail calls (except in strict mode Safari historically)
//   - Examples: merge sort, quick sort, tree traversal, backtracking (N-Queens),
//     binary search (recursive), Fibonacci (naive), DFS
//
// ITERATIVE:  the algorithm uses loops (for/while/do-while)
//   - Natural for simple scans, linear search, dynamic programming (bottom-up)
//   - Uses explicit variables for state — no call stack overhead
//   - No stack overflow risk
//   - Examples: bubble sort, insertion sort, binary search (iterative), BFS,
//     bottom-up DP, two-pointer techniques
//
// HYBRID:  recursion + iteration (e.g., recursion with iterative base case,
//   or iterative DFS with an explicit stack)
//   - Iterative DFS: simulate recursion with an explicit stack
//   - Examples: iterative merge sort (bottom-up), iterative quick sort (with stack)

// DEMO — Recursive vs Iterative Fibonacci:
function fibRecursive(n) {
  if (n <= 1) return n ;
  return fibRecursive(n - 1) + fibRecursive(n - 2) ;   // O(2^n) — exponential!
}
function fibIterative(n) {
  if (n <= 1) return n ;
  let a = 0, b = 1 ;
  for (let i = 2; i <= n; i++) { [a, b] = [b, a + b] ; }
  return b ;   // O(n) — linear
}
console.log(fibRecursive(10)) ;  // 55
console.log(fibIterative(10)) ;  // 55

// DEMO — Recursive vs Iterative DFS (explicit stack):
function dfsRecursive(graph, node, visited = new Set()) {
  visited.add(node) ;
  for (const neighbor of graph.get(node) || []) {
    if (!visited.has(neighbor)) dfsRecursive(graph, neighbor, visited) ;
  }
  return visited ;
}
function dfsIterative(graph, start) {
  const visited = new Set() ;
  const stack = [start] ;
  while (stack.length) {
    const node = stack.pop() ;
    if (visited.has(node)) continue ;
    visited.add(node) ;
    for (const neighbor of graph.get(node) || []) stack.push(neighbor) ;
  }
  return visited ;
}

//---------------- 3.2 Procedural vs Object-Oriented vs Functional -----------------
// PROCEDURAL:  functions operating on data (the default in JS)
// OBJECT-ORIENTED:  data + methods encapsulated in classes
//   - Useful for stateful algorithms (iterators, data structures)
//   - Example: a PriorityQueue class used by Dijkstra
// FUNCTIONAL:  pure functions, immutable data, higher-order functions
//   - map/filter/reduce, function composition, monads
//   - Example: functional sorting with .sort() and comparators

// DEMO — Procedural style:
function sumProcedural(arr) {
  let total = 0 ;
  for (let i = 0; i < arr.length; i++) total += arr[i] ;
  return total ;
}
// DEMO — Functional style:
function sumFunctional(arr) {
  return arr.reduce((acc, x) => acc + x, 0) ;
}
console.log(sumProcedural([1, 2, 3, 4])) ;  // 10
console.log(sumFunctional([1, 2, 3, 4])) ;  // 10

//---------------- 3.3 Deterministic vs Randomized -----------------
// DETERMINISTIC:  same input -> same output, always
//   - Examples: bubble sort, binary search, Dijkstra, KMP
// RANDOMIZED:  uses random numbers; output/behavior may vary across runs
//   - Las Vegas:  always correct, but time may vary (e.g., randomized quickselect)
//   - Monte Carlo: may be incorrect with small probability (e.g., Miller-Rabin primality)
//   - Examples: randomized quick sort (random pivot), randomized quickselect,
//     Miller-Rabin, randomized incremental construction, Monte Carlo tree search
//   - WHY:  avoids worst-case input (randomization makes worst case unlikely)
//           simpler solutions to problems with no known deterministic efficient algorithm

// DEMO — Deterministic quickselect (bad pivot = first element):
function quickselectBad(arr, k) {
  const copy = [...arr] ;
  const select = (lo, hi) => {
    if (lo >= hi) return copy[lo] ;
    const pivot = copy[lo] ;   // BAD pivot on sorted input -> O(n²)
    let i = lo ;
    for (let j = lo + 1; j <= hi; j++) {
      if (copy[j] < pivot) { i++ ; [copy[i], copy[j]] = [copy[j], copy[i]] ; }
    }
    [copy[lo], copy[i]] = [copy[i], copy[lo]] ;
    if (i === k) return copy[i] ;
    return i > k ? select(lo, i - 1) : select(i + 1, hi) ;
  } ;
  return select(0, copy.length - 1) ;
}
// DEMO — Randomized quickselect (random pivot — avoids worst case):
function quickselectRandom(arr, k) {
  const copy = [...arr] ;
  const select = (lo, hi) => {
    if (lo >= hi) return copy[lo] ;
    const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
    [copy[lo], copy[randIdx]] = [copy[randIdx], copy[lo]] ;
    const pivot = copy[lo] ;
    let i = lo ;
    for (let j = lo + 1; j <= hi; j++) {
      if (copy[j] < pivot) { i++ ; [copy[i], copy[j]] = [copy[j], copy[i]] ; }
    }
    [copy[lo], copy[i]] = [copy[i], copy[lo]] ;
    if (i === k) return copy[i] ;
    return i > k ? select(lo, i - 1) : select(i + 1, hi) ;
  } ;
  return select(0, copy.length - 1) ;
}

// DEMO — Miller-Rabin primality test (Monte Carlo — probabilistic):
function isProbablePrime(n, k = 20) {
  if (n < 2) return false ;
  if (n < 4) return true ;
  if (n % 2 === 0) return false ;
  // Write n-1 = d * 2^s with d odd
  let d = n - 1, s = 0 ;
  while (d % 2 === 0) { d /= 2 ; s++ ; }
  // Witness loop
  const modPow = (base, exp, mod) => {
    let result = 1n ;
    let b = BigInt(base) % BigInt(mod) ;
    let e = BigInt(exp) ;
    const m = BigInt(mod) ;
    while (e > 0n) {
      if (e & 1n) result = (result * b) % m ;
      b = (b * b) % m ;
      e >>= 1n ;
    }
    return Number(result) ;
  } ;
  for (let i = 0; i < k; i++) {
    const a = 2 + Math.floor(Math.random() * (n - 3)) ;
    let x = modPow(a, d, n) ;
    if (x === 1 || x === n - 1) continue ;
    let composite = true ;
    for (let r = 1; r < s; r++) {
      x = (x * x) % n ;
      if (x === n - 1) { composite = false ; break ; }
    }
    if (composite) return false ;
  }
  return true ;
}
console.log(isProbablePrime(97)) ;      // true
console.log(isProbablePrime(100)) ;     // false

//---------------- 3.4 Exact vs Approximate -----------------
// EXACT:  always returns the optimal/correct answer
//   - Examples: KMP, Dijkstra, binary search, merge sort
// APPROXIMATE:  returns a near-optimal answer (often with a guarantee)
//   - Approximation algorithms: k-approximation (e.g., 2-approx for vertex cover)
//   - Heuristics: no worst-case guarantee (e.g., greedy TSP tour)
//   - Randomized approximation: (1 ± ε) guarantee with high probability
//   - Streaming algorithms: approximate counts, quantiles, frequencies
//   - Examples: TSP heuristics (nearest neighbor, 2-opt), Bloom filters,
//     count-min sketch, hyperloglog (distinct count), k-means clustering
//   - WHY:  many problems are NP-hard — exact is infeasible for large inputs

// DEMO — 2-approximation for minimum vertex cover (greedy — approximate):
function vertexCoverApprox(edges) {
  const cover = new Set() ;
  const remaining = edges.slice() ;
  while (remaining.length > 0) {
    const [u, v] = remaining[0] ;
    cover.add(u) ; cover.add(v) ;
    // Remove all edges incident to u or v
    for (let i = remaining.length - 1; i >= 0; i--) {
      if (remaining[i][0] === u || remaining[i][1] === u ||
          remaining[i][0] === v || remaining[i][1] === v) {
        remaining.splice(i, 1) ;
      }
    }
  }
  return cover ;
}
console.log([...vertexCoverApprox([[1, 2], [2, 3], [3, 4], [4, 1]])]) ; // cover

//---------------- 3.5 Serial vs Parallel / Distributed -----------------
// SERIAL:        one operation at a time (standard algorithms)
// PARALLEL:      multiple operations simultaneously (multi-core, GPU, SIMD)
//   - Examples: parallel merge sort, parallel prefix (scan), map-reduce
// DISTRIBUTED:   across multiple machines (MapReduce, Spark, Hadoop)
//   - Examples: distributed sorting (TeraSort), distributed graph processing
//   - JavaScript: Web Workers (browser), worker_threads (Node.js), GPU.js
//   - THIS FILE focuses on SERIAL algorithms — parallel is a separate topic.

// DEMO — Web Worker usage sketch (Node.js worker_threads):
//   const { Worker } = require('worker_threads') ;
//   const worker = new Worker('./sort-worker.js', { workerData: largeArray }) ;
//   worker.on('message', sorted => console.log(sorted)) ;
//   (Requires a separate worker file — not shown here.)

//---------------- 3.6 Online vs Offline -----------------
// ONLINE:   the algorithm processes input as it arrives — one element at a time
//   - Must answer queries without seeing future input
//   - Examples: online algorithms for caching (LRU), scheduling, ski rental,
//     streaming median (two heaps), online matching
//   - Competitive ratio: compare to the best offline algorithm (with full input)
// OFFLINE:  the algorithm sees the entire input before answering
//   - Examples: most sorting algorithms, dynamic programming, divide and conquer
//   - Can make globally optimal decisions

// DEMO — Online median (two heaps — must handle stream one element at a time):
class OnlineMedian {
  constructor() {
    this.low = [] ;    // max-heap (negated)
    this.high = [] ;   // min-heap
  }
  add(x) {
    // Push to low, then move max of low to high, then balance
    this._pushMax(this.low, x) ;
    this._pushMin(this.high, -this._popMax(this.low)) ;
    if (this.low.length < this.high.length) {
      this._pushMax(this.low, -this._popMin(this.high)) ;
    }
  }
  median() {
    if (this.low.length > this.high.length) return this.low[0] ;
    return (this.low[0] + (-this.high[0])) / 2 ;
  }
  _pushMax(h, x) {
    h.push(x) ;
    let i = h.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (h[p] >= h[i]) break ;
      [h[p], h[i]] = [h[i], h[p]] ; i = p ;
    }
  }
  _popMax(h) {
    const top = h[0], last = h.pop() ;
    if (h.length) {
      h[0] = last ;
      let i = 0, n = h.length ;
      while (true) {
        let large = i, l = 2 * i + 1, r = 2 * i + 2 ;
        if (l < n && h[l] > h[large]) large = l ;
        if (r < n && h[r] > h[large]) large = r ;
        if (large === i) break ;
        [h[i], h[large]] = [h[large], h[i]] ; i = large ;
      }
    }
    return top ;
  }
  _pushMin(h, x) {
    h.push(x) ;
    let i = h.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (h[p] <= h[i]) break ;
      [h[p], h[i]] = [h[i], h[p]] ; i = p ;
    }
  }
  _popMin(h) {
    const top = h[0], last = h.pop() ;
    if (h.length) {
      h[0] = last ;
      let i = 0, n = h.length ;
      while (true) {
        let small = i, l = 2 * i + 1, r = 2 * i + 2 ;
        if (l < n && h[l] < h[small]) small = l ;
        if (r < n && h[r] < h[small]) small = r ;
        if (small === i) break ;
        [h[i], h[small]] = [h[small], h[i]] ; i = small ;
      }
    }
    return top ;
  }
}
const om = new OnlineMedian() ;
[5, 3, 8, 1, 9, 2].forEach(x => om.add(x)) ;
console.log(om.median()) ;  // 3.5

//---------------- 3.7 Summary Table — Implementation Method -----------------
// METHOD           | DESCRIPTION                                | EXAMPLES
// -----------------|--------------------------------------------|---------------------------------
// Recursive        | Self-calling on subproblems                | merge sort, DFS, backtracking
// Iterative        | Loops + explicit state                     | BFS, bottom-up DP, bubble sort
// Hybrid           | Mix of both                                | iterative quicksort, TimSort
// Procedural       | Functions + data                           | most algorithms
// Object-Oriented  | Classes encapsulating state                | PriorityQueue for Dijkstra
// Functional       | Pure functions + immutability              | map/reduce/filter pipelines
// Deterministic    | Same input -> same output                  | bubble sort, KMP, Dijkstra
// Randomized       | Uses randomness (Las Vegas / Monte Carlo)  | quickselect, Miller-Rabin
// Exact            | Optimal/correct answer                     | Dijkstra, KMP
// Approximate      | Near-optimal with guarantees               | 2-approx vertex cover, Bloom filter
// Serial           | One operation at a time                    | most algorithms
// Parallel         | Simultaneous operations                    | parallel merge sort, map-reduce
// Online           | Streaming, one element at a time           | online median, LRU cache
// Offline          | Full input known                           | sorting, DP


//============= 4. CLASSIFICATION BY DESIGN METHOD =========================================

// This is the CORE classification — the problem-solving PARADIGM.
// Each paradigm is a general template for constructing an algorithm.

//---------------- 4.1 Brute Force (Exhaustive Search) -----------------
// IDEA: try EVERY possible solution, check if it's valid/correct, keep the best.
//   - Also called: exhaustive search, direct search, "generate and test"
//   - Time:  O(b^n) or O(n!) — exponential — only for small inputs
//   - Space: O(1) or O(n) (recursion stack)
//   - Pros:  simple, always correct, works for any problem
//   - Cons:  exponential — infeasible for large n
//   - Use:   small inputs, baseline for comparison, when no better is known
//
// EXAMPLES:
//   - Linear search — O(n) (brute-force search in an array)
//   - Naive string matching — O(nm)
//   - Selection sort — O(n²)
//   - Bubble sort — O(n²)
//   - Generate all permutations — O(n!)
//   - N-Queens (brute force: all n^n placements) — O(n^n)
//   - Subset sum (brute force: all 2^n subsets) — O(2^n)
//   - Traveling Salesman (all (n-1)! tours) — O(n!)
//   - Brute-force password cracking

// DEMO — Brute-force two-sum (check all pairs): O(n²)
function twoSumBrute(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) return [i, j] ;
    }
  }
  return null ;
}
console.log(twoSumBrute([2, 7, 11, 15], 9)) ;  // [0, 1]

// DEMO — Brute-force maximum subarray sum (all subarrays): O(n²)
function maxSubarrayBrute(arr) {
  let best = -Infinity ;
  for (let i = 0; i < arr.length; i++) {
    let sum = 0 ;
    for (let j = i; j < arr.length; j++) {
      sum += arr[j] ;
      best = Math.max(best, sum) ;
    }
  }
  return best ;
}
console.log(maxSubarrayBrute([-2, 1, -3, 4, -1, 2, 1, -5, 4])) ; // 6

// DEMO — Brute-force all subsets (power set): O(2^n)
function allSubsets(arr) {
  const result = [] ;
  const n = arr.length ;
  for (let mask = 0; mask < (1 << n); mask++) {
    const subset = [] ;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(arr[i]) ;
    }
    result.push(subset) ;
  }
  return result ;
}
console.log(allSubsets([1, 2, 3])) ;
// [[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]

// DEMO — Brute-force N-Queens (check all placements): O(n^n)
function nQueensBrute(n) {
  const solutions = [] ;
  const board = new Array(n).fill(-1) ;
  const valid = () => {
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (board[i] === board[j]) return false ;
        if (Math.abs(board[i] - board[j]) === j - i) return false ;
      }
    }
    return true ;
  } ;
  const place = (col) => {
    if (col === n) { if (valid()) solutions.push([...board]) ; return ; }
    for (let row = 0; row < n; row++) { board[col] = row ; place(col + 1) ; }
  } ;
  place(0) ;
  return solutions ;
}
console.log(nQueensBrute(4).length) ;  // 2

//---------------- 4.2 Divide and Conquer -----------------
// IDEA: divide the problem into INDEPENDENT subproblems, solve each recursively,
//       COMBINE the solutions.
//   - THREE STEPS: Divide, Conquer, Combine
//   - Time:  often O(n log n) or O(n) via the Master Theorem:
//            T(n) = a·T(n/b) + f(n)
//   - Key:   subproblems are INDEPENDENT (unlike DP, which has overlapping subproblems)
//   - Space: O(log n) recursion stack (typical)
//   - Examples:
//     * Merge sort          — T(n) = 2T(n/2) + O(n) = O(n log n)
//     * Quick sort          — average T(n) = 2T(n/2) + O(n) = O(n log n)
//     * Binary search       — T(n) = T(n/2) + O(1) = O(log n)
//     * Strassen's matrix multiply — O(n^2.807)
//     * Karatsuba multiplication    — O(n^1.585)
//     * Fast Fourier Transform (FFT) — O(n log n)
//     * Closest pair of points — O(n log n)
//     * Maximum subarray (divide-conquer version) — O(n log n)
//     * Power function x^n — T(n) = T(n/2) + O(1) = O(log n)
//     * Median of medians (selection) — O(n)

// DEMO — Merge sort (divide and conquer):
function mergeSort(arr) {
  if (arr.length <= 1) return arr ;
  const mid = arr.length >> 1 ;
  const left = mergeSort(arr.slice(0, mid)) ;
  const right = mergeSort(arr.slice(mid)) ;
  return merge(left, right) ;
}
function merge(left, right) {
  const result = [] ;
  let i = 0, j = 0 ;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]) ;
    else result.push(right[j++]) ;
  }
  return result.concat(left.slice(i), right.slice(j)) ;
}
console.log(mergeSort([5, 1, 4, 2, 8, 3])) ; // [1, 2, 3, 4, 5, 8]

// DEMO — Binary search (divide and conquer — one subproblem):
function binarySearch(arr, target, lo = 0, hi = arr.length - 1) {
  if (lo > hi) return -1 ;
  const mid = lo + ((hi - lo) >> 1) ;
  if (arr[mid] === target) return mid ;
  if (arr[mid] < target) return binarySearch(arr, target, mid + 1, hi) ;
  return binarySearch(arr, target, lo, mid - 1) ;
}
console.log(binarySearch([1, 2, 3, 4, 5, 6, 7], 5)) ; // 4

// DEMO — Power function x^n (fast exponentiation via divide and conquer):
function power(x, n) {
  if (n === 0) return 1 ;
  if (n < 0) return 1 / power(x, -n) ;
  const half = power(x, Math.floor(n / 2)) ;
  if (n % 2 === 0) return half * half ;
  return half * half * x ;
}
console.log(power(2, 10)) ;  // 1024 (only O(log n) multiplications!)

// DEMO — Maximum subarray (divide and conquer): O(n log n)
function maxSubarrayDC(arr, lo = 0, hi = arr.length - 1) {
  if (lo === hi) return arr[lo] ;
  const mid = (lo + hi) >> 1 ;
  const leftMax = maxSubarrayDC(arr, lo, mid) ;
  const rightMax = maxSubarrayDC(arr, mid + 1, hi) ;
  // Best crossing subarray
  let leftSum = -Infinity, sum = 0 ;
  for (let i = mid; i >= lo; i--) { sum += arr[i] ; leftSum = Math.max(leftSum, sum) ; }
  let rightSum = -Infinity ; sum = 0 ;
  for (let i = mid + 1; i <= hi; i++) { sum += arr[i] ; rightSum = Math.max(rightSum, sum) ; }
  return Math.max(leftMax, rightMax, leftSum + rightSum) ;
}
console.log(maxSubarrayDC([-2, 1, -3, 4, -1, 2, 1, -5, 4])) ; // 6

// DEMO — Closest pair of points (divide and conquer): O(n log n)
function closestPair(points) {
  const n = points.length ;
  if (n <= 3) {
    let best = Infinity ;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const d = Math.hypot(points[i][0] - points[j][0], points[i][1] - points[j][1]) ;
        best = Math.min(best, d) ;
      }
    }
    return best ;
  }
  const sortedX = points.slice().sort((a, b) => a[0] - b[0]) ;
  const sortedY = points.slice().sort((a, b) => a[1] - b[1]) ;
  const recurse = (px, py) => {
    const m = px.length ;
    if (m <= 3) {
      let best = Infinity ;
      for (let i = 0; i < m; i++) {
        for (let j = i + 1; j < m; j++) {
          const d = Math.hypot(px[i][0] - px[j][0], px[i][1] - px[j][1]) ;
          best = Math.min(best, d) ;
        }
      }
      return best ;
    }
    const mid = m >> 1 ;
    const midX = px[mid][0] ;
    const leftX = px.slice(0, mid), rightX = px.slice(mid) ;
    const leftY = py.filter(p => p[0] <= midX) ;
    const rightY = py.filter(p => p[0] > midX) ;
    const d = Math.min(recurse(leftX, leftY), recurse(rightX, rightY)) ;
    // Check strip around the dividing line
    const strip = py.filter(p => Math.abs(p[0] - midX) < d) ;
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length && strip[j][1] - strip[i][1] < d; j++) {
        d = Math.min(d, Math.hypot(strip[i][0] - strip[j][0], strip[i][1] - strip[j][1])) ;
      }
    }
    return d ;
  } ;
  return recurse(sortedX, sortedY) ;
}
console.log(closestPair([[1, 1], [2, 2], [3, 3], [10, 10]])) ; // ~1.414

// MASTER THEOREM (for divide and conquer recurrences):
//   T(n) = a·T(n/b) + f(n),  where f(n) = O(n^d)
//   - If d < log_b(a):  T(n) = O(n^log_b(a))       (leaves dominate)
//   - If d = log_b(a):  T(n) = O(n^d · log n)      (balanced)
//   - If d > log_b(a):  T(n) = O(n^d)              (root dominates)
//   Examples:
//     - Merge sort: T(n) = 2T(n/2) + O(n) -> a=2, b=2, d=1 -> log_2(2) = 1 = d -> O(n log n)
//     - Binary search: T(n) = T(n/2) + O(1) -> a=1, b=2, d=0 -> log_2(1) = 0 = d -> O(log n)
//     - Strassen: T(n) = 7T(n/2) + O(n²) -> a=7, b=2, d=2 -> log_2(7) ≈ 2.807 > 2 -> O(n^2.807)
//     - Naive matrix multiply: T(n) = 8T(n/2) + O(n²) -> a=8, b=2, d=2 -> log_2(8) = 3 > 2 -> O(n³)

//---------------- 4.3 Decrease and Conquer -----------------
// IDEA: reduce the problem to a SMALLER instance (by 1 or by a constant factor)
//       and solve recursively. Similar to divide and conquer but only ONE
//       subproblem (not multiple independent ones).
//   - DECREASE BY A CONSTANT:  insertion sort, topological sort (remove a node)
//   - DECREASE BY A CONSTANT FACTOR:  binary search, power function, Josephus
//   - VARIABLE-SIZE DECREASE:  Euclid's GCD (size shrinks unpredictably)
//   - DIFFERENCE from D&C:  D&C has multiple subproblems; decrease-and-conquer
//     has ONE subproblem (the rest is handled by constant work)
//   - Examples:
//     * Binary search      — decrease by half — O(log n)
//     * Insertion sort     — decrease by 1 — O(n²)
//     * Selection sort     — decrease by 1 — O(n²)
//     * Heap sort          — decrease by 1 (extract max) — O(n log n)
//     * Topological sort   — remove nodes one by one — O(V + E)
//     * Euclid's GCD       — decrease by variable amount — O(log n)
//     * Josephus problem   — decrease by 1 per step — O(n)
//     * Power function     — decrease by half — O(log n)

// DEMO — Euclid's GCD (decrease and conquer — variable decrease):
function gcd(a, b) {
  while (b !== 0) { [a, b] = [b, a % b] ; }
  return a ;
}
console.log(gcd(48, 18)) ;  // 6

// DEMO — Insertion sort (decrease by 1):
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i] ;
    let j = i - 1 ;
    while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j] ; j-- ; }
    arr[j + 1] = key ;
  }
  return arr ;
}
console.log(insertionSort([5, 1, 4, 2, 8, 3])) ; // [1, 2, 3, 4, 5, 8]

//---------------- 4.4 Transform and Conquer -----------------
// IDEA: transform the problem into a DIFFERENT problem that is EASIER to solve,
//       solve the transformed problem, then (optionally) transform the solution back.
//   - THREE VARIATIONS:
//     1. INSTANCE SIMPLIFICATION:  transform the instance to a simpler one
//        (e.g., presorting, Gaussian elimination, heaps for priority queues)
//     2. REPRESENTATION CHANGE:  transform the data structure
//        (e.g., balanced BST, heap, hash table, bit vector)
//     3. PROBLEM REDUCTION:  transform to a known problem
//        (e.g., reduce 2-SAT to SCC, reduce TSP to Hamiltonian cycle)
//   - Examples:
//     * Presorting       — sort first, then solve — e.g., element uniqueness, closest pair
//     * Heap sort        — transform array to heap (representation change)
//     * Binary search    — presorting enables binary search
//     * Gaussian elimination — transform linear system to triangular form
//     * Horner's rule    — transform polynomial evaluation
//     * Fast Fourier Transform — transform convolution to pointwise multiplication
//     * Reduction: 3-SAT -> clique, vertex cover -> independent set, etc.

// DEMO — Presorting: find if all elements are unique (O(n log n) via sort vs O(n²) brute)
function allUniqueBrute(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return false ;
    }
  }
  return true ;
}
function allUniqueSort(arr) {
  const sorted = [...arr].sort((a, b) => a - b) ;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) return false ;
  }
  return true ;
}
console.log(allUniqueSort([3, 1, 4, 1, 5])) ;  // false
console.log(allUniqueSort([3, 1, 4, 2, 5])) ;  // true

// DEMO — Presorting: find if two elements sum to target (O(n log n) with two pointers)
function twoSumSort(arr, target) {
  const sorted = [...arr].sort((a, b) => a - b) ;
  let lo = 0, hi = sorted.length - 1 ;
  while (lo < hi) {
    const sum = sorted[lo] + sorted[hi] ;
    if (sum === target) return [sorted[lo], sorted[hi]] ;
    if (sum < target) lo++ ;
    else hi-- ;
  }
  return null ;
}
console.log(twoSumSort([2, 7, 11, 15], 9)) ;  // [2, 7]

// DEMO — Horner's rule (transform polynomial evaluation to O(n) from O(n²)):
function evalPolyNaive(coeffs, x) {
  let result = 0 ;
  for (let i = 0; i < coeffs.length; i++) {
    result += coeffs[i] * Math.pow(x, i) ;   // pow is O(log i)
  }
  return result ;
}
function evalPolyHorner(coeffs, x) {
  let result = 0 ;
  for (let i = coeffs.length - 1; i >= 0; i--) {
    result = result * x + coeffs[i] ;        // O(n) total
  }
  return result ;
}
console.log(evalPolyHorner([1, 2, 3], 2)) ;  // 1 + 4 + 12 = 17

//---------------- 4.5 Dynamic Programming -----------------
// IDEA: solve overlapping subproblems ONCE, store the results (memoization or
//       tabulation), and reuse them.
//   - TWO REQUIREMENTS:
//     1. OPTIMAL SUBSTRUCTURE: optimal solution = optimal solutions to subproblems
//     2. OVERLAPPING SUBPROBLEMS: same subproblem solved repeatedly
//   - TWO APPROACHES:
//     * TOP-DOWN (memoization): recursion + cache (Map/array)
//     * BOTTOM-UP (tabulation): iterative, fill a table in order
//   - Time:  polynomial (typically O(n), O(n²), O(nW), O(n·m))
//   - Space: O(n) to O(n²) — the DP table (can often be optimized to O(1) or O(n))
//   - Examples:
//     * Fibonacci, factorial, binomial coefficients
//     * 0/1 knapsack, unbounded knapsack
//     * Longest common subsequence (LCS), longest increasing subsequence (LIS)
//     * Edit distance (Levenshtein)
//     * Matrix chain multiplication
//     * Floyd-Warshall (all-pairs shortest path)
//     * Bellman-Ford (single-source shortest path with negative weights)
//     * Optimal binary search tree
//     * Coin change, rod cutting, egg dropping
//     * TSP (Held-Karp: O(n²·2^n))
//     * Word break, palindrome partitioning

// DEMO — Fibonacci with memoization (top-down DP): O(n)
const fibMemo = (() => {
  const memo = new Map() ;
  const fib = (n) => {
    if (n <= 1) return n ;
    if (memo.has(n)) return memo.get(n) ;
    const result = fib(n - 1) + fib(n - 2) ;
    memo.set(n, result) ;
    return result ;
  } ;
  return fib ;
})() ;
console.log(fibMemo(40)) ;  // 102334155 (fast!)

// DEMO — 0/1 Knapsack (bottom-up DP): O(nW)
function knapsack(weights, values, W) {
  const n = weights.length ;
  const dp = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0)) ;
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      dp[i][w] = dp[i - 1][w] ;   // skip item i
      if (w >= weights[i - 1]) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - weights[i - 1]] + values[i - 1]) ;
      }
    }
  }
  return dp[n][W] ;
}
console.log(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7)) ;  // 9 (items 3+4 or 5+1)

// DEMO — Longest Common Subsequence (LCS): O(nm)
function lcs(s1, s2) {
  const m = s1.length, n = s2.length ;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) ;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1 ;
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]) ;
    }
  }
  return dp[m][n] ;
}
console.log(lcs("ABCBDAB", "BDCABA")) ;  // 4

// DEMO — Edit Distance (Levenshtein): O(nm)
function editDistance(s1, s2) {
  const m = s1.length, n = s2.length ;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) ;
  for (let i = 0; i <= m; i++) dp[i][0] = i ;
  for (let j = 0; j <= n; j++) dp[0][j] = j ;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) dp[i][j] = dp[i - 1][j - 1] ;
      else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]) ;
    }
  }
  return dp[m][n] ;
}
console.log(editDistance("kitten", "sitting")) ;  // 3

// DEMO — Longest Increasing Subsequence (LIS): O(n log n) via binary search
function lis(arr) {
  const tails = [] ;
  for (const x of arr) {
    let lo = 0, hi = tails.length ;
    while (lo < hi) {
      const mid = (lo + hi) >> 1 ;
      if (tails[mid] < x) lo = mid + 1 ;
      else hi = mid ;
    }
    tails[lo] = x ;
  }
  return tails.length ;
}
console.log(lis([10, 9, 2, 5, 3, 7, 101, 18])) ;  // 4 (2, 3, 7, 18)

// DEMO — Coin Change (minimum coins): bottom-up DP
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity) ;
  dp[0] = 0 ;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1) ;
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount] ;
}
console.log(coinChange([1, 5, 10, 25], 30)) ;  // 2 (25 + 5)

// DEMO — Floyd-Warshall (all-pairs shortest path): O(V³)
function floydWarshall(adj) {
  const n = adj.length ;
  const dist = adj.map(row => row.slice()) ;
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j] ;
        }
      }
    }
  }
  return dist ;
}
const INF = Infinity ;
console.log(floydWarshall([
  [0, 3, INF, 7],
  [8, 0, 2, INF],
  [5, INF, 0, 1],
  [2, INF, INF, 0]
])) ;
// [[0, 3, 5, 6], [7, 0, 2, 3], [5, 8, 0, 1], [2, 5, 7, 0]]

//---------------- 4.6 Greedy -----------------
// IDEA: at each step, make the LOCALLY OPTIMAL choice — hope it leads to a
//       GLOBALLY OPTIMAL solution. Never reconsider.
//   - REQUIREMENTS:
//     1. OPTIMAL SUBSTRUCTURE (same as DP)
//     2. GREEDY CHOICE PROPERTY: a locally optimal choice is part of some global optimum
//   - PROOF TECHNIQUES: exchange argument, "greedy stays ahead", induction
//   - Time:  often O(n log n) — sorting dominates, or O(n) with pre-sorted input
//   - Examples:
//     * Activity selection / interval scheduling (by earliest finish)
//     * Huffman coding (merge two smallest — priority queue)
//     * Fractional knapsack (by value/weight ratio)
//     * Minimum spanning trees: Kruskal (by edge weight), Prim (by edge to tree)
//     * Shortest path: Dijkstra (by distance — non-negative weights)
//     * Coin change (canonical coin systems only — e.g., 1, 5, 10, 25)
//     * Jump game (max reach)
//     * Gas station
//     * Meeting rooms / interval partitioning
//     * Task scheduling with deadlines (by deadline)
//   - CAUTION: greedy FAILS for many problems (0/1 knapsack, TSP, general coin change)
//     — verify the greedy choice property before using it!

// DEMO — Activity selection (greedy by earliest finish): O(n log n)
function activitySelection(activities) {
  // activities = [[start, end], ...]
  const sorted = activities.slice().sort((a, b) => a[1] - b[1]) ;
  const selected = [] ;
  let lastEnd = -Infinity ;
  for (const [start, end] of sorted) {
    if (start >= lastEnd) { selected.push([start, end]) ; lastEnd = end ; }
  }
  return selected ;
}
console.log(activitySelection([[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]])) ;
// [[1,4],[5,7],[8,11],[12,16]]

// DEMO — Fractional knapsack (greedy by value/weight ratio): O(n log n)
function fractionalKnapsack(items, W) {
  // items = [{weight, value}, ...]
  const sorted = items.slice().sort((a, b) => (b.value / b.weight) - (a.value / a.weight)) ;
  let total = 0 ;
  for (const item of sorted) {
    if (item.weight <= W) { total += item.value ; W -= item.weight ; }
    else { total += item.value * (W / item.weight) ; break ; }
  }
  return total ;
}
console.log(fractionalKnapsack([{weight: 10, value: 60}, {weight: 20, value: 100}, {weight: 30, value: 120}], 50)) ;
// 240

// DEMO — Huffman coding (greedy — merge two smallest frequencies):
class MinHeap {
  constructor() { this.heap = [] ; }
  push(x) {
    this.heap.push(x) ;
    let i = this.heap.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (this.heap[p].freq <= this.heap[i].freq) break ;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]] ; i = p ;
    }
  }
  pop() {
    const top = this.heap[0], last = this.heap.pop() ;
    if (this.heap.length) {
      this.heap[0] = last ;
      let i = 0, n = this.heap.length ;
      while (true) {
        let small = i, l = 2 * i + 1, r = 2 * i + 2 ;
        if (l < n && this.heap[l].freq < this.heap[small].freq) small = l ;
        if (r < n && this.heap[r].freq < this.heap[small].freq) small = r ;
        if (small === i) break ;
        [this.heap[i], this.heap[small]] = [this.heap[small], this.heap[i]] ; i = small ;
      }
    }
    return top ;
  }
  size() { return this.heap.length ; }
}
function huffmanCoding(frequencies) {
  const heap = new MinHeap() ;
  for (const [char, freq] of Object.entries(frequencies)) heap.push({ char, freq }) ;
  while (heap.size() > 1) {
    const left = heap.pop(), right = heap.pop() ;
    heap.push({ char: null, freq: left.freq + right.freq, left, right }) ;
  }
  const codes = {} ;
  const traverse = (node, code) => {
    if (!node) return ;
    if (node.char !== null) { codes[node.char] = code ; return ; }
    traverse(node.left, code + "0") ;
    traverse(node.right, code + "1") ;
  } ;
  traverse(heap.pop(), "") ;
  return codes ;
}
console.log(huffmanCoding({ a: 5, b: 9, c: 12, d: 13, e: 16, f: 45 })) ;
// { a: "1100", b: "1101", c: "100", d: "101", e: "111", f: "0" }

// DEMO — Greedy failure: 0/1 knapsack (greedy by ratio can be wrong)
// items: [{w:10,v:60}, {w:20,v:100}, {w:30,v:120}], W=50
// Greedy by ratio picks 60+100 = 160 (ratio 6, 5, 4) but optimal is 100+120 = 220
// -> 0/1 knapsack needs DP, not greedy!

// DEMO — Greedy failure: coin change with non-canonical coins
function coinChangeGreedy(coins, amount) {
  const sorted = coins.slice().sort((a, b) => b - a) ;
  let count = 0, remaining = amount ;
  for (const c of sorted) {
    count += Math.floor(remaining / c) ;
    remaining %= c ;
  }
  return remaining === 0 ? count : -1 ;
}
console.log(coinChangeGreedy([1, 3, 4], 6)) ;  // 2 (4+1+1 = 3 coins? wait) -> 3 coins
// Optimal: 3+3 = 2 coins. Greedy: 4+1+1 = 3 coins. GREEDY FAILS!
console.log(coinChange([1, 3, 4], 6)) ;        // 2 (DP finds optimal)

//---------------- 4.7 Backtracking -----------------
// IDEA: build a solution INCREMENTALLY; when a partial solution CANNOT be extended
//       to a valid solution, BACKTRACK (undo the last choice) and try another option.
//   - STATE-SPACE TREE: the tree of all partial solutions
//   - PRUNING: avoid exploring branches that cannot lead to a valid solution
//   - Time:  O(b^n) worst — exponential — but pruning makes it fast in practice
//   - Space: O(n) recursion stack (plus state)
//   - Examples:
//     * N-Queens, Sudoku solver
//     * Subset sum, partition problem
//     * Hamiltonian cycle / path
//     * Graph coloring
//     * Word break, regex matching
//     * Generate all permutations, combinations, subsets
//     * Maze solving, rat in a maze
//     * Crossword / word search
//     * Constraint satisfaction problems (CSPs)

// DEMO — N-Queens (backtracking with pruning): O(n!)
function nQueens(n) {
  const solutions = [] ;
  const board = new Array(n).fill(-1) ;
  const isValid = (row, col) => {
    for (let i = 0; i < row; i++) {
      if (board[i] === col) return false ;                        // same column
      if (Math.abs(board[i] - col) === row - i) return false ;    // same diagonal
    }
    return true ;
  } ;
  const place = (row) => {
    if (row === n) { solutions.push([...board]) ; return ; }
    for (let col = 0; col < n; col++) {
      if (isValid(row, col)) {
        board[row] = col ;
        place(row + 1) ;
        board[row] = -1 ;   // BACKTRACK
      }
    }
  } ;
  place(0) ;
  return solutions ;
}
console.log(nQueens(8).length) ;  // 92 (all solutions for 8-queens)

// DEMO — Subset Sum (backtracking with pruning):
function subsetSum(arr, target) {
  const result = [] ;
  const subset = [] ;
  const search = (i, remaining) => {
    if (remaining === 0) { result.push([...subset]) ; return ; }
    if (i === arr.length || remaining < 0) return ;
    subset.push(arr[i]) ;
    search(i + 1, remaining - arr[i]) ;
    subset.pop() ;                      // BACKTRACK
    search(i + 1, remaining) ;          // skip arr[i]
  } ;
  search(0, target) ;
  return result ;
}
console.log(subsetSum([3, 34, 4, 12, 5, 2], 9)) ; // [[4, 5], [3, 4, 2]]

// DEMO — Sudoku solver (backtracking):
function solveSudoku(board) {
  const isSafe = (row, col, num) => {
    for (let c = 0; c < 9; c++) if (board[row][c] === num) return false ;
    for (let r = 0; r < 9; r++) if (board[r][col] === num) return false ;
    const boxRow = Math.floor(row / 3) * 3, boxCol = Math.floor(col / 3) * 3 ;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (board[boxRow + r][boxCol + c] === num) return false ;
      }
    }
    return true ;
  } ;
  const solve = () => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isSafe(row, col, num)) {
              board[row][col] = num ;
              if (solve()) return true ;
              board[row][col] = 0 ;   // BACKTRACK
            }
          }
          return false ;
        }
      }
    }
    return true ;
  } ;
  solve() ;
  return board ;
}
const puzzle = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
] ;
console.log(solveSudoku(puzzle)[0]) ;  // [5, 3, 4, 6, 7, 8, 9, 1, 2]

// DEMO — Permutations (backtracking):
function permutations(arr) {
  const result = [] ;
  const used = new Array(arr.length).fill(false) ;
  const current = [] ;
  const backtrack = () => {
    if (current.length === arr.length) { result.push([...current]) ; return ; }
    for (let i = 0; i < arr.length; i++) {
      if (used[i]) continue ;
      used[i] = true ; current.push(arr[i]) ;
      backtrack() ;
      current.pop() ; used[i] = false ;   // BACKTRACK
    }
  } ;
  backtrack() ;
  return result ;
}
console.log(permutations([1, 2, 3]).length) ;  // 6

//---------------- 4.8 Branch and Bound -----------------
// IDEA: like backtracking, but for OPTIMIZATION problems — maintain a bound on the
//       best possible solution in each subtree; PRUNE branches that cannot beat
//       the current best.
//   - BOUNDING FUNCTION: estimate the best solution in a subtree
//   - PRUNING: discard subtrees whose bound is worse than the current best
//   - SEARCH ORDER: often best-first (priority queue) or depth-first
//   - Time:  exponential worst — but pruning can be dramatic
//   - Space: O(n) recursion + best solution
//   - Examples:
//     * Traveling Salesman (TSP) — bound via MST or assignment relaxation
//     * 0/1 Knapsack — bound via fractional knapsack
//     * Assignment problem (Hungarian algorithm uses B&B idea)
//     * Job scheduling with deadlines
//     * Integer linear programming (branch and bound)
//     * Maximum clique, minimum vertex cover

// DEMO — Branch and Bound for 0/1 Knapsack (with fractional bound):
function knapsackBB(weights, values, W) {
  const n = weights.length ;
  // Sort by value/weight ratio descending (for better bound)
  const items = weights.map((w, i) => ({ w, v: values[i], ratio: values[i] / w }))
    .sort((a, b) => b.ratio - a.ratio) ;
  let best = 0 ;
  const bound = (i, remaining, currentValue) => {
    let b = currentValue ;
    let cap = remaining ;
    for (let j = i; j < n; j++) {
      if (items[j].w <= cap) { b += items[j].v ; cap -= items[j].w ; }
      else { b += items[j].v * (cap / items[j].w) ; break ; }
    }
    return b ;
  } ;
  const search = (i, remaining, currentValue) => {
    if (currentValue > best) best = currentValue ;
    if (i === n) return ;
    if (bound(i, remaining, currentValue) <= best) return ;   // PRUNE
    // Take item i (if it fits)
    if (items[i].w <= remaining) {
      search(i + 1, remaining - items[i].w, currentValue + items[i].v) ;
    }
    // Skip item i
    search(i + 1, remaining, currentValue) ;
  } ;
  search(0, W, 0) ;
  return best ;
}
console.log(knapsackBB([1, 3, 4, 5], [1, 4, 5, 7], 7)) ;  // 9

// DEMO — Branch and Bound for TSP (sketch — bounds via 1-tree relaxation):
// (Full TSP B&B is complex; here's a simplified nearest-neighbor + bound sketch.)
function tspNearestNeighbor(dist) {
  const n = dist.length ;
  const visited = new Set([0]) ;
  const tour = [0] ;
  let total = 0 ;
  while (visited.size < n) {
    const last = tour[tour.length - 1] ;
    let best = -1, bestDist = Infinity ;
    for (let j = 0; j < n; j++) {
      if (!visited.has(j) && dist[last][j] < bestDist) {
        bestDist = dist[last][j] ; best = j ;
      }
    }
    visited.add(best) ; tour.push(best) ; total += bestDist ;
  }
  total += dist[tour[tour.length - 1]][0] ;   // return to start
  return { tour, total } ;
}

//---------------- 4.9 Randomized -----------------
// IDEA: use RANDOM choices to avoid worst-case inputs, simplify algorithms, or
//       find solutions where deterministic methods are complex.
//   - LAS VEGAS:    always correct, running time varies (e.g., randomized quickselect)
//   - MONTE CARLO:  may be incorrect with small probability (e.g., Miller-Rabin)
//   - EXPECTED TIME:  analyzed over random choices
//   - Examples:
//     * Randomized quick sort (random pivot)
//     * Randomized quickselect
//     * Miller-Rabin primality
//     * Randomized incremental construction (Delaunay triangulation, linear programming)
//     * Monte Carlo tree search (AlphaGo, game AI)
//     * Randomized contraction (Karger's min-cut)
//     * Randomized load balancing, hashing (SipHash)
//     * Reservoir sampling (random sample from a stream)
//     * Simulated annealing, genetic algorithms (metaheuristics — see 4.10)

// DEMO — Reservoir sampling (random k samples from a stream in O(n) time, O(k) space):
function reservoirSampling(stream, k) {
  const reservoir = stream.slice(0, k) ;
  for (let i = k; i < stream.length; i++) {
    const j = Math.floor(Math.random() * (i + 1)) ;
    if (j < k) reservoir[j] = stream[i] ;
  }
  return reservoir ;
}
console.log(reservoirSampling([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3)) ; // random 3

// DEMO — Karger's randomized min-cut (simplified):
function kargerMinCut(edges, n) {
  const parent = Array.from({ length: n }, (_, i) => i) ;
  const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x])) ;
  const union = (a, b) => { const ra = find(a), rb = find(b) ; if (ra !== rb) parent[ra] = rb ; } ;
  const remaining = edges.slice() ;
  let vertices = n ;
  while (vertices > 2) {
    const idx = Math.floor(Math.random() * remaining.length) ;
    const [u, v] = remaining[idx] ;
    const ru = find(u), rv = find(v) ;
    if (ru === rv) { remaining.splice(idx, 1) ; continue ; }
    union(u, v) ;
    vertices-- ;
    // Remove self-loops
    for (let i = remaining.length - 1; i >= 0; i--) {
      const [a, b] = remaining[i] ;
      if (find(a) === find(b)) remaining.splice(i, 1) ;
    }
  }
  return remaining.length ;
}
console.log(kargerMinCut([[0,1],[0,2],[1,2],[1,3],[2,3],[3,4]], 5)) ; // min cut ~2 (random)

//---------------- 4.10 Heuristic / Metaheuristic -----------------
// IDEA: approximate optimization techniques that use problem-specific knowledge
//       (heuristics) or general-purpose search strategies (metaheuristics).
//   - HEURISTIC:  problem-specific rule of thumb (no guarantee)
//     * Nearest neighbor (TSP)
//     * Greedy (often a heuristic for NP-hard problems)
//   - METAHEURISTIC:  general-purpose framework for optimization
//     * Simulated annealing (SA)
//     * Genetic algorithms (GA)
//     * Tabu search
//     * Ant colony optimization (ACO)
//     * Particle swarm optimization (PSO)
//     * Local search (hill climbing)
//   - Time:  depends on iterations/budget — anytime algorithms
//   - Space: O(n)
//   - Use:   NP-hard problems where exact is infeasible; large search spaces
//   - CAUTION: no optimality guarantee — quality depends on tuning

// DEMO — Hill climbing (local search — simple metaheuristic):
function hillClimbing(start, neighborFn, scoreFn, maxIterations = 1000) {
  let current = start ;
  let currentScore = scoreFn(current) ;
  for (let i = 0; i < maxIterations; i++) {
    const neighbors = neighborFn(current) ;
    let improved = false ;
    for (const neighbor of neighbors) {
      const neighborScore = scoreFn(neighbor) ;
      if (neighborScore > currentScore) {
        current = neighbor ;
        currentScore = neighborScore ;
        improved = true ;
        break ;
      }
    }
    if (!improved) break ;   // local optimum
  }
  return { solution: current, score: currentScore } ;
}
// Example: maximize x*(10-x) for x in [0, 10] — optimum at x=5
console.log(hillClimbing(0, x => [x - 1, x + 1].filter(v => v >= 0 && v <= 10), x => x * (10 - x))) ;

// DEMO — Simulated annealing (accepts worse solutions with decreasing probability):
function simulatedAnnealing(start, neighborFn, scoreFn, iterations = 1000) {
  let current = start ;
  let currentScore = scoreFn(current) ;
  let best = current, bestScore = currentScore ;
  const T0 = 100, alpha = 0.99 ;
  let T = T0 ;
  for (let i = 0; i < iterations; i++) {
    const neighbor = neighborFn(current) ;
    const neighborScore = scoreFn(neighbor) ;
    const delta = neighborScore - currentScore ;
    if (delta > 0 || Math.random() < Math.exp(delta / T)) {
      current = neighbor ;
      currentScore = neighborScore ;
      if (currentScore > bestScore) { best = current ; bestScore = currentScore ; }
    }
    T *= alpha ;
  }
  return { solution: best, score: bestScore } ;
}
console.log(simulatedAnnealing(0, x => x + Math.random() * 2 - 1, x => x * (10 - x))) ;

//---------------- 4.11 Approximation -----------------
// IDEA: for NP-hard problems, find a solution within a provable factor of optimal.
//   - k-APPROXIMATION:  solution <= k * optimal (minimization)
//   - PTAS:             polynomial-time approximation scheme — (1+ε) for any ε > 0
//   - FPTAS:            fully polynomial-time approximation scheme — poly in 1/ε
//   - Examples:
//     * 2-approx vertex cover (greedy maximal matching)
//     * 2-approx TSP (MST-based)
//     * 3/2-approx TSP (Christofides)
//     * FPTAS knapsack (round values)
//     * 2-approx set cover (greedy)
//     * PTAS for Euclidean TSP
//   - Time:  polynomial — often O(n log n) or O(n²)
//   - Space: O(n)

// DEMO — 2-approximation for TSP via MST:
function tspApprox2(dist) {
  const n = dist.length ;
  // Build MST (Prim's)
  const inMST = new Array(n).fill(false) ;
  const key = new Array(n).fill(Infinity) ;
  const parent = new Array(n).fill(-1) ;
  key[0] = 0 ;
  for (let i = 0; i < n; i++) {
    let u = -1 ;
    for (let j = 0; j < n; j++) if (!inMST[j] && (u === -1 || key[j] < key[u])) u = j ;
    inMST[u] = true ;
    for (let v = 0; v < n; v++) {
      if (!inMST[v] && dist[u][v] < key[v]) { key[v] = dist[u][v] ; parent[v] = u ; }
    }
  }
  // Preorder traversal of MST gives a 2-approximation
  const adj = Array.from({ length: n }, () => []) ;
  for (let v = 1; v < n; v++) { adj[parent[v]].push(v) ; adj[v].push(parent[v]) ; }
  const tour = [] ;
  const visited = new Set() ;
  const dfs = (u) => {
    visited.add(u) ; tour.push(u) ;
    for (const v of adj[u]) if (!visited.has(v)) dfs(v) ;
  } ;
  dfs(0) ;
  let total = 0 ;
  for (let i = 0; i < n; i++) total += dist[tour[i]][tour[(i + 1) % n]] ;
  return { tour, total } ;
}
console.log(tspApprox2([
  [0, 10, 15, 20],
  [10, 0, 35, 25],
  [15, 35, 0, 30],
  [20, 25, 30, 0]
])) ;

//---------------- 4.12 Reduction -----------------
// IDEA: transform problem A into problem B (which has a known algorithm), solve B,
//       and translate the answer back.
//   - Many-to-one reduction:  A <= B  (solve A by solving B)
//   - REDUCTION IS THE BASIS OF NP-COMPLETENESS:  problem A is NP-hard if every
//     problem in NP reduces to A in polynomial time
//   - Examples:
//     * 2-SAT -> SCC (strongly connected components) in implication graph
//     * 3-SAT -> clique problem
//     * Vertex cover -> independent set (complement)
//     * Hamiltonian cycle -> TSP (set edge weights to 1/0)
//     * Maximum bipartite matching -> max flow
//     * Sorting -> element uniqueness (after sorting, check adjacent)
//     * Longest common subsequence -> edit distance (with substitutions disallowed)
//   - PRACTICAL: recognize a known problem, then use its algorithm

// DEMO — Reduce 2-SAT to SCC (implication graph):
// (Simplified sketch — full 2-SAT solver is complex but uses SCC.)
// 2-SAT: each clause (a OR b) becomes two implications: ¬a -> b and ¬b -> a.
// Then find SCCs; formula is satisfiable iff no variable and its negation are in
// the same SCC.

// DEMO — Reduce vertex cover to independent set (complement):
function vertexCoverToIndependentSet(edges, n) {
  // Find a vertex cover (any). Its complement is an independent set.
  const cover = new Set() ;
  for (const [u, v] of edges) { cover.add(u) ; cover.add(v) ; }
  const independentSet = [] ;
  for (let i = 0; i < n; i++) if (!cover.has(i)) independentSet.push(i) ;
  return independentSet ;
}

//---------------- 4.13 Linear Programming / Mathematical Optimization -----------------
// IDEA: formulate the problem as minimizing/maximizing a linear objective subject
//       to linear constraints. Use the SIMPLEX algorithm or interior-point methods.
//   - LP:  polynomial time (interior point), practical (simplex)
//   - ILP:  integer linear programming — NP-hard, solved with branch-and-bound/cutting planes
//   - Examples:
//     * Production planning, diet problem, transportation
//     * Max flow (LP formulation)
//     * Shortest path (LP)
//     * Network flow, scheduling
//     * Resource allocation
//   - JavaScript: LP libraries exist (e.g., "javascript-lp-solver" on npm)
//   - This is a specialized field — use libraries in practice.

// DEMO — Simple LP via "javascript-lp-solver" (conceptual — not implemented here):
//   const solver = require("javascript-lp-solver") ;
//   const model = {
//     optimize: "profit",
//     opType: "max",
//     constraints: { wood: { max: 300 }, labor: { max: 110 } },
//     variables: {
//       table: { profit: 5, wood: 2, labor: 1 },
//       chair: { profit: 3, wood: 1, labor: 1 }
//     }
//   } ;
//   console.log(solver.Solve(model)) ;

//---------------- 4.14 Data Structure-Driven -----------------
// IDEA: the algorithm is built around a specialized DATA STRUCTURE that makes
//       the operations efficient.
//   - Examples:
//     * Heap sort, priority queues (heap)
//     * Hash table lookup (hash table)
//     * Trie operations (trie)
//     * Segment tree range queries, Fenwick tree prefix sums
//     * Disjoint set union (union-find)
//     * Balanced BST (AVL, Red-Black)
//     * Suffix tree / array (string queries)
//     * Bloom filter (probabilistic membership)
//   - Choosing the right data structure IS the design decision

// DEMO — Segment tree for range sum queries (data structure-driven):
class SegmentTree {
  constructor(arr) {
    this.n = arr.length ;
    this.tree = new Array(4 * this.n).fill(0) ;
    this._build(arr, 1, 0, this.n - 1) ;
  }
  _build(arr, node, lo, hi) {
    if (lo === hi) { this.tree[node] = arr[lo] ; return ; }
    const mid = (lo + hi) >> 1 ;
    this._build(arr, 2 * node, lo, mid) ;
    this._build(arr, 2 * node + 1, mid + 1, hi) ;
    this.tree[node] = this.tree[2 * node] + this.tree[2 * node + 1] ;
  }
  query(lo, hi) { return this._query(1, 0, this.n - 1, lo, hi) ; }
  _query(node, nodeLo, nodeHi, lo, hi) {
    if (lo > nodeHi || hi < nodeLo) return 0 ;
    if (lo <= nodeLo && nodeHi <= hi) return this.tree[node] ;
    const mid = (nodeLo + nodeHi) >> 1 ;
    return this._query(2 * node, nodeLo, mid, lo, hi) +
           this._query(2 * node + 1, mid + 1, nodeHi, lo, hi) ;
  }
}
const st = new SegmentTree([1, 3, 5, 7, 9, 11]) ;
console.log(st.query(1, 3)) ;  // 15 (3 + 5 + 7)

// DEMO — Disjoint Set Union (Union-Find) for Kruskal's MST (data structure-driven):
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i) ;
    this.rank = new Array(n).fill(0) ;
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]) ;
    return this.parent[x] ;
  }
  union(a, b) {
    const ra = this.find(a), rb = this.find(b) ;
    if (ra === rb) return false ;
    if (this.rank[ra] < this.rank[rb]) this.parent[ra] = rb ;
    else if (this.rank[ra] > this.rank[rb]) this.parent[rb] = ra ;
    else { this.parent[rb] = ra ; this.rank[ra]++ ; }
    return true ;
  }
}
function kruskal(edges, n) {
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]) ;
  const uf = new UnionFind(n) ;
  const mst = [] ;
  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) mst.push([u, v, w]) ;
  }
  return mst ;
}
console.log(kruskal([[0,1,1],[1,2,2],[0,2,3],[2,3,4]], 4)) ; // [[0,1,1],[1,2,2],[2,3,4]]

//---------------- 4.15 Pattern Matching / String Algorithms -----------------
// IDEA: specialized techniques for STRING problems — KMP, Boyer-Moore, Rabin-Karp,
//       Aho-Corasick, suffix trees/arrays, tries, Z-algorithm.
//   - See the String Algorithms file for full details
//   - Core idea: preprocess the pattern (KMP failure function, DFA) or the text
//     (suffix tree) to enable O(n+m) or O(m) queries
//   - Examples: grep, search engines, DNA analysis, spell check, lexers

// DEMO — KMP (pattern preprocessing — see String Algorithms file):
function buildLPS(pattern) {
  const lps = new Array(pattern.length).fill(0) ;
  let len = 0, i = 1 ;
  while (i < pattern.length) {
    if (pattern[i] === pattern[len]) { lps[i] = ++len ; i++ ; }
    else if (len > 0) len = lps[len - 1] ;
    else { lps[i] = 0 ; i++ ; }
  }
  return lps ;
}
function kmpSearch(text, pattern) {
  const lps = buildLPS(pattern) ;
  const matches = [] ;
  let i = 0, j = 0 ;
  while (i < text.length) {
    if (text[i] === pattern[j]) { i++ ; j++ ; }
    if (j === pattern.length) { matches.push(i - j) ; j = lps[j - 1] ; }
    else if (i < text.length && text[i] !== pattern[j]) {
      if (j !== 0) j = lps[j - 1] ; else i++ ;
    }
  }
  return matches ;
}
console.log(kmpSearch("ababcabcab", "abc")) ;  // [2, 5]

//---------------- 4.16 Computational Geometry -----------------
// IDEA: algorithms for geometric problems — points, lines, polygons, convex hulls.
//   - Examples:
//     * Convex hull: Graham scan (greedy + sort), Jarvis march (gift wrapping)
//     * Closest pair of points (divide and conquer) — O(n log n)
//     * Line segment intersection (sweep line) — O((n+k) log n)
//     * Polygon triangulation (ear clipping, dynamic programming)
//     * Point in polygon (ray casting)
//     * Voronoi diagram, Delaunay triangulation
//     * KD-tree for nearest neighbor
//   - Often combines sorting, divide and conquer, and geometric primitives

// DEMO — Convex hull (Graham scan — sort + stack):
function convexHull(points) {
  const sorted = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]) ;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]) ;
  const lower = [] ;
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop() ;
    }
    lower.push(p) ;
  }
  const upper = [] ;
  for (let i = sorted.length - 1; i >= 0; i--) {
    const p = sorted[i] ;
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop() ;
    }
    upper.push(p) ;
  }
  lower.pop() ; upper.pop() ;
  return lower.concat(upper) ;
}
console.log(convexHull([[0, 0], [1, 1], [2, 2], [2, 0], [1, 0.5]])) ;
// [[0,0],[2,0],[2,2]]

//---------------- 4.17 Parallel / Concurrent -----------------
// IDEA: exploit multiple processors/cores/threads to speed up computation.
//   - Examples:
//     * Parallel merge sort, parallel prefix (scan), parallel matrix multiplication
//     * MapReduce (distributed), Spark
//     * GPU computing (CUDA, WebGL)
//     * Concurrent hash tables, concurrent skip lists
//   - In JavaScript: Web Workers, worker_threads (Node.js)
//   - Challenges: synchronization, load balancing, data races, communication overhead

// DEMO — Parallel prefix sum (scan) concept (sequential simulation):
function prefixSum(arr) {
  const result = [0] ;
  for (let i = 0; i < arr.length; i++) result.push(result[i] + arr[i]) ;
  return result ;
}
console.log(prefixSum([1, 2, 3, 4])) ;  // [0, 1, 3, 6, 10]
// Parallel prefix sum (Hillis-Steele) does this in O(log n) parallel steps:
//   for d = 1, 2, 4, ...:  a[i] += a[i - d] (in parallel)

//---------------- 4.18 Space-Time Trade-off -----------------
// IDEA: trade MEMORY for SPEED (precompute/cache) or TIME for SPACE (recompute).
//   - MEMOIZATION / TABULATION:  store DP results — O(n) space for O(1) lookup
//   - PRECOMPUTATION:  build tables, indexes (suffix arrays, hash tables, prefix sums)
//   - CACHING:  store frequent results
//   - LOOKUP TABLES:  replace computation with array lookup (e.g., sin/cos tables)
//   - BIT VECTORS / BITSETS:  compress boolean arrays (space saving)
//   - Examples:
//     * Prefix sums (O(n) space) -> O(1) range sum queries
//     * Sparse table (O(n log n) space) -> O(1) RMQ queries
//     * Hash table (O(n) space) -> O(1) lookups vs O(log n) binary search
//     * Memoization (O(n) space) -> avoid recomputation
//     * Suffix array (O(n) space) -> O(log n) substring queries
//     * Bloom filter (O(m) bits) -> O(k) membership (probabilistic)

// DEMO — Prefix sums (space-time trade-off: O(n) space for O(1) range queries):
function buildPrefixSum(arr) {
  const prefix = new Array(arr.length + 1).fill(0) ;
  for (let i = 0; i < arr.length; i++) prefix[i + 1] = prefix[i] + arr[i] ;
  return prefix ;
}
function rangeSum(prefix, lo, hi) {
  return prefix[hi + 1] - prefix[lo] ;   // O(1) after O(n) precompute!
}
const prefix = buildPrefixSum([1, 2, 3, 4, 5]) ;
console.log(rangeSum(prefix, 1, 3)) ;  // 9 (2 + 3 + 4)

// DEMO — Sparse table (O(n log n) space for O(1) range min queries):
class SparseTable {
  constructor(arr) {
    this.n = arr.length ;
    this.log = new Array(this.n + 1).fill(0) ;
    for (let i = 2; i <= this.n; i++) this.log[i] = this.log[i >> 1] + 1 ;
    const k = this.log[this.n] + 1 ;
    this.table = Array.from({ length: k }, () => new Array(this.n).fill(Infinity)) ;
    for (let i = 0; i < this.n; i++) this.table[0][i] = arr[i] ;
    for (let j = 1; j < k; j++) {
      for (let i = 0; i + (1 << j) <= this.n; i++) {
        this.table[j][i] = Math.min(this.table[j - 1][i], this.table[j - 1][i + (1 << (j - 1))]) ;
      }
    }
  }
  query(lo, hi) {
    const k = this.log[hi - lo + 1] ;
    return Math.min(this.table[k][lo], this.table[k][hi - (1 << k) + 1]) ;
  }
}
const sparse = new SparseTable([3, 1, 4, 1, 5, 9, 2, 6]) ;
console.log(sparse.query(2, 5)) ;  // 1 (min of [4, 1, 5, 9])

//---------------- 4.19 Summary Table — Design Methods -----------------
// METHOD             | CORE IDEA                     | TIME TYPICAL | SPACE   | PROOF TECHNIQUE
// -------------------|-------------------------------|--------------|---------|-------------------------
// Brute Force        | Try all possibilities         | O(b^n)       | O(1)-O(n)| direct check
// Divide & Conquer   | Split, solve, combine         | O(n log n)   | O(log n) | Master Theorem
// Decrease & Conquer | Reduce to one smaller problem | O(log n)-O(n²)| O(log n)| recurrence
// Transform & Conquer| Change representation/problem | depends      | depends | reduction
// Dynamic Programming| Cache overlapping subproblems | O(n²)-O(n³)  | O(n²)   | optimal substructure + induction
// Greedy             | Locally optimal choice        | O(n log n)   | O(n)    | exchange argument
// Backtracking       | Incremental + undo            | O(b^n)       | O(n)    | state-space tree
// Branch & Bound     | Backtrack + pruning bound     | O(b^n)       | O(n)    | bounding + pruning
// Randomized         | Random choices                | expected poly| O(n)    | probabilistic analysis
// Heuristic          | Rule of thumb                 | varies       | O(n)    | empirical
// Metaheuristic      | General search framework      | varies       | O(n)    | empirical
// Approximation      | Within k of optimal           | poly         | O(n)    | approximation ratio proof
// Reduction          | Transform to known problem    | depends      | depends | reduction proof
// Linear Programming | Linear objective + constraints| poly         | O(nm)   | LP duality
// Data Structure     | Specialized structure         | O(log n)-O(1)| O(n)    | amortized analysis
// String Algorithms  | Preprocess pattern/text       | O(n+m)       | O(m)-O(n)| invariant / prefix function
// Computational Geom.| Geometric primitives          | O(n log n)   | O(n)    | geometric invariant
// Parallel           | Multiple processors           | O(log n)     | O(n)    | work-depth model
// Space-Time Tradeoff| Precompute/cache              | O(1) query   | O(n)-O(n²)| space analysis


//============= 5. OTHER CLASSIFICATIONS =========================================

// Beyond "implementation method" and "design method", algorithms are classified
// along many other axes. These are important for understanding algorithm properties
// and choosing the right approach.

//---------------- 5.1 By Complexity Class -----------------
// P:        problems solvable in polynomial time by a deterministic algorithm
//           (sorting, shortest path, linear programming, primality testing)
// NP:       problems whose solutions can be VERIFIED in polynomial time
//           (SAT, TSP, clique, vertex cover, Hamiltonian cycle)
// NP-complete: problems in NP that are as hard as any in NP (SAT, 3-SAT, clique,
//           vertex cover, subset sum, Hamiltonian cycle, TSP — decision version)
// NP-hard:  at least as hard as NP-complete (may not be in NP itself)
//           (TSP optimization, halting problem, optimization versions)
// PSPACE:   solvable in polynomial SPACE (generalized games, QBF)
// EXPTIME:  solvable in exponential time (some games, verification of circuits)
// P = NP?    famous open question — if P = NP, all NP problems become tractable
//
// PRACTICAL IMPLICATIONS:
//   - If a problem is in P: find the best polynomial algorithm
//   - If a problem is NP-hard: use approximation, heuristics, or exploit small instances
//   - Reduction: to show a problem is NP-hard, reduce a known NP-hard problem to it

//---------------- 5.2 By Problem Type -----------------
// SEARCH:       find a solution (linear search, binary search, graph search, backtracking)
// OPTIMIZATION: find the best solution (sorting, shortest path, TSP, scheduling)
// DECISION:     answer yes/no (primality, connectivity, satisfiability)
// COUNTING:     count solutions (count paths, count inversions, #SAT)
// ENUMERATION:  list all solutions (all permutations, all subsets, all paths)
// CONSTRUCTION: build an object satisfying constraints (Sudoku, SAT assignment)

//---------------- 5.3 By Input Model -----------------
// STATIC:       full input given upfront (most algorithms)
// STREAMING:    input arrives one element at a time, O(1) or O(polylog) memory
//               (reservoir sampling, Bloom filter, count-min sketch, online median)
// DYNAMIC:      input changes over time (insert/delete) — dynamic data structures
// ONLINE:       decisions must be made without seeing future input
// OFFLINE:      full input known before decisions

//---------------- 5.4 By Output Guarantee -----------------
// EXACT:        always the optimal/correct answer (Dijkstra, KMP, merge sort)
// APPROXIMATE:  within a factor of optimal (2-approx vertex cover, PTAS)
// PROBABILISTIC: correct with high probability (Miller-Rabin, Monte Carlo)
// HEURISTIC:    no guarantee (greedy TSP, hill climbing)
// ANYTIME:      can be interrupted at any time with a valid (possibly suboptimal) answer
//               (simulated annealing, branch and bound with time limit)

//---------------- 5.5 By Memory Model -----------------
// IN-PLACE:     O(1) extra space (bubble sort, heap sort, quickselect)
// O(log n):     recursion stack (merge sort, quick sort, binary search recursive)
// O(n):         extra array (merge sort, counting sort, DP with 1D table)
// O(n²):        DP table (Floyd-Warshall, edit distance)
// EXTERNAL:     data on disk, minimize I/O (external merge sort, B-tree)
// CACHE-AWARE:  optimized for memory hierarchy (cache-oblivious algorithms)

//---------------- 5.6 By Adaptivity -----------------
// ADAPTIVE:     faster on already-sorted / nearly-sorted / structured input
//               (insertion sort, TimSort, bubble sort with early exit)
// NON-ADAPTIVE: same time regardless of input order (selection sort, heap sort)
// SELF-ADJUSTING:  adapts to access patterns (move-to-front, splay trees)

//---------------- 5.7 By Determinism -----------------
// DETERMINISTIC:  same input -> same output (bubble sort, Dijkstra)
// RANDOMIZED:     uses random bits (Las Vegas: correct, variable time;
//                 Monte Carlo: possibly incorrect, fixed time)
// PROBABILISTIC:  output is a distribution (sampling algorithms, Monte Carlo)

//---------------- 5.8 By Time Guarantee -----------------
// WORST-CASE:   upper bound on ALL inputs (merge sort O(n log n))
// AVERAGE-CASE: expected time over a distribution of inputs (quick sort O(n log n))
// AMORTIZED:    average per operation over a SEQUENCE of operations
//               (dynamic array append O(1) amortized; splay tree O(log n) amortized)
// EXPECTED:     expected time over the algorithm's OWN randomness (randomized quickselect)
// BEST-CASE:    lower bound on easiest input (rarely the focus)
// SMOOTH ANALYSIS: interpolates between worst and average based on input "smoothness"

//---------------- 5.9 By Paradigm Family -----------------
// IMPERATIVE:     explicit steps, mutation (C, most JS)
// DECLARATIVE:    describe what, not how (SQL, regex, Prolog, Haskell)
// FUNCTIONAL:     pure functions, immutability (Haskell, Lisp; JS functional style)
// OBJECT-ORIENTED: encapsulate state and behavior (Java, C++; JS classes)
// LOGIC:          declarative constraints, resolution (Prolog)
// CONSTRAINT:     declare constraints, solve (CP-SAT, SMT)
// DATAFLOW:       data flows through operations (MapReduce, TensorFlow)
// EVENT-DRIVEN:   react to events (UI, Node.js callbacks)

//---------------- 5.10 By Domain -----------------
// SORTING:        merge sort, quick sort, heap sort, counting sort, radix sort
// SEARCHING:      binary search, linear search, hash lookup, BST search
// GRAPH:          BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal, Prim
// STRING:         KMP, Boyer-Moore, Rabin-Karp, Aho-Corasick, suffix trees
// GEOMETRIC:      convex hull, closest pair, line intersection, Voronoi
// NUMERIC:        FFT, matrix multiplication, numerical integration, ODE solvers
// COMBINATORIAL:  permutations, combinations, backtracking, branch and bound
// PROBABILISTIC:  sampling, MCMC, randomized algorithms
// OPTIMIZATION:   linear programming, gradient descent, simulated annealing
// CRYPTOGRAPHIC:  RSA, AES, SHA, elliptic curve
// COMPRESSION:    Huffman, LZ77/LZ78/LZW, arithmetic coding
// MACHINE LEARNING: gradient descent, backpropagation, EM, k-means

//---------------- 5.11 By Correctness Proof Technique -----------------
// LOOP INVARIANT:      invariant holds before/after each loop iteration
//                       (insertion sort, binary search, selection sort)
// INDUCTION:           base case + inductive step (recursive algorithms)
// EXCHANGE ARGUMENT:   if an optimal solution doesn't use greedy choice, swap to make
//                       it use greedy choice without worsening (greedy algorithms)
// "GREEDY STAYS AHEAD":  prove greedy is at least as good as any other at every step
// REDUCTION:           transform to a known correct problem
// RECURRENCE SOLVING:  Master Theorem, substitution, recursion tree
// AMORTIZED ANALYSIS:  potential method, accounting method (dynamic arrays, splay trees)
// PIGEONHOLE PRINCIPLE:  if n items in m boxes, some box has ≥ n/m items
// ADVERSARY ARGUMENT:  construct worst-case input for lower bounds
// INFORMATION-THEORETIC: comparison sort lower bound Ω(n log n) via decision trees

//---------------- 5.12 By Lower Bound (Optimality) -----------------
// COMPARISON SORT:      Ω(n log n) — merge sort, heap sort are optimal
// SELECTION (median):   Ω(n) — quickselect is optimal in average, median-of-medians worst
// SEARCHING (sorted):   Ω(log n) — binary search is optimal
// SEARCHING (unsorted): Ω(n) — linear search is optimal
// MATRIX MULTIPLICATION: Ω(n²) trivially; best known O(n^2.372...) (Coppersmith-Winograd)
// CONVEX HULL:          Ω(n log n) — Graham scan is optimal
// CLOSEST PAIR:         Ω(n log n) — divide and conquer is optimal
// ELEMENT UNIQUENESS:   Ω(n log n) — lower bound in comparison model

//---------------- 5.13 By Space-Time Trade-off -----------------
// MORE SPACE, LESS TIME:   hash table (O(n) space, O(1) lookup vs O(log n) binary search)
//                          memoization (O(n) space, O(1) vs exponential recomputation)
//                          prefix sums (O(n) space, O(1) range query)
//                          suffix array (O(n) space, O(m log n) query vs O(nm) naive)
// MORE TIME, LESS SPACE:   recomputation (no memoization), streaming algorithms,
//                          in-place sorting, Bloom filters
// THRESHOLD:               balance point depends on application

//---------------- 5.14 By Concurrency / Parallelism -----------------
// SEQUENTIAL:       one operation at a time
// PARALLEL:         multiple cores/threads (shared memory)
// DISTRIBUTED:      multiple machines (message passing)
// ASYNCHRONOUS:     events/callbacks (JS event loop)
// CONCURRENT:       interleaved execution (threads, coroutines)
// LOCK-FREE:        no locks, CAS operations (concurrent hash tables)
// VECTORIZED:       SIMD operations (GPU, numpy)

//---------------- 5.15 Summary Table — Other Classifications -----------------
// AXIS              | CATEGORIES
// ------------------|----------------------------------------------------------
// Complexity class  | P, NP, NP-complete, NP-hard, PSPACE, EXPTIME
// Problem type      | Search, optimization, decision, counting, enumeration, construction
// Input model       | Static, streaming, dynamic, online, offline
// Output guarantee  | Exact, approximate, probabilistic, heuristic, anytime
// Memory model      | In-place, O(log n), O(n), O(n²), external, cache-aware
// Adaptivity        | Adaptive, non-adaptive, self-adjusting
// Determinism       | Deterministic, randomized (Las Vegas, Monte Carlo), probabilistic
// Time guarantee    | Worst-case, average-case, amortized, expected, best-case
// Paradigm family   | Imperative, declarative, functional, OO, logic, constraint, dataflow
// Domain            | Sorting, graph, string, geometric, numeric, combinatorial, ML, crypto
// Proof technique   | Invariant, induction, exchange, reduction, recurrence, amortized, adversary
// Lower bound       | Optimal, not known optimal, unachievable (NP-hard)
// Space-time        | More space/less time, more time/less space, balanced
// Concurrency       | Sequential, parallel, distributed, async, concurrent, lock-free, vectorized


//============= 6. CHOOSING THE RIGHT TECHNIQUE =========================================

// DECISION TREE FOR PROBLEM SOLVING:
//
// 1. Is the problem SMALL (n <= ~20)?
//    -> BRUTE FORCE is fine; simple and correct
//
// 2. Is the problem NP-HARD (no polynomial exact algorithm known)?
//    -> APPROXIMATION (if you need a guarantee), HEURISTIC/METAHEURISTIC (if any answer is fine),
//       BRANCH AND BOUND (if instances are small), or REDUCTION to a known problem
//
// 3. Can the problem be divided into INDEPENDENT subproblems?
//    -> DIVIDE AND CONQUER (merge sort, binary search, closest pair)
//    -> If subproblems OVERLAP: DYNAMIC PROGRAMMING
//
// 4. Can the problem be REDUCED to a smaller instance?
//    -> DECREASE AND CONQUER (binary search, insertion sort, Euclid's GCD)
//
// 5. Can the problem be TRANSFORMED to an easier one?
//    -> TRANSFORM AND CONQUER (presorting, representation change, reduction)
//
// 6. Does the problem have OPTIMAL SUBSTRUCTURE + OVERLAPPING SUBPROBLEMS?
//    -> DYNAMIC PROGRAMMING (knapsack, LCS, edit distance, Fibonacci)
//
// 7. Does a LOCALLY OPTIMAL choice lead to a GLOBALLY OPTIMAL solution?
//    -> GREEDY (activity selection, Huffman, MST, Dijkstra, fractional knapsack)
//    -> CAUTION: verify greedy choice property; if it fails, use DP
//
// 8. Can you BUILD a solution INCREMENTALLY with PRUNING?
//    -> BACKTRACKING (N-Queens, Sudoku, subset sum, permutations)
//    -> If OPTIMIZATION + BOUND: BRANCH AND BOUND (TSP, knapsack BB)
//
// 9. Does a RANDOM choice help (avoid worst case, simplify)?
//    -> RANDOMIZED (quickselect, Miller-Rabin, Karger, reservoir sampling)
//
// 10. Is there a SPECIALIZED DATA STRUCTURE for this problem?
//     -> DATA STRUCTURE-DRIVEN (segment tree, Fenwick tree, union-find, trie, heap)
//
// 11. Is it a STRING problem?
//     -> STRING ALGORITHMS (KMP, Boyer-Moore, Rabin-Karp, Aho-Corasick, suffix trees)
//
// 12. Is it a GEOMETRIC problem?
//     -> COMPUTATIONAL GEOMETRY (convex hull, closest pair, sweep line, KD-tree)
//
// 13. Is it a GRAPH problem?
//     -> GRAPH ALGORITHMS (BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall,
//        Kruskal, Prim, topological sort)
//
// 14. Is it a LINEAR CONSTRAINT problem?
//     -> LINEAR PROGRAMMING / ILP (simplex, branch-and-bound)
//
// 15. Need to trade space for time?
//     -> SPACE-TIME TRADE-OFF (prefix sums, sparse tables, hash tables, suffix arrays)
//
// 16. Is the data too large for memory?
//     -> EXTERNAL / STREAMING ALGORITHMS (external sort, streaming sketches, Bloom filter)
//
// 17. Can it be parallelized?
//     -> PARALLEL / DISTRIBUTED (map-reduce, parallel sort, Web Workers)

// TECHNIQUE SELECTION CHEAT SHEET:
// PROBLEM PATTERN                          | TECHNIQUE
// -----------------------------------------|-----------------------------------------
// "Find minimum/maximum/optimal"           | Greedy (if greedy works) or DP
// "Count the number of ways"               | DP (or combinatorics)
// "Can we reach/solve"                     | BFS/DFS, backtracking, DP
// "All solutions/permutations/subsets"     | Backtracking (with pruning)
// "Find shortest path (unweighted)"        | BFS
// "Find shortest path (weighted)"          | Dijkstra / Bellman-Ford
// "Find best choice at each step"          | Greedy (verify!)
// "Overlapping subproblems + optimal"      | DP (memo/tab)
// "Sort/search + presort"                  | Transform and conquer
// "Divide into independent parts"          | Divide and conquer
// "Reduce size by constant factor"         | Decrease and conquer
// "Try all choices with pruning"           | Backtracking
// "Optimization with pruning"              | Branch and bound
// "Randomness avoids worst case"           | Randomized
// "NP-hard, need approximate"              | Approximation / heuristic
// "String pattern matching"                | KMP / Boyer-Moore / Aho-Corasick
// "Range queries after updates"            | Segment tree / Fenwick tree
// "Dynamic connectivity"                   | Union-find
// "Prefix/autocomplete"                    | Trie / TST
// "Frequent items in stream"               | Count-min sketch / Misra-Gries
// "Distinct count in stream"               | HyperLogLog / Set
// "Membership in stream"                   | Bloom filter
// "Median in stream"                       | Two heaps
// "Top-k in stream"                        | Min-heap of size k
// "Substring query in static text"         | Suffix array / suffix tree
// "Many patterns in one text"              | Aho-Corasick
// "2D geometric queries"                   | KD-tree / range tree / sweep line
// "Linear constraints"                     | Linear programming
// "Tree traversal"                         | DFS / BFS / iterative
// "Graph connectivity"                     | BFS / DFS / union-find
// "Minimum spanning tree"                  | Kruskal (sort + union-find) / Prim (heap)
// "Topological order"                      | Kahn (BFS) / DFS post-order
// "Strongly connected components"          | Tarjan / Kosaraju
// "Articulation points / bridges"          | Tarjan (DFS low-link)
// "Shortest path with negative weights"    | Bellman-Ford (detect cycles)
// "All-pairs shortest path"                | Floyd-Warshall
// "Longest path in DAG"                    | Topological sort + DP
// "Maximum flow"                           | Ford-Fulkerson / Dinic / Edmonds-Karp
// "Bipartite matching"                     | Hungarian / Hopcroft-Karp / max-flow
// "Scheduling with deadlines"              | Greedy (by deadline) or min-heap
// "Interval scheduling"                    | Greedy (earliest finish)
// "Caching with eviction"                  | LRU (hash map + doubly linked list)
// "Edit distance / alignment"              | DP
// "Compression"                            | Huffman (greedy), LZW, BWT
// "Subset sum / partition"                 | DP (pseudo-polynomial) or meet-in-the-middle
// "Knapsack"                               | DP (0/1, unbounded); greedy (fractional)
// "Matrix chain multiplication"            | DP (interval DP)
// "Optimal BST"                            | DP
// "LIS"                                    | DP O(n²) or binary search O(n log n)
// "LCS"                                    | DP O(nm)
// "Coin change"                            | DP (general); greedy (canonical coins)
// "Meeting rooms"                          | Sort + greedy / min-heap
// "Closest pair of points"                 | Divide and conquer O(n log n)
// "Convex hull"                            | Graham scan O(n log n) / Jarvis O(nh)
// "N-Queens"                               | Backtracking
// "Sudoku"                                 | Backtracking
// "Graph coloring"                         | Backtracking (small) / heuristic (large)
// "TSP"                                    | Held-Karp DP O(n²2^n), branch and bound,
//                                           | approximation (2-approx, Christofides 3/2), heuristics
// "Vertex cover"                           | 2-approx (greedy matching), branch and bound
// "Set cover"                              | Greedy (O(log n) approx), branch and bound
// "SAT"                                    | DPLL/CDCL, local search, SMT solvers
// "2-SAT"                                  | SCC on implication graph (reduction)
// "Primality test"                         | Miller-Rabin (Monte Carlo), AKS (deterministic)
// "Big integer arithmetic"                 | Karatsuba (divide and conquer), FFT
// "Polynomial multiplication"              | FFT (O(n log n))
// "Matrix multiplication"                  | Strassen (divide and conquer, O(n^2.807))
// "Sorting"                                | Merge/quick/heap/counting/radix/TimSort
// "Selection (k-th smallest)"              | Quickselect (avg O(n)), median of medians (worst O(n))
// "String matching"                        | KMP, Boyer-Moore, Rabin-Karp, Aho-Corasick
// "Longest palindrome"                     | Manacher O(n), DP O(n²), suffix tree
// "Anagram check"                          | Sort O(n log n) or count O(n)
// "Pattern matching with regex"            | DFA/NFA, Thompson's construction
// "DAG longest path"                       | Topological sort + DP
// "Shortest path with obstacles (grid)"    | BFS, A*, Dijkstra
// "Scheduling on multiple machines"        | Greedy (LPT), branch and bound
// "Fractional linear programming"          | Simplex / interior point
// "Integer linear programming"             | Branch and bound / cutting planes
// "Maximum subarray sum"                   | Kadane's O(n), divide and conquer O(n log n), DP
// "Two-sum"                                | Hash set O(n), sort + two pointers O(n log n)
// "Three-sum"                              | Sort + two pointers O(n²)
// "Duplicate detection"                    | Hash set O(n), sort O(n log n)
// "Missing number"                         | Sum formula O(n), XOR O(n), hash set O(n)
// "Majority element"                       | Boyer-Moore voting O(n), hash map O(n)
// "First non-repeating char"               | Hash map O(n), counting array O(n)
// "Valid parentheses"                      | Stack O(n)
// "LRU cache"                              | Hash map + doubly linked list O(1)
// "LFU cache"                              | Hash map + frequency list O(1)
// "Median of stream"                       | Two heaps O(log n) per insert
// "Sliding window maximum"                 | Monotonic deque O(n)
// "Trie operations"                        | Trie O(L)
// "Union-find operations"                  | Path compression + union by rank O(α(n))
// "Segment tree"                           | Build O(n), query/update O(log n)
// "Fenwick tree"                           | Build O(n), query/update O(log n)
// "Sparse table"                           | Build O(n log n), query O(1)
// "Range min query"                        | Sparse table O(1), segment tree O(log n)
// "Counting inversions"                    | Merge sort O(n log n), Fenwick O(n log n)
// "K-th smallest in stream"                | Order-statistics tree, two heaps
// "Top-k frequent"                         | Hash map + min-heap O(n log k)
// "Dijkstra with negative edges"           | Bellman-Ford O(VE) — no Dijkstra
// "Connected components"                   | BFS/DFS O(V+E), union-find O(V+E)
// "Cycle detection (undirected)"           | DFS with parent, union-find
// "Cycle detection (directed)"             | DFS colors (WHITE/GRAY/BLACK), Kahn
// "Bipartite check"                        | BFS 2-coloring
// "Eulerian path"                          | Hierholzer's algorithm
// "Hamiltonian path"                       | Backtracking, DP (Held-Karp)
// "Network flow"                           | Ford-Fulkerson, Dinic
// "Minimum cut"                            | Max-flow min-cut theorem, Karger (random)
// "String compression"                     | LZ77/LZ78/LZW, Huffman, BWT
// "Text indexing"                          | Suffix array/tree, FM-index
// "Spell checker"                          | Trie + edit distance, BK-tree
// "Autocomplete"                           | Trie, TST
// "Plagiarism detection"                   | Suffix array, rolling hash, shingles
// "Document similarity"                    | MinHash, cosine similarity, TF-IDF
// "Genome alignment"                       | Suffix array, FM-index, BLAST (heuristic)
// "Spam filtering"                         | Naive Bayes, logistic regression, Bloom filters
// "Recommendation"                         | Collaborative filtering, matrix factorization
// "Clustering"                             | K-means, hierarchical, DBSCAN
// "Search in game tree"                    | Minimax, alpha-beta, MCTS
// "AI planning"                            | A*, BFS, heuristic search
// "Constraint satisfaction"                | Backtracking + constraint propagation
// "SAT solving"                            | DPLL, CDCL, local search
// "SMT solving"                            | Congruence closure, linear arithmetic, bit-blasting
// "Optimization (continuous)"              | Gradient descent, Newton, simplex
// "Optimization (discrete)"                | Branch and bound, dynamic programming, integer programming
// "Approximate optimization"               | Simulated annealing, genetic algorithms, local search


//============= 7. COMMON PITFALLS (ALL DESIGN TECHNIQUES) =========================================

// 1.  APPLYING GREEDY WITHOUT PROOF: greedy often fails (0/1 knapsack, general coin change)
//     -> ALWAYS verify the greedy choice property (exchange argument)
// 2.  USING DP WHEN GREEDY WORKS: DP is overkill if greedy is correct
//     -> Try greedy first; if it fails on a counterexample, use DP
// 3.  USING DP WHEN SUBPROBLEMS DON'T OVERLAP: divide and conquer is better
//     -> DP without overlap is just costly recursion
// 4.  FORGETTING MEMOIZATION IN DP: top-down DP without memo is exponential (naive fib!)
// 5.  WRONG DP STATE: state must capture ALL information needed for the future
// 6.  WRONG DP TRANSITION: must consider ALL choices; missing a choice gives wrong answer
// 7.  DP TABLE SIZE: O(n²) or O(n³) memory can blow up; optimize (rolling array, O(1) state)
// 8.  BASE CASES IN DP: off-by-one in base cases (dp[0], dp[1]) — common bug
// 9.  RECURSION DEPTH: deep recursion overflows the stack (JS: ~10^4 default)
//     -> use iterative or increase stack (or use a library)
// 10. DIVIDE AND CONQUER: forgetting the COMBINE step — or combining incorrectly
// 11. DIVIDE AND CONQUER: unbalanced splits -> O(n²) instead of O(n log n)
//     -> e.g., quick sort with first-element pivot on sorted input
// 12. BACKTRACKING WITHOUT PRUNING: explores exponential space
//     -> always prune as early as possible (constraint check BEFORE recursing)
// 13. BACKTRACKING: forgetting to UNDO the choice (state corruption)
// 14. BRANCH AND BOUND: WEAK BOUNDING FUNCTION -> no pruning, same as backtracking
// 15. BRANCH AND BOUND: BOUND MUST BE AN UPPER BOUND (for max) — otherwise you prune
//     the optimal solution!
// 16. RANDOMIZED ALGORITHMS: using Math.random() in a way that's not uniformly random
//     -> use crypto.getRandomValues for security; Math.random for non-security
// 17. RANDOMIZED: worst case still exists (randomness makes it unlikely, not impossible)
// 18. APPROXIMATION: FORGETTING THE GUARANTEE: heuristic ≠ approximation (no bound)
// 19. REDUCTION: WRONG REDUCTION DIRECTION: to solve A, reduce A TO B (not B to A)
// 20. REDUCTION: POLYNOMIAL-TIME reduction required for NP-completeness
// 21. TRANSFORM AND CONQUER: TRANSFORMATION COST: sorting is O(n log n) — only worth it
//     if it saves more (e.g., O(n²) brute force -> O(n log n) after sort)
// 22. PRESORTING: ONLY WORKS IF THE SORTED ORDER HELPS THE PROBLEM
//     -> e.g., presorting helps two-sum, not all problems
// 23. SPACE-TIME TRADE-OFF: MEMORY BLOWUP: O(n²) prefix table for O(1) queries — only
//     worth it if n is small or queries are very frequent
// 24. DATA STRUCTURE-DRIVEN: USING THE WRONG DATA STRUCTURE: e.g., sorted array for
//     frequent inserts — O(n) per insert
// 25. STRING ALGORITHMS: USING NAIVE ON ADVERSARIAL INPUT -> O(nm)
// 26. STRING ALGORITHMS: KMP OFF-BY-ONE -> wrong LPS array -> wrong answers
// 27. COMPUTATIONAL GEOMETRY: FLOATING POINT PRECISION: use cross products, not slopes
//     -> avoid division; handle collinear points
// 28. COMPUTATIONAL GEOMETRY: DEGENERATE CASES: collinear points, duplicate points,
//     vertical lines — always test
// 29. PARALLEL: DATA RACES, DEADLOCKS, LOAD IMBALANCE — hard to debug
// 30. STREAMING: CAN'T REWIND INPUT: one pass only — design accordingly
// 31. ONLINE ALGORITHMS: COMPETITIVE RATIO IS OFTEN > 1 (e.g., LRU is k-competitive
//     for caching; ski rental is 2-competitive)
// 32. NP-HARD PROBLEMS: DON'T SORT FOR EXACT SOLUTION FOR LARGE n — use approximation
//     or exploit small instances (branch and bound, parameterized algorithms)
// 33. COMPLEXITY MISMATCH: O(n log n) vs O(n²) matters only for large n; for n < 100,
//     constants dominate — use the simpler algorithm
// 34. PREMATURE OPTIMIZATION: DON'T OPTIMIZE BEFORE MEASURING — use the simplest
//     correct algorithm first
// 35. PROVING CORRECTNESS: EACH TECHNIQUE HAS ITS PROOF TEMPLATE — don't invent new
//     proofs when a template applies (invariant, exchange, induction, etc.)
// 36. LOWER BOUNDS: COMPARISON MODEL ≠ GENERAL MODEL — counting sort beats Ω(n log n)
//     because it doesn't compare elements
// 37. AMORTIZED ≠ WORST: AN O(1) AMORTIZED OPERATION CAN BE O(n) SINGLE TIME —
//     fine for most applications, but real-time systems need worst-case guarantees
// 38. EXPECTED ≠ GUARANTEED: randomized algorithms have EXPECTED bounds over their
//     OWN randomness — adversarial inputs can still be slow (unless randomized
//     hashing is used)
// 39. MEMOIZATION: CACHE KEY MUST CAPTURE ALL ARGUMENTS — missing a parameter gives
//     wrong cached results
// 40. GREEDY + PRIORITY QUEUE: PRIORITY QUEUE MUST BE UPDATED CORRECTLY — stale
//     entries (lazy deletion) are a common bug
// 41. DIVIDE AND CONQUER: RECURSION ON OVERLAPPING SUBPROBLEMS = DP (not D&C)
//     -> Fibonacci via D&C is exponential; DP is linear
// 42. BACKTRACKING: STATE-SPACE TREE CAN BE HUGE -> explore only when necessary
//     (constraint propagation, variable ordering heuristics)
// 43. APPROXIMATION RATIO: NOT ALWAYS CLOSE TO 1 — 2-approx can be far from optimal;
//     PTAS/FPTAS give (1+ε) but are slow
// 44. HEURISTIC: NO QUALITY GUARANTEE — can be arbitrarily bad; use only when
//     approximation doesn't apply or is too slow
// 45. METAHEURISTIC: NO CONVERGENCE GUARANTEE — need tuning (temperature schedule,
//     population size, mutation rate) — problem-specific
// 46. LINEAR PROGRAMMING: CONTINUOUS RELAXATION OF INTEGER PROBLEM — gives a bound
//     but not an integer solution (use branch and bound)
// 47. REDUCTION: REDUCING TO NP-HARD PROBLEM DOESN'T SOLVE IT — you still need
//     an algorithm for the reduced problem (which is also hard!)
// 48. SELECTING THE PARADIGM: THE SAME PROBLEM CAN BE SOLVED BY MANY TECHNIQUES —
//     choose based on time/space/implementation complexity
// 49. TEACHING ORDER: BRUTE FORCE FIRST (correct baseline), then optimize — don't
//     jump to DP/greedy without understanding the problem
// 50. ANALYSIS FIRST: ANALYZE THE COMPLEXITY BEFORE CODING — choose the technique
//     based on the input size (n = 10 -> brute force; n = 10^6 -> need O(n log n))


//============= 8. QUICK REFERENCE: ALGORITHM DESIGN TECHNIQUES =========================================

// TECHNIQUE          | CORE IDEA                         | TIME TYPICAL | SPACE    | PROOF
// -------------------|-----------------------------------|--------------|----------|---------------------
// Brute Force        | Try everything                    | O(b^n)       | O(n)     | direct check
// Divide & Conquer   | Divide, solve, combine            | O(n log n)   | O(log n) | Master Theorem
// Decrease & Conquer | Reduce to one smaller problem     | O(log n)-O(n²)| O(log n)| recurrence
// Transform & Conquer| Change representation/problem     | depends      | depends  | reduction
// Dynamic Programming| Cache overlapping subproblems     | O(n²)-O(n³)  | O(n²)    | optimal substructure
// Greedy             | Locally optimal choice            | O(n log n)   | O(n)     | exchange argument
// Backtracking       | Incremental + undo                | O(b^n)       | O(n)     | state-space tree
// Branch & Bound     | Backtrack + bound + prune         | O(b^n)       | O(n)     | bounding + pruning
// Randomized         | Random choices                    | expected poly| O(n)     | probabilistic analysis
// Heuristic          | Rule of thumb                     | varies       | O(n)     | empirical
// Metaheuristic      | General search framework          | varies       | O(n)     | empirical
// Approximation      | Within factor k of optimal        | poly         | O(n)     | approximation ratio
// Reduction          | Transform to known problem        | depends      | depends  | reduction proof
// Linear Programming | Linear objective + constraints    | poly         | O(nm)    | LP duality
// Data Structure     | Specialized structure             | O(log n)-O(1)| O(n)     | amortized analysis
// String Algorithms  | Preprocess pattern/text           | O(n+m)       | O(m)-O(n)| prefix function
// Computational Geom.| Geometric primitives              | O(n log n)   | O(n)     | geometric invariant
// Parallel           | Multiple processors               | O(log n)     | O(n)     | work-depth model
// Space-Time Tradeoff| Precompute/cache                  | O(1) query   | O(n)-O(n²)| space analysis
//
// PROBLEM → TECHNIQUE MAPPING:
//   - Optimize over choices with overlapping subproblems:  DYNAMIC PROGRAMMING
//   - Locally optimal = globally optimal:                  GREEDY
//   - Independent subproblems:                             DIVIDE AND CONQUER
//   - Reduce to smaller instance:                          DECREASE AND CONQUER
//   - Change representation:                               TRANSFORM AND CONQUER
//   - Explore all possibilities with pruning:              BACKTRACKING
//   - Optimization with bounds:                            BRANCH AND BOUND
//   - Random choices help:                                 RANDOMIZED
//   - NP-hard, need approximate:                           APPROXIMATION / HEURISTIC
//   - Reduce to known problem:                             REDUCTION
//   - Specialized operations:                              DATA STRUCTURE-DRIVEN
//   - String patterns:                                     STRING ALGORITHMS
//   - Geometric queries:                                   COMPUTATIONAL GEOMETRY
//   - Linear constraints:                                  LINEAR PROGRAMMING
//   - Memory vs speed:                                     SPACE-TIME TRADE-OFF
//   - Too large for memory:                                EXTERNAL / STREAMING
//   - Multi-core:                                          PARALLEL
//
// COMPLEXITY CLASSES:
//   P:          polynomial (sorting, shortest path, primality)
//   NP:         verifiable in poly time (SAT, TSP, clique)
//   NP-complete: in NP and as hard as any NP (SAT, 3-SAT, TSP decision)
//   NP-hard:    at least as hard as NP-complete (TSP optimization)
//   PSPACE:     polynomial space (generalized games, QBF)
//
// ALGORITHM DESIGN CHECKLIST:
//   [ ] Understand the problem (input, output, constraints)
//   [ ] Check small cases by hand (brute force baseline)
//   [ ] Identify the problem type (search, optimization, decision, counting)
//   [ ] Check complexity class (P? NP-hard?)
//   [ ] Identify the structure (overlapping subproblems? greedy choice? independent?)
//   [ ] Choose the paradigm (DP, greedy, D&C, backtracking, ...)
//   [ ] Design the recurrence / state / choice
//   [ ] Prove correctness (invariant, exchange, induction, reduction)
//   [ ] Analyze time and space complexity
//   [ ] Optimize (space-time trade-off, early exit, pruning)
//   [ ] Test edge cases (empty, single element, duplicates, sorted/reverse, adversarial)
//   [ ] Compare with alternatives (brute force, different paradigm)