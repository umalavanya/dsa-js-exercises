//----------------------------------------------------------------------------------------------
//-------------------------- Big O Notation in JavaScript --------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// BIG O NOTATION is a mathematical notation that describes the ASYMPTOTIC BEHAVIOR
// of a function — how it grows as its input grows toward infinity. In computer
// science, it is used to CLASSIFY ALGORITHMS by their time or space requirements.
//
// FORMAL DEFINITION:
//   f(n) = O(g(n)) if there exist constants c > 0 and n₀ ≥ 0 such that
//     f(n) ≤ c · g(n)   for all n ≥ n₀
//
//   In plain English: f(n) is "at most a constant multiple of g(n) for large n".
//   Big O is an UPPER BOUND.
//
// 
// WHY BIG O MATTERS:
//   1.  ABSTRACTION — ignores hardware, language, and constant factors
//   2.  PREDICTION — tells you how an algorithm scales with input size
//   3.  COMPARISON — a standard way to compare algorithms
//   4.  INTERVIEWS — most coding interviews expect complexity analysis
//   5.  DESIGN — guides choosing between approaches (O(n²) vs O(n log n))
//   6.  OPTIMIZATION — identifies bottlenecks in code
//   7.  LIMITS — proves impossibility (e.g., comparison sort is Ω(n log n))
//
// HISTORICAL NOTE:
//   - 1894: Paul Bachmann introduces O notation (number theory)
//   - 1909: Edmund Landau popularizes O, o, Ω, Θ (hence "Landau notation")
//   - 1950s–60s: Computer scientists adopt Big O for algorithm analysis
//   - 1970s: Cook/Karp formalize complexity classes
//   - Today: Big O is universal in CS education and practice
//
// WHAT BIG O IGNORES:
//   - CONSTANT FACTORS: 3n and 100n are both O(n)
//   - LOWER-ORDER TERMS: n² + n + 1 is O(n²)
//   - HARDWARE SPEED: big O says nothing about actual runtime in milliseconds
//   - LANGUAGE: 100-element sort in C is faster than in JS, but both O(n log n)
//   - INPUT DISTRIBUTION: Big O is worst-case unless specified (average, best)
//
// WHY BIG O STILL MATTERS DESPITE IGNORING CONSTANTS:
//   For large n, the growth rate DOMINATES:
//     - n = 10^6: O(n log n) ≈ 20 × 10^6 ops; O(n²) ≈ 10^12 ops (50,000× slower)
//     - Constants don't save you from an exponential blowup
//     - At small n, constants matter more than the asymptotic class


//============= 2. THE MANY NOTATIONS =========================================

// Big O is part of a FAMILY of asymptotic notations. Each describes a different
// kind of bound.

//---------------- 2.1 Big O — O(g(n)) — Upper Bound -----------------
// 
// f(n) = O(g(n))  iff  ∃ c > 0, n₀:  f(n) ≤ c · g(n)  for all n ≥ n₀
//
// "f grows NO FASTER THAN g (up to a constant factor)"
// This is the most common notation — usually "worst-case upper bound".
//
// EXAMPLE: 3n² + 5n + 2 = O(n²)
//   Let c = 10, n₀ = 1: 3n² + 5n + 2 ≤ 10n² for all n ≥ 1. ✓
//   (Also = O(n³), O(n⁴), O(2^n), ... — Big O is an upper bound, so many are valid.)
//   BUT "tightest" is O(n²) — we usually mean the TIGHTEST valid upper bound.

//---------------- 2.2 Big Omega — Ω(g(n)) — Lower Bound -----------------
// f(n) = Ω(g(n))  iff  ∃ c > 0, n₀:  f(n) ≥ c · g(n)  for all n ≥ n₀
//
// "f grows AT LEAST AS FAST AS g (up to a constant factor)"
// Used for LOWER BOUNDS on problems (not just algorithms).
//
// EXAMPLE: 3n² + 5n + 2 = Ω(n²)
//   Let c = 3, n₀ = 1: 3n² + 5n + 2 ≥ 3n² for all n ≥ 1. ✓
//   (Also = Ω(n), Ω(log n) — but Ω(n²) is the tightest.)

//---------------- 2.3 Big Theta — Θ(g(n)) — Tight Bound -----------------
// f(n) = Θ(g(n))  iff  f(n) = O(g(n)) AND f(n) = Ω(g(n))
//
// "f grows AT THE SAME RATE AS g (up to a constant factor)"
// This is the MOST INFORMATIVE notation — both upper and lower bound.
//
// EXAMPLE: 3n² + 5n + 2 = Θ(n²)
//   Upper: O(n²) — shown above.
//   Lower: Ω(n²) — shown above.
//   Therefore Θ(n²) — tight bound.
//
// RULE: When people say "this algorithm is O(n log n)" colloquially, they often
// MEAN Θ(n log n). In practice, we usually state the tightest bound as O, but
// formally O only proves the upper bound.

//---------------- 2.4 Little O — o(g(n)) — Strict Upper Bound -----------------
// f(n) = o(g(n))  iff  lim_{n→∞} f(n)/g(n) = 0
//
// "f grows STRICTLY SLOWER than g"
// Like O, but f/g → 0 (g's growth strictly dominates).
//
// EXAMPLE: n = o(n²) — because lim n/n² = lim 1/n = 0.
//          n² ≠ o(n²) — because lim n²/n² = 1 ≠ 0.

//---------------- 2.5 Little Omega — ω(g(n)) — Strict Lower Bound -----------------
// f(n) = ω(g(n))  iff  lim_{n→∞} f(n)/g(n) = ∞
//
// "f grows STRICTLY FASTER than g"
//
// EXAMPLE: n² = ω(n) — because lim n²/n = lim n = ∞.
//          n² ≠ ω(n²) — because lim n²/n² = 1 ≠ ∞.

//---------------- 2.6 Summary Table of Notations -----------------
// NOTATION  | NAME              | MEANING               | ANALOGY (numeric)
// ----------|-------------------|-----------------------|------------------
// O         | Big O             | f ≤ g (up to const)   | f ≤ g
// Ω         | Big Omega         | f ≥ g (up to const)   | f ≥ g
// Θ         | Big Theta         | f = g (up to const)   | f = g
// o         | Little O          | f < g strictly        | f < g
// ω         | Little Omega      | f > g strictly        | f > g
//
// MOST COMMON IN PRACTICE: O (upper bound) and Θ (tight bound).
// Ω is used for lower bounds on problems.
// o and ω are used for strict comparisons.

//---------------- 2.7 Relationship Between Notations -----------------
// f = Θ(g)  ⟺  f = O(g) AND f = Ω(g)
// f = O(g)  ⟺  f = Θ(g) OR f = o(g)
// f = Ω(g)  ⟺  f = Θ(g) OR f = ω(g)
// o(g) ⊂ O(g), ω(g) ⊂ Ω(g)  (subset relationships)


//============= 3. COMMON GROWTH RATES =========================================

// Algorithms are classified by their growth rate. The following list is ordered
// from SLOWEST to FASTEST growth — the best to worst complexity.

//---------------- 3.1 O(1) — Constant Time -----------------
// Runtime does NOT depend on input size n.
// EXAMPLE: array access, push/pop (amortized), hash lookup (average),
//          math operations, bitwise ops.
//
// For ANY n, the operation takes constant time.

//---------------- 3.2 O(log n) — Logarithmic Time -----------------
// Runtime grows logarithmically with n. Each step HALVES the problem size.
// EXAMPLE: binary search, balanced BST lookup, heap operations.
//
// For n = 1,000,000, log₂ n ≈ 20 — only ~20 operations!
// Note: The base of the log doesn't matter for Big O (change of base is constant factor).
//   log₂ n = log₁₀ n / log₁₀ 2 — so O(log₂ n) = O(log₁₀ n) as classes.

//---------------- 3.3 O(n) — Linear Time -----------------
// Runtime grows proportionally to n.
// EXAMPLE: single loop over array, linear search, array sum, max/min.
//
// For n = 1,000,000 — about 1,000,000 operations.

//---------------- 3.4 O(n log n) — Linearithmic Time -----------------
// Runtime is n times a log factor. Typically from divide-and-conquer with O(n) combine.
// EXAMPLE: merge sort, heap sort, balanced BST sort, FFT.
//
// For n = 1,000,000 — ~20,000,000 operations (20× more than O(n)).
// This is the LOWER BOUND for comparison-based sorting.

//---------------- 3.5 O(n²) — Quadratic Time -----------------
// Runtime grows as the square of n. Typical from nested loops.
// EXAMPLE: bubble sort, selection sort, insertion sort (worst), naive two-sum,
//          naive string matching, matrix multiplication (naive).
//
// For n = 1,000 — ~1,000,000 operations.
// For n = 10,000 — ~100,000,000 operations (slow but doable).
// For n = 100,000 — ~10,000,000,000 operations (too slow).

//---------------- 3.6 O(n³) — Cubic Time -----------------
// Runtime grows as the cube of n. Typical from triple-nested loops.
// EXAMPLE: naive matrix multiplication, Floyd-Warshall, naive LCS (2D DP has O(nm)
//          which for m=n is O(n²) — but triple-nested DP optimizations),
//          some interval DPs.
//
// For n = 100 — ~1,000,000 operations.
// For n = 1,000 — ~1,000,000,000 operations (too slow).

//---------------- 3.7 O(2^n) — Exponential Time -----------------
// Runtime DOUBLES with each addition to n.
// EXAMPLE: naive Fibonacci, brute-force subset generation, Tower of Hanoi,
//          naive SAT solver, TSP brute force.
//
// For n = 20 — ~1,000,000 operations (okay).
// For n = 30 — ~1,000,000,000 operations (too slow).
// For n = 50 — ~1,000,000,000,000,000 operations (impossible).

//---------------- 3.8 O(n!) — Factorial Time -----------------
// Runtime grows factorially. Extremely fast growth.
// EXAMPLE: brute-force permutations, naive TSP (all tours), N-Queens brute force.
//
// For n = 10 — 3,628,800 operations.
// For n = 15 — 1,307,674,368,000 operations (impossible).

//---------------- 3.9 O(n^n) — Even Worse -----------------
// Runtime grows as n to the n-th power.
// EXAMPLE: naive N-Queens (all n^n placements), some brute-force search problems.
//
// For n = 10 — 10,000,000,000 operations (impossible).

//---------------- 3.10 Growth Rate Comparison Table -----------------
// COMPLEXITY  | NAME        | n = 10      | n = 100        | n = 1000         | n = 10^6
// ------------|-------------|-------------|----------------|------------------|------------------
// O(1)        | Constant    | 1           | 1              | 1                | 1
// O(log n)    | Logarithmic | 3           | 7              | 10               | 20
// O(n)        | Linear      | 10          | 100            | 1,000            | 1,000,000
// O(n log n)  | Linearithmic| 33          | 664            | 9,966            | 20,000,000
// O(n²)       | Quadratic   | 100         | 10,000         | 1,000,000        | 10^12
// O(n³)       | Cubic       | 1,000       | 1,000,000      | 10^9             | 10^18
// O(2^n)      | Exponential | 1,024       | 10^30          | 10^300           | (absurd)
// O(n!)       | Factorial   | 3,628,800   | 10^158         | (absurd)         | (absurd)
//
// (Assuming 10^9 operations per second:
//   - O(n²) with n=10^6 is 10^3 seconds ≈ 16 minutes — slow but possible
//   - O(n³) with n=10^6 is 10^9 seconds ≈ 31 years — infeasible
//   - O(2^n) with n=100 is 10^21 seconds — billions of years)

// DEMO — Growth rate demonstration:
function growthDemo(n) {
  const results = {} ;
  results["O(1)"] = 1 ;
  results["O(log n)"] = Math.floor(Math.log2(n)) ;
  results["O(n)"] = n ;
  results["O(n log n)"] = Math.floor(n * Math.log2(n)) ;
  results["O(n²)"] = n * n ;
  results["O(n³)"] = n * n * n ;
  results["O(2^n)"] = Math.pow(2, n) ;
  results["O(n!)"] = (() => { let f = 1 ; for (let i = 2; i <= n; i++) f *= i ; return f ; })() ;
  return results ;
}
console.log(growthDemo(20)) ;

//---------------- 3.11 What's "Practical"? -----------------
// For competitive programming / interviews, the following table helps decide
// what algorithm is needed based on input size:
//
// INPUT SIZE n       | ACCEPTABLE COMPLEXITY
// -------------------|----------------------------------------
// n ≤ 10             | O(n!), O(n^n), O(2^n) — brute force
// n ≤ 20             | O(2^n), O(n² 2^n) — bitmask DP
// n ≤ 100            | O(n^4), O(n^3) — cubic or better
// n ≤ 1,000          | O(n²) — quadratic
// n ≤ 10^5           | O(n log n), O(n log² n)
// n ≤ 10^6           | O(n), O(n log n)
// n ≤ 10^9           | O(log n), O(√n)
// n > 10^9           | O(log n), O(1)
//
// General rule of thumb (assuming ~10^8 operations per second in JS):
//   - n ≤ 20: exponential is OK
//   - n ≤ 500: O(n³) is OK
//   - n ≤ 10^4: O(n²) is OK
//   - n ≤ 10^6: O(n log n) is OK
//   - n > 10^6: O(n) or better
//
// These numbers vary by language (C is faster than JS) and hardware, but the
// ORDER OF MAGNITUDE is the key insight.


//============= 4. COMPUTING BIG O FROM CODE =========================================

// There is a SYSTEMATIC way to determine Big O from code. The process:
//   1. Count the OPERATIONS (comparisons, arithmetic, array accesses)
//   2. Express the count as a function of n
//   3. Take the DOMINANT term (drop constants and lower-order terms)
//   4. Assign a Big O class based on the growth rate
//
// KEY RULES:
//   - Sequential loops: ADD — O(a) + O(b) = O(a + b) = O(max(a, b))
//   - Nested loops: MULTIPLY — O(a) × O(b) = O(a × b)
//   - Recursion: SOLVE the recurrence — T(n) = a·T(n/b) + f(n)
//   - Constants: DROP — 3n = O(n)
//   - Lower-order terms: DROP — n² + n + 1 = O(n²)

//---------------- 4.1 Sequential Statements -----------------
// SUM the complexities:
//   O(a) + O(b) = O(max(a, b))
//
// EXAMPLE:
function sequential(n) {
  for (let i = 0; i < n; i++) { console.log(i) ; }       // O(n)
  for (let j = 0; j < n; j++) { console.log(j) ; }       // O(n)
  // Total: O(n) + O(n) = O(n) — two loops, each O(n), sum is still O(n)
}
// Total: O(n) — the two loops are sequential, not nested.

//---------------- 4.2 Nested Loops -----------------
// MULTIPLY the complexities:
//   O(a) × O(b) = O(a × b)
//
// EXAMPLE:
function nestedLoops(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      console.log(i, j) ;
    }
  }
}
// Total: O(n) × O(n) = O(n²)

// EXAMPLE — Triangular nested loops:
function triangular(n) {
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) {   // j starts at i
      console.log(i, j) ;
    }
  }
}
// Number of iterations: n + (n-1) + (n-2) + ... + 1 = n(n+1)/2 = O(n²)
// Even though the inner loop is smaller, TOTAL is still O(n²).

// EXAMPLE — Varying inner loop:
function varyingLoops(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {   // j goes from 0 to i-1
      console.log(i, j) ;
    }
  }
}
// Total iterations: 0 + 1 + 2 + ... + (n-1) = n(n-1)/2 = O(n²)

// EXAMPLE — Increasing inner loop with DIFFERENT array:
function twoArrays(n, m) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      console.log(i, j) ;
    }
  }
}
// Total: O(n × m) — not O(n²) if m ≠ n. If m = n, becomes O(n²).

//---------------- 4.3 Loop with Halving (Logarithmic) -----------------
// Each iteration HALVES the problem size → O(log n)
//
// EXAMPLE — binary search:
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1 ;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1 ;
    if (arr[mid] === target) return mid ;
    if (arr[mid] < target) lo = mid + 1 ;
    else hi = mid - 1 ;
  }
  return -1 ;
}
// Each iteration halves the search space: n, n/2, n/4, ...
// Total: O(log n)

// EXAMPLE — multiplying/dividing by 2 each step:
function logLoop(n) {
  let i = 1 ;
  while (i < n) {
    console.log(i) ;
    i *= 2 ;    // or i /= 2
  }
}
// Iterations: log₂ n → O(log n)

// EXAMPLE — dividing by 10 each step:
function log10Loop(n) {
  while (n > 0) {
    n = Math.floor(n / 10) ;
  }
}
// Number of iterations = number of digits ≈ log₁₀ n → O(log n)

//---------------- 4.4 Loop with sqrt() (Square Root) -----------------
// Each iteration reduces by √n → O(√n)
//
// EXAMPLE — prime check:
function isPrime(n) {
  if (n < 2) return false ;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false ;
  }
  return true ;
}
// Loop runs up to √n → O(√n)

// EXAMPLE — segmented sieve:
// O(n^(3/4)) or better depending on implementation

//---------------- 4.5 Loop with Step Size -----------------
// Loop from 0 to n with step size k → O(n / k) iterations.
// Drop constants: O(n/k) = O(n) if k is constant.
//
// EXAMPLE:
function stepLoop(n) {
  for (let i = 0; i < n; i += 3) { console.log(i) ; }
}
// O(n / 3) = O(n) — same Big O as incrementing by 1.

//---------------- 4.6 Recursion — Recurrence Analysis -----------------
// Recursive functions have a RECURRENCE relation:
//   T(n) = a·T(n/b) + f(n)
// where:
//   - a = number of recursive calls
//   - b = factor by which input size shrinks per call
//   - f(n) = work outside recursive calls
//
// SOLVE using the Master Theorem (see Section 5) or:
//   - Recursion tree method (sum over levels)
//   - Substitution method (guess and prove)
//   - Iteration method (unroll)

// EXAMPLE — factorial (T(n) = T(n-1) + O(1) = O(n)):
function factorial(n) {
  if (n <= 1) return 1 ;
  return n * factorial(n - 1) ;
}
// Recurrence: T(n) = T(n-1) + O(1) → O(n)

// EXAMPLE — binary search (T(n) = T(n/2) + O(1) = O(log n)):
function binarySearchRec(arr, target, lo = 0, hi = arr.length - 1) {
  if (lo > hi) return -1 ;
  const mid = (lo + hi) >> 1 ;
  if (arr[mid] === target) return mid ;
  if (arr[mid] < target) return binarySearchRec(arr, target, mid + 1, hi) ;
  return binarySearchRec(arr, target, lo, mid - 1) ;
}
// Recurrence: T(n) = T(n/2) + O(1) → O(log n)

// EXAMPLE — merge sort (T(n) = 2T(n/2) + O(n) = O(n log n)):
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
// Recurrence: T(n) = 2T(n/2) + O(n) → O(n log n)

// EXAMPLE — naive Fibonacci (T(n) = T(n-1) + T(n-2) + O(1) = O(2^n)):
function fibNaive(n) {
  if (n <= 1) return n ;
  return fibNaive(n - 1) + fibNaive(n - 2) ;
}
// Recurrence: T(n) = T(n-1) + T(n-2) + O(1) → O(2^n) (exponential)

// EXAMPLE — memoized Fibonacci (T(n) = T(n-1) + O(1) = O(n)):
function fibMemo(n, memo = new Map()) {
  if (n <= 1) return n ;
  if (memo.has(n)) return memo.get(n) ;
  const result = fibMemo(n - 1, memo) + fibMemo(n - 2, memo) ;
  memo.set(n, result) ;
  return result ;
}
// Memoization reduces O(2^n) to O(n) — each subproblem solved once.

// EXAMPLE — two recursive calls on disjoint halves (T(n) = 2T(n/2) + O(1) = O(n)):
function sumArray(arr, lo = 0, hi = arr.length - 1) {
  if (lo === hi) return arr[lo] ;
  const mid = (lo + hi) >> 1 ;
  return sumArray(arr, lo, mid) + sumArray(arr, mid + 1, hi) ;
}
// T(n) = 2T(n/2) + O(1) → O(n) — same as iterative, just recursive.

//---------------- 4.7 Recurrence Solving Techniques -----------------

// METHOD 1 — SUBSTITUTION:
//   Guess the answer, prove by induction.
//   Example: T(n) = 2T(n/2) + n. Guess T(n) = O(n log n).
//   Proof: assume T(k) ≤ c·k log k for k < n.
//          T(n) = 2T(n/2) + n ≤ 2·c·(n/2)·log(n/2) + n = c·n·(log n - 1) + n
//               = c·n·log n - c·n + n ≤ c·n·log n   (if c ≥ 1)
//   ✓ Done.

// METHOD 2 — RECURSION TREE:
//   Draw the recursion tree, sum over ALL LEVELS.
//   Example: T(n) = 2T(n/2) + n.
//   - Level 0:  n
//   - Level 1:  2 × (n/2) = n
//   - Level 2:  4 × (n/4) = n
//   - ...
//   - Level log₂ n: n × (1) = n
//   Total: n per level × log₂ n levels = n log n. ✓

// METHOD 3 — ITERATION (UNROLLING):
//   Repeatedly substitute the recurrence into itself.
//   Example: T(n) = T(n-1) + 1, T(1) = 1.
//   T(n) = T(n-1) + 1 = T(n-2) + 2 = ... = T(1) + (n-1) = n. ✓

// METHOD 4 — MASTER THEOREM (see Section 5).

//---------------- 4.8 Space Complexity -----------------
// Space complexity is analyzed the SAME way — count TOTAL memory used:
//   - Variables and constants: O(1) each
//   - Arrays: O(n) for n elements
//   - Recursion stack: O(depth)
//   - Copies of subarrays: O(n) per level
//
// EXAMPLE — bubble sort (in-place):
//   Time: O(n²), Space: O(1) — only temp variables.
//
// EXAMPLE — merge sort:
//   Time: O(n log n), Space: O(n) — auxiliary arrays for merging.
//
// EXAMPLE — quick sort:
//   Time: O(n log n) average, Space: O(log n) stack (recursion depth).
//
// EXAMPLE — recursive Fibonacci:
//   Time: O(2^n), Space: O(n) stack (recursion depth is n).
//
// EXAMPLE — memoized Fibonacci:
//   Time: O(n), Space: O(n) — memo table + O(n) stack.

//---------------- 4.9 Amortized Analysis -----------------
// AMORTIZED cost is the AVERAGE cost per operation over a SEQUENCE of operations —
// important for data structures like dynamic arrays.
//
// EXAMPLE — Dynamic array (JS Array.prototype.push):
//   - Most pushes: O(1)
//   - When array is full, resize: O(n) — but this happens AFTER n pushes
//   - Total for n pushes: O(n) + O(n) = O(n)
//   - Amortized per push: O(n)/n = O(1)
//
// WHY AMORTIZED ≠ WORST-CASE:
//   - The AMORTIZED cost is O(1) per push
//   - The WORST-CASE cost of a SINGLE push is O(n) (the resize)
//   - For most applications, amortized matters (many operations)
//   - For real-time, worst-case matters (single operation time bound)
//
// ANALYSIS TECHNIQUES:
//   - AGGREGATE METHOD: total cost over n operations / n
//   - ACCOUNTING METHOD: each cheap operation pays for expensive ones
//   - POTENTIAL METHOD: define potential function Φ; amortized cost = actual + ΔΦ


//============= 5. MASTER THEOREM =========================================

// The MASTER THEOREM solves divide-and-conquer recurrences of the form:
//   T(n) = a · T(n/b) + f(n)
// where:
//   - a ≥ 1: number of subproblems
//   - b > 1: size reduction factor
//   - f(n): cost of divide + combine
//
// THE THREE CASES:
// Let d = the exponent in f(n) = Θ(n^d).
//
// CASE 1 — ROOT DOMINATES (d > log_b(a)):
//   T(n) = Θ(n^d) = Θ(f(n))
//   Intuition: f(n) grows faster than recursion; most work at root.
//
// CASE 2 — BALANCED (d = log_b(a)):
//   T(n) = Θ(n^d · log n)
//   Intuition: each level contributes Θ(n^d); log n levels.
//
// CASE 3 — LEAVES DOMINATE (d < log_b(a)):
//   T(n) = Θ(n^log_b(a))
//   Intuition: many leaves; most work at leaves.
//
// EXAMPLES:
//   Merge sort:  T(n) = 2T(n/2) + n    — a=2, b=2, d=1, log_b(a)=1, d=log_b(a) → Case 2 → Θ(n log n)
//   Binary search: T(n) = T(n/2) + 1   — a=1, b=2, d=0, log_b(a)=0, d=log_b(a) → Case 2 → Θ(log n)
//   Strassen:    T(n) = 7T(n/2) + n²   — a=7, b=2, d=2, log_b(a)≈2.807, d<log_b(a) → Case 3 → Θ(n^2.807)
//   Karatsuba:   T(n) = 3T(n/2) + n    — a=3, b=2, d=1, log_b(a)≈1.585, d<log_b(a) → Case 3 → Θ(n^1.585)
//   Naive matrix mult: T(n) = 8T(n/2) + n² — a=8, b=2, d=2, log_b(a)=3, d<log_b(a) → Case 3 → Θ(n³)
//   Selection (quickselect ideal): T(n) = T(n/2) + n — a=1, b=2, d=1, log_b(a)=0, d>log_b(a) → Case 1 → Θ(n)
//   Sum array (recursive): T(n) = 2T(n/2) + 1 — a=2, b=2, d=0, log_b(a)=1, d<log_b(a) → Case 3 → Θ(n)

// DEMO — Master Theorem calculator:
function masterTheorem(a, b, d) {
  const critical = Math.log(a) / Math.log(b) ;
  if (Math.abs(d - critical) < 1e-9) {
    return `Θ(n^${d} · log n)  (Case 2)` ;
  }
  if (d > critical) {
    return `Θ(n^${d})  (Case 1)` ;
  }
  return `Θ(n^${critical.toFixed(3)})  (Case 3)` ;
}
console.log(masterTheorem(2, 2, 1)) ;   // Θ(n^1 · log n) — merge sort
console.log(masterTheorem(1, 2, 0)) ;   // Θ(n^0 · log n) = Θ(log n) — binary search
console.log(masterTheorem(7, 2, 2)) ;   // Θ(n^2.807) — Strassen
console.log(masterTheorem(3, 2, 1)) ;   // Θ(n^1.585) — Karatsuba
console.log(masterTheorem(1, 2, 1)) ;   // Θ(n) — Case 1

// LIMITATIONS OF MASTER THEOREM:
//   - Subproblems must be SAME SIZE (n/b) — not for quick sort worst case
//   - f(n) must be polynomial (or "regularly varying")
//   - a, b must be CONSTANTS
//   - Not applicable to T(n) = T(n-1) + T(n-2) (Fibonacci)
//   - Not applicable to varying splits (median of medians: T(n) = T(n/5) + T(7n/10) + n)
//
// EXTENSIONS:
//   - AKRA-BAZZI: handles varying subproblem sizes
//   - RECURSION TREE: always works (just more work)
//   - SUBSTITUTION: guess + prove — works for any recurrence


//============= 6. BIG O FOR COMMON DATA STRUCTURES AND OPERATIONS =========================================

//---------------- 6.1 Arrays (JS Array) -----------------
// OPERATION              | TIME (average)  | TIME (worst)  | NOTES
// -----------------------|-----------------|---------------|------------------
// Access arr[i]          | O(1)            | O(1)          | Direct indexing
// Search (indexOf)       | O(n)            | O(n)          | Linear scan
// Insert at end (push)   | O(1) amortized  | O(n)          | Resize on full
// Remove from end (pop)  | O(1) amortized  | O(n)          | Resize on empty
// Insert at start (unshift)| O(n)          | O(n)          | Shift all elements
// Remove from start (shift)| O(n)          | O(n)          | Shift all elements
// Insert at middle       | O(n)            | O(n)          | Shift elements
// Remove at middle       | O(n)            | O(n)          | Shift elements
// Iterate (for of)       | O(n)            | O(n)          |
// Sort (JS built-in)     | O(n log n)      | O(n log n)    | TimSort (V8)
// Concat (arr1.concat)   | O(n + m)        | O(n + m)      | New array
// Slice (arr.slice)      | O(k)            | O(k)          | k = slice length
// Splice (insert/remove) | O(n)            | O(n)          | Shift elements
// Map/filter/reduce      | O(n)            | O(n)          | New array
// find/findIndex         | O(n)            | O(n)          | Linear scan
// includes/indexOf       | O(n)            | O(n)          | Linear scan
// reverse (in-place)     | O(n)            | O(n)          | Swap elements
// every/some             | O(n)            | O(n)          | Early exit possible
//
// NOTE: JS Array push/pop is amortized O(1) — the "O(n)" worst case is the resize.

//---------------- 6.2 Objects (JS Object) -----------------
// OPERATION              | TIME (average)  | TIME (worst)  | NOTES
// -----------------------|-----------------|---------------|------------------
// Property access        | O(1)            | O(n)          | Hidden class optimization
// Property set           | O(1)            | O(n)          | Transition tree; may reopt
// Delete property        | O(1)            | O(n)          | Deoptimizes to dictionary mode
// hasOwnProperty / in    | O(1)            | O(n)          |
// Object.keys            | O(n)            | O(n)          | Array of keys
// Object.values          | O(n)            | O(n)          | Array of values
// Object.entries         | O(n)            | O(n)          | Array of [k, v] pairs
// for...in               | O(n)            | O(n)          | Own + inherited (unless hasOwnProperty)
// Spread {...obj}        | O(n)            | O(n)          | Shallow copy
// Object.assign          | O(n)            | O(n)          | Shallow copy
// JSON.stringify         | O(n)            | O(n)          | Serialize
//
// NOTE: JS objects with FIXED shape (hidden class) are very fast. Dynamic
//       keys (add/remove) may deoptimize.

//---------------- 6.3 Map and Set (ES6) -----------------
// OPERATION              | TIME (average)  | TIME (worst)  | NOTES
// -----------------------|-----------------|---------------|------------------
// map.get / map.set      | O(1)            | O(n)          | Hash table
// map.has / map.delete   | O(1)            | O(n)          | Hash table
// map.size               | O(1)            | O(1)          | Tracked counter
// map.keys/values/entries| O(n)            | O(n)          | Iterator
// for...of (iteration)   | O(n)            | O(n)          | Insertion order
// set.add                | O(1)            | O(n)          |
// set.has                | O(1)            | O(n)          |
// set.delete             | O(1)            | O(n)          |
// set.size               | O(1)            | O(1)          |
//
// NOTE: The O(n) worst case for hash tables is from ALL keys colliding
//       (adversarial or bad hash). V8 uses SipHash for strings (DoS-resistant).

//---------------- 6.4 Stack (implemented with Array) -----------------
// OPERATION              | TIME (average)  | NOTES
// -----------------------|-----------------|------------------
// push                   | O(1) amortized  |
// pop                    | O(1) amortized  |
// peek / top             | O(1)            |
// isEmpty                | O(1)            |
// size                   | O(1)            |
// search                 | O(n)            | Linear scan

//---------------- 6.5 Queue (implemented with Array) -----------------
// OPERATION              | TIME (average)  | NOTES
// -----------------------|-----------------|------------------
// enqueue (push)         | O(1) amortized  |
// dequeue (shift)        | O(n)            | shift is O(n) — BAD!
// peek                   | O(1)            |
// isEmpty / size         | O(1)            |
//
// OPTIMIZATION — Use a circular buffer or two-stack queue:
//   - Two-stack queue: enqueue O(1), dequeue O(1) amortized
//   - Or use a linked list (but JS doesn't have built-in)
//   - Or use a Map with integer keys (O(1) enqueue/dequeue)

//---------------- 6.6 Linked List (manual implementation) -----------------
// OPERATION              | TIME (average)  | NOTES
// -----------------------|-----------------|------------------
// Insert at head         | O(1)            |
// Insert at tail         | O(1) with tail pointer
// Insert at given node   | O(1) (if node given)
// Search                 | O(n)            | No random access
// Delete at head         | O(1)            |
// Delete by value        | O(n)            | Must find first
// Access by index        | O(n)            | No random access
// Iterate                | O(n)            |

//---------------- 6.7 Binary Search Tree (balanced, e.g., AVL/RB) -----------------
// OPERATION              | TIME (average)  | TIME (worst)  | NOTES
// -----------------------|-----------------|---------------|------------------
// Search                 | O(log n)        | O(log n)      | Balanced
// Insert                 | O(log n)        | O(log n)      |
// Delete                 | O(log n)        | O(log n)      |
// Min / Max              | O(log n)        | O(log n)      | Left/rightmost
// Predecessor/Successor  | O(log n)        | O(log n)      |
// In-order traversal     | O(n)            | O(n)          | Sorted order
//
// NOTE: PLAIN BST has O(n) worst case (sorted input creates a linked list).
//       Self-balancing (AVL, Red-Black) guarantees O(log n).

//---------------- 6.8 Heap (binary heap / priority queue) -----------------
// OPERATION              | TIME (average)  | NOTES
// -----------------------|-----------------|------------------
// Insert (push)          | O(log n)        | Bubble up
// Extract min/max (pop)  | O(log n)        | Sink down
// Peek (top)             | O(1)            |
// Build heap (heapify)   | O(n)            | Bottom-up
// Delete arbitrary       | O(log n)        | If index known
// Search                 | O(n)            | No sorted order
// Size                   | O(1)            |

//---------------- 6.9 Hash Table (custom, average case) -----------------
// OPERATION              | TIME (average)  | TIME (worst)  | NOTES
// -----------------------|-----------------|---------------|------------------
// Insert                 | O(1)            | O(n)          | All collide
// Search                 | O(1)            | O(n)          |
// Delete                 | O(1)            | O(n)          |
// Resize / Rehash        | O(n) amortized  | O(n)          | Rare
//
// NOTE: Load factor matters — bounded load factor gives O(1) amortized.

//---------------- 6.10 Sorting Algorithms -----------------
// ALGORITHM              | TIME (best)     | TIME (avg)    | TIME (worst)  | SPACE
// -----------------------|-----------------|---------------|---------------|--------
// Bubble sort            | O(n)            | O(n²)         | O(n²)         | O(1)
// Selection sort         | O(n²)           | O(n²)         | O(n²)         | O(1)
// Insertion sort         | O(n)            | O(n²)         | O(n²)         | O(1)
// Merge sort             | O(n log n)      | O(n log n)    | O(n log n)    | O(n)
// Quick sort             | O(n log n)      | O(n log n)    | O(n²)         | O(log n)
// Heap sort              | O(n log n)      | O(n log n)    | O(n log n)    | O(1)
// Counting sort          | O(n + k)        | O(n + k)      | O(n + k)      | O(n + k)
// Radix sort             | O(d(n + k))     | O(d(n + k))   | O(d(n + k))   | O(n + k)
// TimSort (V8 default)   | O(n)            | O(n log n)    | O(n log n)    | O(n)
//
// NOTE: Comparison sort LOWER BOUND is Ω(n log n) — merge/heap sort are optimal.
//       Counting/radix beat it by NOT comparing elements (they use key structure).

//---------------- 6.11 Graph Algorithms -----------------
// ALGORITHM              | TIME              | SPACE         | NOTES
// -----------------------|-------------------|---------------|------------------
// BFS                    | O(V + E)          | O(V)          | Unweighted shortest path
// DFS                    | O(V + E)          | O(V)          | Traversal, connectivity
// Dijkstra (binary heap) | O((V+E) log V)    | O(V + E)      | Non-negative weights
// Dijkstra (Fibonacci)   | O(E + V log V)    | O(V + E)      | Theoretical improvement
// Bellman-Ford           | O(VE)             | O(V)          | Handles negative weights
// Floyd-Warshall         | O(V³)             | O(V²)          | All-pairs shortest path
// Kruskal's MST          | O(E log E)        | O(V)          | Sort edges + union-find
// Prim's MST             | O(E log V)        | O(V + E)      | Min-heap + visited
// Topological sort       | O(V + E)          | O(V)          | DAG only
// Strongly connected     | O(V + E)          | O(V)          | Tarjan / Kosaraju
// Union-Find             | O(α(V)) amortized | O(V)          | α = inverse Ackermann ≈ constant
// Maximum matching       | O(VE)             | O(V)          | Bipartite (Hopcroft-Karp)
// Max flow (Dinic)       | O(V²E)            | O(V + E)      | General graph
// Max flow (Edmonds-Karp)| O(VE²)            | O(V + E)      | Simpler, slower

//---------------- 6.12 String Algorithms -----------------
// ALGORITHM              | TIME (avg)        | TIME (worst)  | SPACE         | NOTES
// -----------------------|-------------------|---------------|---------------|------------------
// Naive string match     | O(nm)             | O(nm)         | O(1)          | Worst-case bad
// KMP                    | O(n + m)          | O(n + m)      | O(m)          | Guaranteed linear
// Rabin-Karp             | O(n + m)          | O(nm)         | O(1)          | Hash collision worst
// Boyer-Moore            | O(n/m) best       | O(nm)         | O(m + |Σ|)   | Fast in practice
// Aho-Corasick           | O(n + m + z)      | O(n + m + z)  | O(m + |Σ|)   | Multi-pattern
// Suffix array build     | O(n log n)        | O(n log n)    | O(n)          | Many queries
// Suffix array search    | O(m log n)        | O(m log n)    | O(n)          | After build
// Suffix tree build      | O(n)              | O(n)          | O(n)          | Ukkonen's algorithm
// Suffix tree search     | O(m)              | O(m)          | O(n)          | After build
// Suffix automaton       | O(n)              | O(n)          | O(n)          | Compact

//---------------- 6.13 Selection Algorithms -----------------
// ALGORITHM              | TIME (best)       | TIME (avg)    | TIME (worst)  | SPACE
// -----------------------|-------------------|---------------|---------------|--------
// Linear search (find)   | O(1)              | O(n)          | O(n)          | O(1)
// Sort + index           | O(n log n)        | O(n log n)    | O(n log n)    | O(n)
// Quickselect            | O(n)              | O(n)          | O(n²)         | O(log n)
// Median of medians      | O(n)              | O(n)          | O(n)          | O(log n)
// Heap-based k-smallest  | O(n log k)        | O(n log k)    | O(n log k)    | O(k)

//---------------- 6.14 Dynamic Programming -----------------
// ALGORITHM              | TIME              | SPACE         | NOTES
// -----------------------|-------------------|---------------|------------------
// Fibonacci (memo)       | O(n)              | O(n)          | Or O(1) with two vars
// 0/1 knapsack           | O(nW)             | O(W)          | Pseudo-polynomial
// Unbounded knapsack     | O(nW)             | O(W)          | Pseudo-polynomial
// LCS                    | O(mn)             | O(min(m,n))   | Two-row optimization
// LIS (naive DP)         | O(n²)             | O(n)          |
// LIS (binary search)    | O(n log n)        | O(n)          | Patience sorting
// Edit distance          | O(mn)             | O(min(m,n))   | Levenshtein
// Coin change            | O(nW)             | O(W)          | Pseudo-polynomial
// Matrix chain           | O(n³)             | O(n²)         | Interval DP
// Optimal BST            | O(n³)             | O(n²)         | Or O(n²) with Knuth
// Floyd-Warshall         | O(V³)             | O(V²)         | All-pairs shortest path
// TSP (Held-Karp)        | O(n² · 2^n)       | O(n · 2^n)    | Bitmask DP
// Word break             | O(n²)             | O(n)          | With hash set

//---------------- 6.15 JavaScript Built-in Methods -----------------
// METHOD                  | TIME              | SPACE         | NOTES
// ------------------------|-------------------|---------------|------------------
// Array.sort              | O(n log n)        | O(n) or O(log n)| TimSort (V8) — stable
// Array.reverse           | O(n)              | O(1)          | In-place
// Array.slice             | O(k)              | O(k)          | k = result length
// Array.splice            | O(n)              | O(k)          | k = removed + added
// Array.concat            | O(n + m)          | O(n + m)      | New array
// Array.indexOf           | O(n)              | O(1)          | Linear scan
// Array.includes          | O(n)              | O(1)          | Linear scan
// Array.find/findIndex    | O(n)              | O(1)          | Linear scan
// Array.filter/map        | O(n)              | O(n)          | New array
// Array.reduce            | O(n)              | O(1)          | Accumulator
// Array.forEach           | O(n)              | O(1)          | Side effects
// Array.flat              | O(n)              | O(n)          | Depends on depth
// Array.join              | O(n)              | O(n)          | String result
// String.indexOf          | O(n)              | O(1)          | Naive-ish
// String.includes         | O(n)              | O(1)          | Same as indexOf
// String.slice            | O(k)              | O(k)          | k = result length
// String.split            | O(n)              | O(n)          | Result array
// String.replace          | O(n)              | O(n)          | Result string
// String.match            | O(n)              | O(k)          | k = matches
// String.toUpperCase      | O(n)              | O(n)          | New string
// JSON.stringify          | O(n)              | O(n)          | n = total data size
// JSON.parse              | O(n)              | O(n)          | n = string length
// Math.max(...arr)        | O(n)              | O(1)          | Spread copies args
// Map.get/set/has/delete  | O(1) average      | O(1)          | Hash table
// Set.has/add/delete      | O(1) average      | O(1)          | Hash set
// Object.keys/values      | O(n)              | O(n)          | New array
// RegExp.test             | O(n)              | O(1)          | Depends on pattern
// RegExp.exec             | O(n)              | O(k)          | k = captures


//============= 7. BIG O BEST PRACTICES =========================================

//---------------- 7.1 Always State Worst, Average, Best -----------------
// Big O can be analyzed for:
//   - WORST CASE:  maximum operations over all inputs of size n
//   - AVERAGE CASE: expected operations (over input distribution)
//   - BEST CASE:   minimum operations (usually trivial, rarely useful)
//
// When people say "quick sort is O(n log n)", they mean AVERAGE CASE.
// Quick sort's WORST CASE is O(n²) — important to know.
//
// ALWAYS specify which case you mean:
//   "quick sort: O(n log n) average, O(n²) worst"
//   "hash table lookup: O(1) average, O(n) worst"

//---------------- 7.2 Distinguish Time and Space -----------------
// Always specify:
//   "Time: O(n log n), Space: O(n)"
// Not: "O(n log n)" (ambiguous — time or space?)
//
// Space complexity counts EXTRA space beyond input (auxiliary space).
// Some authors include the input in space complexity; document your convention.

//---------------- 7.3 Don't Ignore Constants for Small n -----------------
// Big O ignores constants, but for SMALL inputs, constants matter:
//   - Insertion sort is O(n²) but FASTER than merge sort for n < 32
//   - Array lookup O(1) beats Map lookup O(1) (constant factors differ)
//   - V8's built-in sort beats hand-written merge sort for small arrays
//
// Hybrid algorithms switch to simple algorithms for small inputs:
//   - TimSort: merge sort + insertion sort for small runs
//   - IntroSort: quick sort + heap sort + insertion sort
//
// For small n, benchmarks may beat asymptotic analysis — always BENCHMARK.

//---------------- 7.4 Amortized vs Worst Case -----------------
// Data structures with amortized O(1) can have O(n) individual operations.
// This matters for:
//   - REAL-TIME SYSTEMS: need worst-case guarantees
//   - INTERACTIVE APPS: occasional slow op is fine (amortized)
//   - COMPETITIVE PROGRAMMING: usually amortized is fine
//
// EXAMPLE: JS Array.push is O(1) amortized, O(n) worst (when resizing).
//
// If you need WORST-CASE O(1) append, use a linked list or preallocated array.

//---------------- 7.5 Big O is NOT Benchmarking -----------------
// Big O is a THEORETICAL analysis — actual performance depends on:
//   - Hardware (CPU, cache, RAM speed)
//   - Language / runtime (JIT, GC, interpreter)
//   - Implementation details (loop unrolling, SIMD)
//   - Input distribution (best/average/worst cases differ)
//   - Constant factors (which Big O ignores)
//   - Cache locality (may dominate for large arrays)
//
// BIG O tells you HOW IT SCALES, not HOW FAST IT IS.
// For production, always benchmark on REAL inputs.

//---------------- 7.6 Recurrence Analysis — When Master Theorem Fails -----------------
// Some recurrences are NOT in the standard Master Theorem form:
//   - Varying subproblem sizes:  T(n) = T(n/5) + T(7n/10) + n  (median of medians)
//   - Non-equal splits:          T(n) = T(n-1) + T(n-2) + 1  (Fibonacci)
//   - Variable multiple calls:   T(n) = 2T(n/2) + n²  (Master Theorem handles)
//
// ALTERNATIVES:
//   - Akra-Bazzi (varying sizes)
//   - Recursion tree (always works)
//   - Substitution method (guess + prove)
//   - Generating functions (for some sequences)

//---------------- 7.7 Common Mistakes -----------------
// 1. FORGETTING DOMINANT TERM: n² + n + 1 = O(n²), not O(n² + n)
// 2. FORGETTING CONSTANT: 3n = O(n), not O(3n) — constants dropped
// 3. FORGETTING LOWER-ORDER: n³ + n² = O(n³)
// 4. CONFUSING O WITH Θ: O is upper bound; Θ is tight. "O(n²)" doesn't prove
//    the algorithm is EXACTLY O(n²) — it's AT MOST O(n²)
// 5. NOT SPECIFYING CASE: "O(n)" for worst vs average vs best
// 6. IGNORING SPACE: "O(n)" might mean time or space — always specify
// 7. CONFUSING INPUT SIZE: n is often "number of elements" but could be "number
//    of bits" (e.g., for numeric algorithms, input is binary)
// 8. NOT ANALYZING RECURSION: T(n) = T(n-1) + T(n-2) is NOT O(n) — it's exponential
// 9. MISSING NESTED LOOPS: two sequential loops is O(n), two nested loops is O(n²)
// 10. FORGETTING NON-CONSTANT STEP: O(n/3) = O(n) — constant divisor doesn't matter
// 11. FORGETTING LOG BASE: O(log₂ n) = O(log₁₀ n) = O(log n) — base doesn't matter
// 12. CONFUSING AMORTIZED WITH WORST: amortized O(1) can have O(n) individual ops
// 13. USING O FOR LOWER BOUND: "algorithm is O(n log n)" doesn't prove it NEEDS
//     O(n log n) — use Ω for lower bounds
// 14. ASSUMING BEST CASE = TYPICAL: average case is often the realistic one
// 15. IGNORING SPACE COMPLEXITY: O(n log n) time might need O(n) space (merge sort)
// 16. NOT ACCOUNTING FOR NON-LOOP WORK: initialization, allocation, GC overhead
// 17. CONFUSING INPUT DISTRIBUTION WITH SIZE: n² algorithm is fine for n=100 but
//     impossible for n=10^6 — check constraints first
// 18. MISCOUNTING RECURSION: each recursive call has its own stack frame
//     — space complexity includes the call stack
// 19. OVERLOOKING CONSTANTS IN EXPONENTIAL: 2^n vs 1.5^n are both exponential but
//     1.5^n is much faster in practice for reasonable n
// 20. NOT DISTINGUISHING TIGHT vs LOOSE: "algorithm is O(2^n)" might actually be
//     O(n²) — the upper bound is loose

//---------------- 7.8 Best Practices Summary -----------------
// When analyzing Big O:
//   1.  Identify the input size n (what is n? number of elements, length of string, etc.)
//   2.  Count OPERATIONS (arithmetic, comparisons, memory accesses)
//   3.  Express as a function of n
//   4.  Drop constants and lower-order terms
//   5.  State the complexity class (O(n²), O(n log n), etc.)
//   6.  Specify the case (worst/average/best)
//   7.  Specify time AND space
//   8.  Justify with code structure (nested loops, recursion)
//   9.  For recursion: solve the recurrence (Master Theorem or tree)
//  10.  Benchmark to verify — Big O is theory; actual performance may differ
//  11.  Mention constants when relevant (for small n)
//  12.  Note amortized vs worst when applicable


//============= 8. QUICK REFERENCE: BIG O =========================================

// NOTATIONS:
//   O(g)   — f ≤ c·g (upper bound)
//   Ω(g)   — f ≥ c·g (lower bound)
//   Θ(g)   — f = Θ(g) (tight bound: both O and Ω)
//   o(g)   — f < c·g strictly (little O)
//   ω(g)   — f > c·g strictly (little omega)
//
// GROWTH RATES (slowest to fastest):
//   O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2^n) < O(n!) < O(n^n)
//
// COMMON COMPLEXITIES (asymptotic classes):
//   O(1)        Constant      — array access, hash lookup
//   O(log n)    Logarithmic   — binary search, balanced BST
//   O(n)        Linear        — array scan, linear search
//   O(n log n)  Linearithmic  — merge sort, heap sort, FFT
//   O(n²)       Quadratic     — bubble/selection/insertion sort, naive two-sum
//   O(n³)       Cubic         — Floyd-Warshall, naive matrix multiply
//   O(2^n)      Exponential   — subsets, naive Fibonacci, TSP brute force
//   O(n!)       Factorial     — permutations, TSP brute force
//   O(n^n)      Worse         — naive N-Queens
//
// LOOP PATTERNS:
//   for (i = 0; i < n; i++)                → O(n)
//   for (i = 0; i < n; i++) for (j=0; j<n; j++) → O(n²)
//   for (i = 0; i < n; i += k)             → O(n/k) = O(n)
//   for (i = 1; i < n; i *= 2)             → O(log n)
//   for (i = 1; i < n; i *= k)             → O(log_k n) = O(log n)
//   for (i = 2; i*i <= n; i++)             → O(√n)
//   while (n > 0) n /= 2                   → O(log n)
//   nested: O(a) × O(b) = O(a × b)
//   sequential: O(a) + O(b) = O(max(a, b))
//
// RECURSION PATTERNS:
//   T(n) = T(n-1) + O(1)       → O(n)        (factorial)
//   T(n) = T(n/2) + O(1)       → O(log n)    (binary search)
//   T(n) = T(n/2) + O(n)       → O(n)        (quickselect)
//   T(n) = 2T(n/2) + O(1)      → O(n)        (sum)
//   T(n) = 2T(n/2) + O(n)      → O(n log n)  (merge sort)
//   T(n) = 2T(n/2) + O(n²)     → O(n²)       (combine dominates)
//   T(n) = 2T(n-1) + O(1)      → O(2^n)      (subset generation)
//   T(n) = T(n-1) + T(n-2) + 1 → O(2^n)      (Fibonacci)
//   T(n) = T(n-1) + O(n)       → O(n²)       (quick sort worst)
//   T(n) = 3T(n/2) + O(n)      → O(n^1.585)  (Karatsuba)
//   T(n) = 7T(n/2) + O(n²)     → O(n^2.807)  (Strassen)
//
// MASTER THEOREM (T(n) = a·T(n/b) + n^d):
//   d > log_b(a)  → Θ(n^d)             (root dominates)
//   d = log_b(a)  → Θ(n^d · log n)     (balanced)
//   d < log_b(a)  → Θ(n^log_b(a))      (leaves dominate)
//
// DATA STRUCTURES:
//   Array         — access O(1), insert/remove middle O(n), push O(1) amortized
//   Object/Map    — get/set/delete O(1) average
//   Set           — has/add/delete O(1) average
//   Stack         — push/pop O(1)
//   Queue         — enqueue O(1), dequeue O(1) with circular buffer (else O(n))
//   Linked List   — access O(n), insert/delete at head O(1)
//   BST (balanced)— search/insert/delete O(log n)
//   Heap          — insert/pop O(log n), peek O(1)
//   Trie          — insert/search O(L) where L = key length
//   Hash table    — O(1) average, O(n) worst
//
// ALGORITHM COMPLEXITIES:
//   Sorting:       merge O(n log n), quick O(n log n) avg, heap O(n log n),
//                  bubble/select/insert O(n²), TimSort O(n log n)
//   Searching:     linear O(n), binary O(log n), hash O(1) average
//   Graph:         BFS/DFS O(V+E), Dijkstra O(E log V), Floyd O(V³),
//                  Bellman-Ford O(VE), Kruskal O(E log E), Prim O(E log V)
//   String:        naive O(nm), KMP O(n+m), Boyer-Moore O(n/m) best,
//                  Rabin-Karp O(n+m), Aho-Corasick O(n+m+z)
//   DP:            knapsack O(nW), LCS O(mn), edit O(mn), LIS O(n log n),
//                  matrix chain O(n³), TSP O(n²2^n)
//   Selection:     quickselect O(n) avg, median of medians O(n)
//
// PRACTICAL LIMITS (assuming ~10^8 ops/sec in JS):
//   n ≤ 10:      O(n!), O(2^n) acceptable
//   n ≤ 20:      O(2^n), O(n² 2^n) acceptable
//   n ≤ 100:     O(n³) acceptable
//   n ≤ 1,000:   O(n²) acceptable
//   n ≤ 10^5:    O(n log n) acceptable
//   n ≤ 10^6:    O(n), O(n log n) acceptable
//   n ≤ 10^9:    O(log n), O(√n) acceptable
//   n > 10^9:    O(log n), O(1) only
//
// BIG O VS REALITY:
//   Big O ignores:
//   - Constant factors (3n vs 100n both O(n))
//   - Lower-order terms (n² + n = O(n²))
//   - Hardware speed (CPU, cache, memory bandwidth)
//   - Language/runtime (JIT, GC, interpreter)
//   - Implementation details (loop structure, branch prediction)
//   - Input distribution (average vs worst case)
//
//   Big O tells you: HOW THE RUNTIME SCALES as n grows.
//   For real performance: BENCHMARK on real inputs.
//
// COMMON MISTAKES:
//   1. Confusing O with Θ (upper vs tight)
//   2. Not specifying case (worst/average/best)
//   3. Forgetting space complexity
//   4. Ignoring recursion stack (space!)
//   5. Miscounting nested loops (multiply, don't add)
//   6. Forgetting that n² + n = O(n²) (drop lower terms)
//   7. Using O for lower bounds (use Ω)
//   8. Confusing amortized with worst case
//   9. Forgetting that big O is for LARGE n (small n may behave differently)
//  10. Assuming O(n log n) always beats O(n²) (small n: constants matter)