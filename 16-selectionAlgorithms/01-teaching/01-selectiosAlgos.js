//----------------------------------------------------------------------------------------------
//-------------------------- Selection Algorithms in JavaScript --------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. WHAT ARE SELECTION ALGORITHMS =========================================

// SELECTION ALGORITHMS find the k-th smallest (or k-th largest) element of a collection
// WITHOUT fully sorting the collection. This is the "order statistics" problem.
//
// Given an array a[0..n-1] and an integer k (0-indexed), return the element that would
// appear at position k if the array were sorted. Equivalently:
//   - k = 0        -> MINIMUM
//   - k = n-1      -> MAXIMUM
//   - k = n/2      -> MEDIAN (lower/upper depending on convention)
//   - k = n/4      -> first quartile
//   - k = 3n/4     -> third quartile
//   - k arbitrary  -> k-th order statistic
//
// KEY INSIGHT: You do NOT need to sort everything to find one order statistic.
//   - Sorting + indexing:        O(n log n)
//   - Partition-based selection: O(n) average (quickselect)
//   - Median of medians:         O(n) WORST CASE (deterministic linear)
//
// The problem is called "selection" (not "search") because you're selecting an element
// by its RANK, not by its value. Searching asks "where is 42?"; selection asks
// "what is the 5th smallest?".
//
// RELATED OPERATIONS:
//   - k-th smallest / k-th largest
//   - median / lower median / upper median
//   - quartiles / percentiles / deciles
//   - top-k elements (k smallest or k largest, often sorted)
//   - k-th smallest in a stream (online selection)
//   - k-th smallest in two sorted arrays
//   - order-statistics tree (dynamic selection with insert/delete)
//
// FORMAL DEFINITION:
//   select(a, k) = the element x in a such that exactly k elements of a are < x
//   (for distinct elements). For duplicates, x is the element at index k in sorted order.
//
// COMPLEXITY LOWER BOUND:
//   - Comparison-based selection of the MEDIAN requires Ω(n) comparisons (adversary argument)
//   - Selection of arbitrary k also requires Ω(n)
//   - So O(n) is OPTIMAL for comparison-based selection — and it is achievable!
//   - This is surprising: sorting is Ω(n log n), but selection is only Ω(n).
//     You can find the median in LINEAR time without sorting.
//
// NOTE: Selection is closely related to:
//   - Quickselect (Hoare's selection algorithm) — O(n) average, O(n²) worst
//   - Median of medians (Blum-Floyd-Pratt-Rivest-Tarjan, 1973) — O(n) worst case
//   - Introselect — hybrid: quickselect + median-of-medians fallback (used in C++ STL)
//   - Heap-based selection — O(n log k) for top-k, O(n) for min/max
//   - BFPRT — another name for median of medians


//============= 2. WHY ARE SELECTION ALGORITHMS NECESSARY =========================================

// Selection solves problems where you need ONE (or a few) order statistics,
// and sorting the entire collection would be wasteful.
//
// 1.  MEDIAN / PERCENTILES     — statistics, data analysis, robust averages
// 2.  TOP-K / BOTTOM-K         — leaderboards, recommendations, "top 10 products"
// 3.  QUANTILES / BUCKETING    — histogram binning, data partitioning
// 4.  OUTLIER DETECTION        — IQR (Q1, Q3) for box plots and anomaly detection
// 5.  MEDIAN FILTER            — image/signal denoising (replace pixel with neighborhood median)
// 6.  QUICKSELECT AS SUBROUTINE— quick sort's partition, nth_element in C++
// 7.  ORDER-STATISTICS TREES   — dynamic k-th smallest with insert/delete
// 8.  WEIGHTED MEDIAN          — facility location, 1D k-median clustering
// 9.  ROBUST ESTIMATORS        — median absolute deviation (MAD), trimmed mean
// 10. COMPUTER GRAPHICS        — median cut for color quantization, k-d tree construction
// 11. MACHINE LEARNING         — k-NN (k nearest neighbors), medoid clustering
// 12. DATABASES                — ORDER BY ... LIMIT k (top-k queries), percentile_cont
// 13. STREAMING ANALYTICS      — approximate median with heaps or sketches
// 14. SELECTION IN SORTED ARRAYS — k-th of two sorted arrays in O(log n)
// 15. RESOURCE ALLOCATION      — find the threshold that splits a budget
//
// Real-world examples:
//   - "Find the median salary of employees" (without sorting all salaries)
//   - "Top 10 highest-rated restaurants near me" (heap-based top-k)
//   - "Find the 95th percentile latency" (percentile selection)
//   - Image denoising: replace each pixel with the median of its 3×3 neighborhood
//   - LeetCode "Kth Largest Element in an Array" — classic quickselect problem
//   - "Median of Two Sorted Arrays" — O(log n) selection on two arrays
//   - "K Closest Points to Origin" — top-k with a heap
//   - "Find the k-th smallest in a stream" — two-heap or order-statistics tree
//
// WHY NOT JUST SORT?
//   - Sorting is O(n log n); selection is O(n) — faster for a single query
//   - For large n (millions), the difference is significant
//   - For streaming data, you can't sort everything — maintain top-k with a heap
//   - For memory-constrained systems, selection uses O(1) extra space (in-place)
//   - For dynamic data (insert/delete), an order-statistics tree beats re-sorting


//============= 3. CLASSIFICATION OF SELECTION ALGORITHMS =========================================

//---------------- 3.1 By Approach -----------------
// SORT-BASED:           sort the array, return arr[k]                    — O(n log n)
// PARTITION-BASED:      quickselect — partition around a pivot, recurse  — O(n) avg
// DETERMINISTIC LINEAR: median of medians (BFPRT) — guaranteed O(n)      — O(n) worst
// HEAP-BASED:           min-heap / max-heap for top-k                    — O(n log k)
// HYBRID:               introselect — quickselect + median-of-medians    — O(n) worst
// STREAMING:            two heaps, order-statistics tree, sketches       — O(log n) per op
// TWO-SORTED-ARRAYS:    binary search on the partition                  — O(log n)
// TREE-BASED:           order-statistics tree (augmented BST)            — O(log n) query
// QUANTILE SKETCHES:    t-digest, KLL, Greenwald-Khanna                 — approximate

//---------------- 3.2 By Determinism / Guarantee -----------------
// RANDOMIZED:     quickselect with random pivot — O(n) expected, O(n²) worst (rare)
// DETERMINISTIC:  median of medians — O(n) worst case, but higher constants
// HEURISTIC:      heap-based top-k — O(n log k) guaranteed
// APPROXIMATE:    t-digest, KLL sketch — O(1) memory, error bounds

//---------------- 3.3 By Output -----------------
// SINGLE ELEMENT:   k-th smallest / k-th largest / median
// SORTED TOP-K:     k smallest elements in sorted order
// UNSORTED TOP-K:   k smallest elements in any order (heap-based)
// PARTITIONED:      elements < pivot, == pivot, > pivot (Dutch national flag)
// ALL ORDER STATS:  full sort (only way to get all k-th values cheaply)

//---------------- 3.4 By Data Structure -----------------
// ARRAY:            quickselect, median of medians, heap-based
// LINKED LIST:      merge sort + index, or selection via merge (no random access)
// STREAM:           two heaps (for median), order-statistics tree, sketches
// SORTED ARRAYS:    binary search on partition (k-th of two sorted arrays)
// TREE:             order-statistics tree (augmented BST with subtree sizes)
// HEAP:             min-heap for k-th smallest, max-heap for k-th largest

//---------------- 3.5 By Memory Usage -----------------
// IN-PLACE:         quickselect, median of medians — O(1) extra
// O(k) SPACE:       heap-based top-k — O(k) extra
// O(n) SPACE:       sort-based, merge-based — O(n) extra
// O(log n) SPACE:   recursive quickselect stack

//---------------- 3.6 Summary Table of Selection Algorithms -----------------
// ALGORITHM              | TIME (avg)   | TIME (worst) | SPACE   | GUARANTEE    | NOTES
// -----------------------|--------------|--------------|---------|--------------|---------------------------
// Sort + index           | O(n log n)   | O(n log n)   | O(n)/O(1)| deterministic| simple; full order
// Quickselect (random)   | O(n)         | O(n²)        | O(1)    | expected O(n)| fastest in practice
// Quickselect (median-of-3)| O(n)       | O(n²)        | O(1)    | expected O(n)| better pivot
// Median of medians      | O(n)         | O(n)         | O(1)*   | GUARANTEED O(n)| high constants
// Introselect            | O(n)         | O(n)         | O(1)    | guaranteed O(n)| STL nth_element
// Min/max (k=0 or n-1)   | O(n)         | O(n)         | O(1)    | deterministic| single pass
// Heap top-k (unsorted)  | O(n log k)   | O(n log k)   | O(k)    | deterministic| streaming-friendly
// Heap top-k (sorted)    | O(n log k)   | O(n log k)   | O(k)    | deterministic| k log k to sort output
// Two-heap median (stream)| O(log n)    | O(log n)     | O(n)    | deterministic| online median
// Order-statistics tree  | O(log n)     | O(log n)     | O(n)    | deterministic| dynamic; insert/delete
// k-th of two sorted     | O(log n)     | O(log n)     | O(1)    | deterministic| binary search partition
// BFPRT (median of medians)| O(n)       | O(n)         | O(1)*   | GUARANTEED O(n)| theoretical importance
//
// (* recursive median-of-medians uses O(log n) stack; iterative variant O(1))
//
// KEY OBSERVATIONS:
// - Sorting is O(n log n); selection is O(n) — selection is asymptotically faster
// - Quickselect is the FASTEST in practice (low constants, cache-friendly) but O(n²) worst
// - Median of medians gives GUARANTEED O(n) but with large constants (slower in practice)
// - Introselect combines both: quickselect first, switch to median-of-medians on bad pivots
// - For top-k with small k, heap-based is better: O(n log k) < O(n log n)
// - For k close to n/2, quickselect is optimal: O(n) expected
// - For streaming median, two-heap or order-statistics tree is the standard
// - For dynamic data, order-statistics tree gives O(log n) query and update
// - The MEDIAN specifically requires Ω(n) comparisons — O(n) is optimal

//---------------- 3.7 Which Selection Algorithm to Use? -----------------
// - Default in JS (simple):       sort + index  (fine for small n)
// - k-th smallest, one-off:       quickselect (randomized pivot) — fastest in practice
// - k-th smallest, worst-case:    median of medians (or introselect)
// - k = 0 or k = n-1:             single linear scan (min/max)
// - Top-k, small k:               min-heap (k smallest) or max-heap (k largest)
// - Top-k SORTED:                 heap + sort the k results — O(n log k + k log k)
// - Streaming median:             two heaps (max-heap left, min-heap right)
// - Dynamic order statistics:     order-statistics tree (augmented BST / Fenwick)
// - k-th of two sorted arrays:    binary search on partition — O(log n)
// - Approximate percentile:       t-digest / KLL sketch — O(1) memory
// - Already mostly sorted:        insertion-based or quickselect with first/last pivot is fine
// - Large n, memory-constrained:  in-place quickselect (O(1) extra)
// - Need ALL order statistics:    sort the array (nothing cheaper)
// - Linked list:                  merge sort + index (no random access for quickselect)


//============= 4. SELECTION BY SORTING =========================================

// The simplest approach: sort the array, then return arr[k].
// Time: O(n log n) — worse than quickselect O(n), but simple and cache-friendly.
// Space: O(n) for JS sort (TimSort) or O(1) in-place for some algorithms.
// PRACTICAL: fine for small arrays, or when you need multiple order statistics,
//            or when the array is already nearly sorted (TimSort is adaptive).
//
// Sorting gives you ALL order statistics at once — if you need more than one,
// sorting may beat repeated quickselect calls.

function selectBySort(arr, k) {
  if (k < 0 || k >= arr.length) throw new RangeError("k out of range") ;
  const sorted = [...arr].sort((a, b) => a - b) ;   // copy first — don't mutate caller
  return sorted[k] ;
}
console.log(selectBySort([5, 1, 4, 2, 8, 3], 2)) ;  // 3  (3rd smallest, 0-indexed)
console.log(selectBySort([5, 1, 4, 2, 8, 3], 0)) ;  // 1  (minimum)
console.log(selectBySort([5, 1, 4, 2, 8, 3], 5)) ;  // 8  (maximum)

// Median via sorting — copy the array, sort, take middle
function medianBySort(arr) {
  if (arr.length === 0) return undefined ;
  const sorted = [...arr].sort((a, b) => a - b) ;
  const mid = sorted.length >> 1 ;
  if (sorted.length % 2 === 1) return sorted[mid] ;           // odd -> middle
  return (sorted[mid - 1] + sorted[mid]) / 2 ;                // even -> average
}
console.log(medianBySort([3, 1, 4, 1, 5, 9, 2])) ;  // 3 (odd length, sorted [1,1,2,3,4,5,9])
console.log(medianBySort([1, 2, 3, 4])) ;            // 2.5 (even length)

// Lower median (always an actual element) — for even length, pick left middle
function lowerMedianBySort(arr) {
  if (arr.length === 0) return undefined ;
  const sorted = [...arr].sort((a, b) => a - b) ;
  return sorted[(sorted.length - 1) >> 1] ;
}

// Top-k elements in sorted order via sorting — O(n log n)
function topKSortedBySort(arr, k) {
  return [...arr].sort((a, b) => b - a).slice(0, k) ;   // k largest
}

// WHY sorting is suboptimal for a SINGLE order statistic:
//   n = 1,000,000
//   - sort + index:  ~20,000,000 comparisons (n log n)
//   - quickselect:   ~2,000,000 comparisons (2n expected) — 10× faster
// But for multiple k values (say 1000 order stats), sorting wins:
//   - sort once:     n log n + 1000 lookups
//   - quickselect × 1000:  1000 × n — much worse

// WHEN TO USE SORTING FOR SELECTION:
// - n is small (< ~100)
// - You need MULTIPLE order statistics (e.g., all quartiles)
// - The array is already nearly sorted (TimSort is O(n) adaptive)
// - You want the simplest correct code
// - You need the sorted array anyway for other reasons


//============= 5. PARTITION-BASED SELECTION (QUICKSELECT) =========================================

// QUICKSELECT (Hoare's selection algorithm, 1961) — find the k-th smallest in O(n) average:
//   1. Pick a PIVOT (random, median-of-3, or first/last)
//   2. PARTITION the array so elements < pivot are left, > pivot are right
//   3. Let p = final index of pivot (in sorted order)
//   4. If p == k: return pivot
//      If p > k:  recurse on LEFT part  (k is in left)
//      If p < k:  recurse on RIGHT part (k is in right) — adjusted k
//   5. Only ONE side is recursed on — this is why it's O(n) average, not O(n log n)
//
// Time: O(n) average, O(n²) worst (adversarial or already-sorted with bad pivot)
// Space: O(1) in-place (iterative) or O(log n) stack (recursive, balanced pivots)
//        O(n) worst-case stack (unbalanced pivots)
// PRACTICAL: fastest selection in practice; randomized pivot avoids the worst case.
//            This is what C++ std::nth_element uses (introselect variant).
//
// WHY O(n) AVERAGE: The recurrence is T(n) = T(n/2) + O(n) on average.
//   By the master theorem (or geometric series): n + n/2 + n/4 + ... = 2n = O(n).
//   Even though the partition step is O(n), we only recurse into ONE side.
//
// WHY O(n²) WORST: If the pivot is always the largest or smallest (e.g., sorted input
//   with first/last pivot), the partition is n-1 elements on one side and 0 on the other.
//   The recurrence becomes T(n) = T(n-1) + O(n) = O(n²).
//   FIX: RANDOMIZE the pivot, or use median-of-3, or use median-of-medians.

//---------------- 5.1 Lomuto Partition (simple, pivot = last element) -----------------
function partitionLomuto(arr, lo, hi, pivotIdx) {
  // Move pivot to end
  [arr[pivotIdx], arr[hi]] = [arr[hi], arr[pivotIdx]] ;
  const pivot = arr[hi] ;
  let i = lo - 1 ;
  for (let j = lo; j < hi; j++) {
    if (arr[j] <= pivot) {
      i++ ;
      [arr[i], arr[j]] = [arr[j], arr[i]] ;
    }
  }
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]] ;
  return i + 1 ;   // final index of pivot
}

//---------------- 5.2 Quickselect (randomized Lomuto) -----------------
function quickselect(arr, k, lo = 0, hi = arr.length - 1) {
  if (k < 0 || k >= arr.length) throw new RangeError("k out of range") ;
  while (lo < hi) {
    // Random pivot — avoids O(n²) on sorted input
    const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
    const p = partitionLomuto(arr, lo, hi, randIdx) ;
    if (p === k) return arr[p] ;
    if (k < p) hi = p - 1 ;      // k is in left part
    else lo = p + 1 ;            // k is in right part
  }
  return arr[lo] ;
}
console.log(quickselect([5, 1, 4, 2, 8, 3], 2)) ;  // 3  (3rd smallest)
console.log(quickselect([5, 1, 4, 2, 8, 3], 0)) ;  // 1  (minimum)
console.log(quickselect([5, 1, 4, 2, 8, 3], 5)) ;  // 8  (maximum)

// Median via quickselect — O(n) average, O(1) space
function medianQuickselect(arr) {
  if (arr.length === 0) return undefined ;
  const copy = [...arr] ;           // don't mutate caller
  const mid = copy.length >> 1 ;
  if (copy.length % 2 === 1) return quickselect(copy, mid) ;
  // Even: average of two middle values. Find both — or partition once and take both.
  const lower = quickselect(copy, mid - 1) ;
  // Re-find upper (copy is modified; use a fresh copy or partition carefully)
  const copy2 = [...arr] ;
  const upper = quickselect(copy2, mid) ;
  return (lower + upper) / 2 ;
}
console.log(medianQuickselect([3, 1, 4, 1, 5, 9, 2])) ;  // 3
console.log(medianQuickselect([1, 2, 3, 4])) ;            // 2.5

//---------------- 5.3 Hoare Partition (faster, fewer swaps) -----------------
// Hoare's partition scheme — two pointers moving toward each other.
// Returns an index j such that arr[lo..j] <= pivot and arr[j+1..hi] >= pivot.
// NOTE: returns a SPLIT point, not the pivot's final position. Quickselect
// must handle this slightly differently (compare k to j and j+1).

function partitionHoare(arr, lo, hi, pivotIdx) {
  const pivot = arr[pivotIdx] ;
  let i = lo - 1, j = hi + 1 ;
  while (true) {
    do { i++ ; } while (arr[i] < pivot) ;
    do { j-- ; } while (arr[j] > pivot) ;
    if (i >= j) return j ;
    [arr[i], arr[j]] = [arr[j], arr[i]] ;
  }
}

function quickselectHoare(arr, k, lo = 0, hi = arr.length - 1) {
  if (k < 0 || k >= arr.length) throw new RangeError("k out of range") ;
  while (lo < hi) {
    const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
    const split = partitionHoare(arr, lo, hi, randIdx) ;
    // split is an index where arr[lo..split] <= pivot and arr[split+1..hi] >= pivot
    if (k <= split) hi = split ;
    else lo = split + 1 ;
  }
  return arr[lo] ;
}
console.log(quickselectHoare([5, 1, 4, 2, 8, 3], 2)) ;  // 3

//---------------- 5.4 Three-Way Partition (Dutch National Flag) -----------------
// Handles MANY DUPLICATES in O(n) — crucial when the array has repeated values.
// Partitions into: [< pivot] [== pivot] [> pivot]
// Returns [lt, gt] where arr[lt..gt] == pivot.
// If k is in [lt, gt], the answer is pivot (O(1) done!).
// Used by both quickselect and quick sort (three-way quicksort).

function threeWayPartition(arr, lo, hi, pivotIdx) {
  const pivot = arr[pivotIdx] ;
  let lt = lo, i = lo, gt = hi ;
  while (i <= gt) {
    if (arr[i] < pivot) { [arr[lt], arr[i]] = [arr[i], arr[lt]] ; lt++ ; i++ ; }
    else if (arr[i] > pivot) { [arr[i], arr[gt]] = [arr[gt], arr[i]] ; gt-- ; }
    else i++ ;
  }
  return [lt, gt] ;
}

function quickselectThreeWay(arr, k, lo = 0, hi = arr.length - 1) {
  if (k < 0 || k >= arr.length) throw new RangeError("k out of range") ;
  while (lo <= hi) {
    const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
    const [lt, gt] = threeWayPartition(arr, lo, hi, randIdx) ;
    if (k < lt) hi = lt - 1 ;
    else if (k > gt) lo = gt + 1 ;
    else return arr[lt] ;       // k falls in the equal-to-pivot region
  }
  return undefined ;
}
console.log(quickselectThreeWay([5, 1, 4, 2, 2, 2, 8, 3], 3)) ;  // 2 (k=3 falls in the 2s)

//---------------- 5.5 Quickselect Pitfalls -----------------
// 1. Forgetting to RANDOMIZE the pivot -> O(n²) on sorted input
// 2. Mutating the caller's array — document or copy first
// 3. Off-by-one in partition return value — Lomuto returns final pivot index,
//    Hoare returns a split point; they need different loop conditions
// 4. Stack overflow on huge arrays with recursive implementation and bad pivots
//    -> use iterative (while loop) version
// 5. Not handling k out of range — throw RangeError
// 6. Duplicates with Lomuto: all equal elements on one side -> O(n²) if many duplicates
//    -> use three-way partition (Dutch national flag)
// 7. Quickselect is NOT stable — if you need stable top-k, use sort or heap
// 8. Quickselect finds ONE order statistic; for multiple, sort is usually better
// 9. Median-of-3 helps but doesn't guarantee O(n) — adversarial input still O(n²)
// 10. k-th largest: use k_largest = n - 1 - k_smallest (0-indexed)


//============= 6. LINEAR SELECTION — MEDIAN OF MEDIANS (BFPRT) =========================================

// MEDIAN OF MEDIANS (Blum, Floyd, Pratt, Rivest, Tarjan, 1973) — guaranteed O(n) worst case.
// Also called BFPRT (after the authors) or "median of medians" algorithm.
//
// THE PROBLEM: Quickselect is O(n) average, but O(n²) worst (adversarial pivots).
// We need a DETERMINISTIC pivot that is "good enough" to guarantee linear time.
//
// THE IDEA: Find an APPROXIMATE median as the pivot — not the true median, but
// one guaranteed to be within a constant fraction of the true median.
//   1. Split the array into groups of 5 (the constant 5 is key)
//   2. Sort each group of 5 and take its MEDIAN (constant work per group)
//   3. Recursively find the MEDIAN of these medians -> this is the PIVOT
//   4. Partition the array around this pivot (like quickselect)
//   5. Recurse on one side (like quickselect)
//
// WHY O(n) WORST: The pivot is guaranteed to be between the 30th and 70th percentile
//   (within a constant factor of the true median). This guarantees the partition
//   leaves at most 7n/10 elements on the larger side. So:
//     T(n) = T(n/5)  [recursive median of medians]
//          + O(n)    [partition]
//          + T(7n/10) [larger side recursion]
//   By the master theorem (or Akra-Bazzi), T(n) = O(n).
//
// WHY GROUPS OF 5? The magic constant. Groups of 3 give 2n/3 recursion -> O(n log n).
//   Groups of 5 give 7n/10 -> O(n). Groups of 7 give 5n/7 -> O(n) but more work.
//   5 is the smallest constant that works for linear time.
//
// PRACTICAL NOTE: Despite O(n) worst case, median of medians has HIGH CONSTANTS —
//   it's slower in practice than randomized quickselect for typical inputs.
//   Its importance is THEORETICAL (proves O(n) selection is possible) and as a
//   FALLBACK in introselect (when quickselect hits a bad pivot pattern).
//
// INTROSELECT (used by C++ std::nth_element): quickselect first; if recursion depth
//   exceeds a threshold (~2 log n), switch to median of medians. Best of both worlds.

//---------------- 6.1 Helper: insertion sort for small groups -----------------
function insertionSortRange(arr, lo, hi) {
  for (let i = lo + 1; i <= hi; i++) {
    const key = arr[i] ;
    let j = i - 1 ;
    while (j >= lo && arr[j] > key) {
      arr[j + 1] = arr[j] ;
      j-- ;
    }
    arr[j + 1] = key ;
  }
}

//---------------- 6.2 Median of Medians Pivot Selection -----------------
// Returns an element (pivot VALUE) that is a good approximation of the median.
// Does NOT preserve the array order — it mutates arr during selection.
// (In practice, we can select the pivot index instead of value to avoid searching.)

function medianOfMediansPivot(arr, lo, hi) {
  const n = hi - lo + 1 ;
  if (n <= 5) {
    insertionSortRange(arr, lo, hi) ;
    return arr[lo + (n >> 1)] ;    // median of small group
  }
  // Collect medians of each group of 5
  const medians = [] ;
  for (let i = lo; i <= hi; i += 5) {
    const groupHi = Math.min(i + 4, hi) ;
    insertionSortRange(arr, i, groupHi) ;
    medians.push(arr[i + ((groupHi - i) >> 1)]) ;
  }
  // Recursively find median of the medians
  // We store medians in a separate array; find its median via recursion
  return medianOfMediansValue(medians) ;
}

function medianOfMediansValue(arr) {
  if (arr.length <= 5) {
    const sorted = [...arr].sort((a, b) => a - b) ;
    return sorted[arr.length >> 1] ;
  }
  const medians = [] ;
  for (let i = 0; i < arr.length; i += 5) {
    const group = arr.slice(i, i + 5).sort((a, b) => a - b) ;
    medians.push(group[group.length >> 1]) ;
  }
  return medianOfMediansValue(medians) ;
}

//---------------- 6.3 Full Median of Medians Selection (with partition) -----------------
// Deterministic O(n) worst-case k-th smallest.
// NOTE: This implementation partitions around the pivot VALUE (not index).
// For correctness with duplicates, three-way partition is used.

function partitionAroundValue(arr, lo, hi, pivot) {
  // Three-way partition: < pivot, == pivot, > pivot
  let lt = lo, i = lo, gt = hi ;
  while (i <= gt) {
    if (arr[i] < pivot) { [arr[lt], arr[i]] = [arr[i], arr[lt]] ; lt++ ; i++ ; }
    else if (arr[i] > pivot) { [arr[i], arr[gt]] = [arr[gt], arr[i]] ; gt-- ; }
    else i++ ;
  }
  return [lt, gt] ;
}

function medianOfMediansSelect(arr, k, lo = 0, hi = arr.length - 1) {
  if (k < 0 || k >= arr.length) throw new RangeError("k out of range") ;
  while (lo <= hi) {
    const pivot = medianOfMediansPivot(arr, lo, hi) ;
    const [lt, gt] = partitionAroundValue(arr, lo, hi, pivot) ;
    if (k < lt) hi = lt - 1 ;
    else if (k > gt) lo = gt + 1 ;
    else return arr[lt] ;     // k falls in the == pivot region
  }
  return undefined ;
}

console.log(medianOfMediansSelect([5, 1, 4, 2, 8, 3], 2)) ;   // 3
console.log(medianOfMediansSelect([5, 1, 4, 2, 8, 3], 0)) ;   // 1
console.log(medianOfMediansSelect([5, 1, 4, 2, 8, 3], 5)) ;   // 8

// Median via median of medians — guaranteed O(n)
function medianDeterministic(arr) {
  if (arr.length === 0) return undefined ;
  const copy = [...arr] ;
  const mid = copy.length >> 1 ;
  if (copy.length % 2 === 1) return medianOfMediansSelect(copy, mid) ;
  const copy2 = [...arr] ;
  return (medianOfMediansSelect(copy, mid - 1) + medianOfMediansSelect(copy2, mid)) / 2 ;
}
console.log(medianDeterministic([3, 1, 4, 1, 5, 9, 2])) ;  // 3
console.log(medianDeterministic([1, 2, 3, 4])) ;            // 2.5

//---------------- 6.4 Introselect (Hybrid: quickselect + median of medians fallback) -----------------
// Start with quickselect (fast in practice). Track recursion depth.
// If depth exceeds a threshold (e.g., 2 * log2(n)), switch to median of medians.
// This gives O(n) worst case AND fast typical-case performance.
// This is what C++ std::nth_element implements.

function introselect(arr, k, lo = 0, hi = arr.length - 1) {
  if (k < 0 || k >= arr.length) throw new RangeError("k out of range") ;
  let depth = 0 ;
  const maxDepth = 2 * Math.ceil(Math.log2(arr.length + 1)) ;
  while (lo <= hi) {
    if (depth >= maxDepth) {
      // Fallback to deterministic median of medians on this subrange
      return medianOfMediansSelect(arr, k, lo, hi) ;
    }
    const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
    const [lt, gt] = threeWayPartition(arr, lo, hi, randIdx) ;
    if (k < lt) { hi = lt - 1 ; depth++ ; }
    else if (k > gt) { lo = gt + 1 ; depth++ ; }
    else return arr[lt] ;
  }
  return undefined ;
}
console.log(introselect([5, 1, 4, 2, 8, 3], 2)) ;  // 3

//---------------- 6.5 Why Groups of 5? (Analysis) -----------------
// With groups of 5:
//   - There are n/5 groups, so the median-of-medians array has n/5 elements
//   - Recursive call on medians: T(n/5)
//   - The median of medians (pivot) is >= at least 3 elements in each of the
//     (n/5)/2 groups that have medians <= pivot -> 3n/10 elements are <= pivot
//   - Symmetrically, 3n/10 elements are >= pivot
//   - So the larger side of the partition has at most n - 3n/10 = 7n/10 elements
//   - Recurrence: T(n) = T(n/5) + T(7n/10) + O(n)
//   - Since 1/5 + 7/10 = 2/10 + 7/10 = 9/10 < 1, by Akra-Bazzi: T(n) = O(n)
//
// With groups of 3:
//   - Recursive call: T(n/3)
//   - Pivot guarantees only 1/3 on each side (not 3/10)
//   - Larger side <= 2n/3
//   - Recurrence: T(n) = T(n/3) + T(2n/3) + O(n) -> 1/3 + 2/3 = 1 -> O(n log n) !
//   - So groups of 3 does NOT give linear time. Groups of 5 is the minimum.
//
// With groups of 7:
//   - Recursive call: T(n/7)
//   - Pivot >= 4/7? Actually 4 elements per 7 -> 4n/7 guaranteed on each side
//   - Larger side <= 3n/7 (no: 7n/7 - 4n/7 = 3n/7, actually 4n/7... let me be careful)
//   - Empirically: groups of 7 also works and may have slightly better constants,
//     but groups of 5 is the classic textbook choice.

//---------------- 6.6 Median of Medians Pitfalls -----------------
// 1. HIGH CONSTANTS — slower than randomized quickselect in practice despite O(n)
// 2. Must use three-way partition to handle duplicates correctly
// 3. The pivot returned is a VALUE, not an index — you must partition by value
// 4. Recursive call on medians must not mutate the original array's structure
//    in a way that breaks the partition (use a separate array or careful in-place)
// 5. Base case: groups of <= 5 need sorting + middle element
// 6. If all elements are equal, three-way partition handles it in O(n) (done immediately)
// 7. Implementation bugs are common — the pivot selection must be EXACTLY the median
//    of each group's medians, not an approximation
// 8. In JS, recursion depth is O(log n) for median-of-medians — safe for n up to 2^53
//    (but converting to iterative requires a stack)
// 9. Don't confuse median of medians (approximate median) with the true median —
//    the pivot is guaranteed to be within [30th, 70th] percentile, not exact
// 10. For small n, just sort — the overhead of median-of-medians isn't worth it


//============= 7. FINDING THE K SMALLEST ELEMENTS IN SORTED ORDER =========================================

// This is a different problem from "find the k-th smallest":
//   - k-th smallest:  return ONE element (O(n) via quickselect)
//   - k smallest sorted: return k elements, SORTED (O(n log k) via heap, or O(n log n) via sort)
//
// If k is small (k << n), heap-based is much faster than sorting everything.
// If k is large (k ≈ n), sorting is simpler and comparable.
//
// APPROACHES:
//   1. Sort + slice              — O(n log n) — simple, full sort
//   2. Min-heap + extract k      — O(n + k log n) — build heap O(n), pop k times O(k log n)
//   3. Max-heap of size k        — O(n log k) — maintain k smallest; sort at end O(k log k)
//   4. Quickselect + sort k      — O(n + k log k) — quickselect to partition, sort the k part
//   5. Partial sort (sorted prefix) — O(n log k) — insertion sort the first k, then scan
//
// WHICH IS BEST?
//   - k small (k < 100):        max-heap of size k — O(n log k)
//   - k ≈ n/2:                  quickselect + sort — O(n + k log k)
//   - k ≈ n:                    just sort — O(n log n)
//   - Streaming data:           max-heap of size k (can't sort what you don't have yet)
//   - Need stable output:       sort-based or heap-based (heap is not stable)

//---------------- 7.1 Approach 1: Sort + Slice -----------------
// Simplest; O(n log n). Fine for small n or when you need to sort anyway.
function kSmallestBySort(arr, k) {
  if (k < 0 || k > arr.length) throw new RangeError("k out of range") ;
  return [...arr].sort((a, b) => a - b).slice(0, k) ;
}
console.log(kSmallestBySort([5, 1, 4, 2, 8, 3], 3)) ;  // [1, 2, 3]

//---------------- 7.2 Approach 2: Min-Heap + Extract k -----------------
// Build a min-heap of all n elements (O(n)), then pop k times (O(k log n)).
// Time: O(n + k log n). Space: O(n) for the heap.
// Better than sorting when k is small (k log n < n log n).
function kSmallestByMinHeap(arr, k) {
  if (k < 0 || k > arr.length) throw new RangeError("k out of range") ;
  const heap = [...arr] ;
  // Build min-heap in O(n)
  for (let i = (heap.length >> 1) - 1; i >= 0; i--) siftDownMin(heap, i, heap.length) ;
  const result = [] ;
  for (let i = 0; i < k; i++) {
    result.push(heap[0]) ;
    const last = heap.pop() ;
    if (heap.length > 0) { heap[0] = last ; siftDownMin(heap, 0, heap.length) ; }
  }
  return result ;
}
function siftDownMin(heap, i, size) {
  while (true) {
    let smallest = i ;
    const l = 2 * i + 1, r = 2 * i + 2 ;
    if (l < size && heap[l] < heap[smallest]) smallest = l ;
    if (r < size && heap[r] < heap[smallest]) smallest = r ;
    if (smallest === i) break ;
    [heap[i], heap[smallest]] = [heap[smallest], heap[i]] ;
    i = smallest ;
  }
}
console.log(kSmallestByMinHeap([5, 1, 4, 2, 8, 3], 3)) ;  // [1, 2, 3]

//---------------- 7.3 Approach 3: Max-Heap of Size k (Best for Small k) -----------------
// Maintain a max-heap of the k smallest elements seen so far:
//   - Push first k elements into the heap
//   - For each remaining element x:
//       if x < heap.max (heap root), replace root with x and sift down
//   - At the end, heap contains the k smallest elements (unsorted)
//   - Sort the heap to get them in ascending order
// Time: O(n log k + k log k) — build O(k), scan O(n log k), sort output O(k log k)
// Space: O(k) — only k elements in memory
// STREAMING-FRIENDLY: works on data that doesn't fit in memory (one pass)
// PRACTICAL: best choice for small k on large/streaming data

function kSmallestByMaxHeap(arr, k) {
  if (k < 0 || k > arr.length) throw new RangeError("k out of range") ;
  if (k === 0) return [] ;
  // Max-heap: parent >= children. Root is the largest of the k smallest.
  const heap = [] ;
  const push = (val) => {
    heap.push(val) ;
    let i = heap.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (heap[p] >= heap[i]) break ;
      [heap[p], heap[i]] = [heap[i], heap[p]] ;
      i = p ;
    }
  } ;
  const replaceRoot = (val) => {
    heap[0] = val ;
    let i = 0 ;
    const n = heap.length ;
    while (true) {
      let largest = i ;
      const l = 2 * i + 1, r = 2 * i + 2 ;
      if (l < n && heap[l] > heap[largest]) largest = l ;
      if (r < n && heap[r] > heap[largest]) largest = r ;
      if (largest === i) break ;
      [heap[i], heap[largest]] = [heap[largest], heap[i]] ;
      i = largest ;
    }
  } ;
  for (let i = 0; i < arr.length; i++) {
    if (i < k) push(arr[i]) ;
    else if (arr[i] < heap[0]) replaceRoot(arr[i]) ;
  }
  return heap.sort((a, b) => a - b) ;   // sort the k elements ascending
}
console.log(kSmallestByMaxHeap([5, 1, 4, 2, 8, 3], 3)) ;  // [1, 2, 3]

// k largest elements via min-heap of size k (symmetric)
function kLargestByMinHeap(arr, k) {
  if (k < 0 || k > arr.length) throw new RangeError("k out of range") ;
  if (k === 0) return [] ;
  const heap = [] ;
  const push = (val) => {
    heap.push(val) ;
    let i = heap.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (heap[p] <= heap[i]) break ;
      [heap[p], heap[i]] = [heap[i], heap[p]] ;
      i = p ;
    }
  } ;
  const replaceRoot = (val) => {
    heap[0] = val ;
    let i = 0 ;
    const n = heap.length ;
    while (true) {
      let smallest = i ;
      const l = 2 * i + 1, r = 2 * i + 2 ;
      if (l < n && heap[l] < heap[smallest]) smallest = l ;
      if (r < n && heap[r] < heap[smallest]) smallest = r ;
      if (smallest === i) break ;
      [heap[i], heap[smallest]] = [heap[smallest], heap[i]] ;
      i = smallest ;
    }
  } ;
  for (let i = 0; i < arr.length; i++) {
    if (i < k) push(arr[i]) ;
    else if (arr[i] > heap[0]) replaceRoot(arr[i]) ;
  }
  return heap.sort((a, b) => b - a) ;   // descending order
}
console.log(kLargestByMinHeap([5, 1, 4, 2, 8, 3], 3)) ;  // [8, 5, 4]

//---------------- 7.4 Approach 4: Quickselect + Sort the k Prefix -----------------
// 1. Quickselect to place the k-th smallest at index k-1 (partition)
// 2. Sort the first k elements (they are the k smallest, unordered)
// Time: O(n) quickselect + O(k log k) sort = O(n + k log k)
// Space: O(1) extra (in-place)
// PRACTICAL: best when k is moderate (k > ~100 but < n/2); beats heap for larger k
//            because quickselect is O(n) regardless of k.

function kSmallestQuickselectSort(arr, k) {
  if (k < 0 || k > arr.length) throw new RangeError("k out of range") ;
  if (k === 0) return [] ;
  const copy = [...arr] ;
  quickselectThreeWay(copy, k - 1) ;        // after this, copy[0..k-1] are k smallest
  const result = copy.slice(0, k) ;
  result.sort((a, b) => a - b) ;
  return result ;
}
console.log(kSmallestQuickselectSort([5, 1, 4, 2, 8, 3], 3)) ;  // [1, 2, 3]

//---------------- 7.5 Approach 5: Partial Insertion Sort (for small k) -----------------
// Maintain a sorted array of size k; for each new element, binary search insertion
// point and insert if it belongs in the top k.
// Time: O(n log k + n k) worst for array insertion — but with k small, O(n k) is fine
// Better: use a max-heap (Approach 3) for O(n log k).
// This variant is shown for clarity; the heap is better for large n.

function kSmallestPartialInsertion(arr, k) {
  if (k < 0 || k > arr.length) throw new RangeError("k out of range") ;
  const result = [] ;
  for (const x of arr) {
    if (result.length < k) {
      result.push(x) ;
      result.sort((a, b) => a - b) ;
    } else if (x < result[k - 1]) {
      result.pop() ;
      // binary search insertion point
      let lo = 0, hi = result.length ;
      while (lo < hi) {
        const mid = (lo + hi) >> 1 ;
        if (result[mid] < x) lo = mid + 1 ;
        else hi = mid ;
      }
      result.splice(lo, 0, x) ;
    }
  }
  return result ;
}
console.log(kSmallestPartialInsertion([5, 1, 4, 2, 8, 3], 3)) ;  // [1, 2, 3]

//---------------- 7.6 Comparison of Top-k Approaches -----------------
// APPROACH              | TIME                | SPACE  | BEST FOR
// ----------------------|---------------------|--------|--------------------------------
// Sort + slice          | O(n log n)          | O(n)   | small n; need full sort anyway
// Min-heap + extract k  | O(n + k log n)      | O(n)   | k small; simple
// Max-heap of size k    | O(n log k)          | O(k)   | SMALL k; STREAMING; best all-round
// Quickselect + sort k  | O(n + k log k)      | O(1)*  | MODERATE k; in-place
// Partial insertion     | O(n log k + n k)    | O(k)   | tiny k (< 32); simple
//
// (* quickselect is in-place; the k-element slice is O(k) space)
//
// DECISION GUIDE:
//   k < 32:                 partial insertion or max-heap of size k
//   32 < k < n/2:           max-heap of size k (O(n log k)) or quickselect+sort
//   k ≈ n/2:                quickselect + sort (O(n + k log k))
//   k ≈ n:                  just sort the whole array
//   Streaming data:         max-heap of size k (only structure that works online)
//   Memory-constrained:     quickselect + sort (in-place)
//   Stable output required: sort-based (heaps are not stable)
//   Duplicates:             all approaches work; heap handles them naturally
//   Need k-th smallest only: quickselect (don't sort the k part)

//---------------- 7.7 Top-k Pitfalls -----------------
// 1. Max-heap vs min-heap confusion: use MAX-heap for k SMALLEST (root = largest of the k)
//    and MIN-heap for k LARGEST (root = smallest of the k)
// 2. Forgetting to sort the heap output — the heap is NOT sorted, just contains the k elements
// 3. k > n — throw RangeError or clamp (depends on API contract)
// 4. k = 0 — return empty array (don't crash)
// 5. Duplicates: heap handles them fine (equal values are kept)
// 6. Mutating the caller's array — copy first if using quickselect
// 7. Stability: heap-based top-k is NOT stable — equal elements may be reordered
// 8. Streaming: heap-based is the ONLY approach that works on one-pass data
// 9. Quickselect-based: must use three-way partition for duplicates (O(n) not O(n²))
// 10. Very large k with heap: O(n log k) approaches O(n log n) as k -> n;
//     switch to sort or quickselect+sort when k > n/4
// 11. JS arrays: heap operations on plain arrays are fine; no need for a class
//     (but a class can encapsulate the comparator for objects)
// 12. Top-k by a KEY (objects): comparator must extract the key — wrap in a closure
// 13. Negative k or non-integer k — validate input
// 14. NaN in array: heap comparisons with NaN are always false — undefined behavior
//     (filter or handle NaN explicitly)
// 15. k-th LARGEST: use k_largest = k, but with a MIN-heap of size k (or convert
//     to k_smallest = n - k and use a max-heap)


//============= 8. RELATED SELECTION PROBLEMS =========================================

//---------------- 8.1 Median of Two Sorted Arrays (O(log n)) -----------------
// Given two sorted arrays A (size m) and B (size n), find the median of the combined
// array in O(log(min(m, n))) time — NOT O(m + n) by merging.
// Uses binary search on the partition point.
// LeetCode 4: "Median of Two Sorted Arrays" — classic hard problem.
//
// KEY IDEA: We want to split the combined array into left half and right half of
// equal size (or left has one more for odd total). Binary search the partition
// in the smaller array; the partition in the larger array is determined.
// Condition: max(leftA, leftB) <= min(rightA, rightB).

function findMedianSortedArrays(A, B) {
  // Ensure A is the smaller array (for O(log(min)))
  if (A.length > B.length) [A, B] = [B, A] ;
  const m = A.length, n = B.length ;
  const totalLeft = (m + n + 1) >> 1 ;   // ceil((m+n)/2)
  let lo = 0, hi = m ;
  const NEG_INF = -Infinity, POS_INF = Infinity ;
  while (lo <= hi) {
    const i = (lo + hi) >> 1 ;           // elements taken from A on the left
    const j = totalLeft - i ;            // elements taken from B on the left
    const leftA = i > 0 ? A[i - 1] : NEG_INF ;
    const rightA = i < m ? A[i] : POS_INF ;
    const leftB = j > 0 ? B[j - 1] : NEG_INF ;
    const rightB = j < n ? B[j] : POS_INF ;
    if (leftA <= rightB && leftB <= rightA) {
      // Found the partition
      if ((m + n) % 2 === 1) return Math.max(leftA, leftB) ;
      return (Math.max(leftA, leftB) + Math.min(rightA, rightB)) / 2 ;
    }
    if (leftA > rightB) hi = i - 1 ;
    else lo = i + 1 ;
  }
  throw new Error("unreachable") ;
}
console.log(findMedianSortedArrays([1, 3], [2])) ;         // 2
console.log(findMedianSortedArrays([1, 2], [3, 4])) ;      // 2.5

//---------------- 8.2 K-th Smallest in a Stream (Two-Heap Median) -----------------
// Maintain two heaps:
//   - maxHeap: lower half (root = largest of lower half)
//   - minHeap: upper half (root = smallest of upper half)
// Invariant: maxHeap.size >= minHeap.size >= maxHeap.size - 1
// Insertion: O(log n). Median: O(1) peek.
// PRACTICAL: the standard streaming median structure (LeetCode 295).

class MedianFinder {
  constructor() {
    this.low = [] ;    // max-heap (negate values for JS)
    this.high = [] ;   // min-heap
  }
  addNum(num) {
    // Push to low (max-heap via negation)
    this._pushMax(this.low, num) ;
    // Move the largest of low to high
    this._pushMin(this.high, -this._popMax(this.low)) ;
    // Balance: low.size >= high.size
    if (this.low.length < this.high.length) {
      this._pushMax(this.low, -this._popMin(this.high)) ;
    }
  }
  findMedian() {
    if (this.low.length > this.high.length) return this.low[0] ;
    return (this.low[0] + (-this.high[0])) / 2 ;
  }
  _pushMax(heap, val) {
    heap.push(val) ;
    let i = heap.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (heap[p] >= heap[i]) break ;
      [heap[p], heap[i]] = [heap[i], heap[p]] ;
      i = p ;
    }
  }
  _popMax(heap) {
    const top = heap[0] ;
    const last = heap.pop() ;
    if (heap.length > 0) {
      heap[0] = last ;
      let i = 0 ;
      const n = heap.length ;
      while (true) {
        let largest = i ;
        const l = 2 * i + 1, r = 2 * i + 2 ;
        if (l < n && heap[l] > heap[largest]) largest = l ;
        if (r < n && heap[r] > heap[largest]) largest = r ;
        if (largest === i) break ;
        [heap[i], heap[largest]] = [heap[largest], heap[i]] ;
        i = largest ;
      }
    }
    return top ;
  }
  _pushMin(heap, val) {
    heap.push(val) ;
    let i = heap.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (heap[p] <= heap[i]) break ;
      [heap[p], heap[i]] = [heap[i], heap[p]] ;
      i = p ;
    }
  }
  _popMin(heap) {
    const top = heap[0] ;
    const last = heap.pop() ;
    if (heap.length > 0) {
      heap[0] = last ;
      let i = 0 ;
      const n = heap.length ;
      while (true) {
        let smallest = i ;
        const l = 2 * i + 1, r = 2 * i + 2 ;
        if (l < n && heap[l] < heap[smallest]) smallest = l ;
        if (r < n && heap[r] < heap[smallest]) smallest = r ;
        if (smallest === i) break ;
        [heap[i], heap[smallest]] = [heap[smallest], heap[i]] ;
        i = smallest ;
      }
    }
    return top ;
  }
}
const mf = new MedianFinder() ;
mf.addNum(1) ; mf.addNum(2) ;
console.log(mf.findMedian()) ;  // 1.5
mf.addNum(3) ;
console.log(mf.findMedian()) ;  // 2

//---------------- 8.3 Order-Statistics Tree (Dynamic Selection) -----------------
// A balanced BST where each node stores the SIZE of its subtree.
// Supports:
//   - insert(x)         O(log n)
//   - delete(x)         O(log n)
//   - k-th smallest     O(log n)
//   - rank(x)           O(log n) — number of elements < x
//   - median            O(log n)
// PRACTICAL: for dynamic data with frequent order-statistic queries.
// JS has no built-in; use a library (e.g., "sorted-btree") or implement an AVL/Fenwick.
//
// A simpler alternative for integer keys in a known range: FENWICK TREE (BIT)
// with binary lifting for k-th element — O(log n) per operation.

// Fenwick tree with k-th element via binary lifting (for integer keys 0..maxVal)
class FenwickOrderStats {
  constructor(maxVal) {
    this.n = maxVal ;
    this.tree = new Array(maxVal + 1).fill(0) ;
  }
  add(idx, delta) {
    for (let i = idx + 1; i <= this.n; i += i & -i) this.tree[i] += delta ;
  }
  prefixSum(idx) {
    let sum = 0 ;
    for (let i = idx + 1; i > 0; i -= i & -i) sum += this.tree[i] ;
    return sum ;
  }
  // k-th smallest (0-indexed) — binary lifting
  kth(k) {
    let pos = 0 ;
    let remaining = k + 1 ;   // 1-indexed count
    let step = 1 ;
    while (step * 2 <= this.n) step *= 2 ;
    for (; step > 0; step >>= 1) {
      const next = pos + step ;
      if (next <= this.n && this.tree[next] < remaining) {
        pos = next ;
        remaining -= this.tree[next] ;
      }
    }
    return pos ;   // 0-indexed value
  }
}
const bit = new FenwickOrderStats(100) ;
[5, 1, 4, 2, 8, 3].forEach(v => bit.add(v, 1)) ;
console.log(bit.kth(2)) ;  // 3 (3rd smallest)

//---------------- 8.4 Quickselect for K-th Largest -----------------
// k-th largest (0-indexed) = k-th smallest at index (n - 1 - k)
function kthLargest(arr, k) {
  const n = arr.length ;
  if (k < 0 || k >= n) throw new RangeError("k out of range") ;
  const copy = [...arr] ;
  return quickselectThreeWay(copy, n - 1 - k) ;
}
console.log(kthLargest([5, 1, 4, 2, 8, 3], 0)) ;  // 8 (largest)
console.log(kthLargest([5, 1, 4, 2, 8, 3], 1)) ;  // 5 (2nd largest)

//---------------- 8.5 Approximate Selection (Sketches) -----------------
// For huge/streaming data where exact selection is infeasible:
//   - t-digest: approximate quantiles with O(1) memory, error bounds
//   - KLL sketch: approximate quantiles with O(1/ε log n) memory
//   - Greenwald-Khanna: deterministic approximate quantiles
//   - P² algorithm: approximate median for streaming
// These trade EXACTNESS for O(1) memory — useful for monitoring, dashboards.
// (Implementation is complex; use a library or a database's percentile_cont.)


//============= 9. COMMON PITFALLS (ALL SELECTION ALGORITHMS) =========================================

// 1.  Confusing "k-th smallest" (selection) with "k smallest" (top-k) — different problems
// 2.  0-indexed vs 1-indexed k — document clearly; JS convention is 0-indexed
// 3.  k out of range — throw RangeError or clamp; never silently return undefined
// 4.  Mutating the caller's array — copy first (or document the mutation)
// 5.  Quickselect without random pivot — O(n²) on sorted input
// 6.  Quickselect with duplicates and Lomuto — O(n²); use three-way partition
// 7.  Median of medians: must use three-way partition (pivot is a VALUE, not index)
// 8.  Median of medians: pivot is APPROXIMATE — don't expect the exact median
// 9.  Median of medians: high constants — slower than quickselect despite O(n)
// 10. Introselect: depth threshold too low -> switch too early (slow); too high -> O(n²)
// 11. Even-length median: average of two middle values (not just one)
// 12. Odd-length median: single middle element at index n>>1
// 13. Lower vs upper median — clarify which convention for even lengths
// 14. Max-heap for k smallest, min-heap for k largest — easy to flip; root is the
//     "worst" of the k best, so you compare new elements against root
// 15. Top-k heap: forget to SORT the heap output — heap is not sorted
// 16. Top-k: k = 0 should return [] (not crash on heap[0])
// 17. Top-k: k > n — throw or clamp; don't return a heap with garbage
// 18. Quickselect + sort k: k = 0 — quickselect(copy, -1) is invalid; handle k=0 first
// 19. NaN in array: comparisons are all false — quickselect/heap break silently
// 20. -0 vs +0: in JS, -0 === 0 but sort/heap may treat them differently in edge cases
// 21. Objects: selection by a KEY needs a comparator — wrap array elements or pass a key fn
// 22. Stability: quickselect and heap are NOT stable — equal elements may reorder
// 23. Float precision: median of two ints may be fractional — return Number, not Int
// 24. Very large k: heap O(n log k) approaches sort O(n log n) — switch strategies
// 25. Streaming: can't use quickselect (needs random access); use two-heap or tree
// 26. Two sorted arrays: binary search on the SMALLER array (O(log min(m, n)))
// 27. Two sorted arrays: handle empty arrays and odd/even total correctly
// 28. Fenwick order-stats: values must be non-negative integers in a known range
// 29. Order-statistics tree: must maintain subtree SIZES on every insert/delete/rotate
// 30. Approximate sketches (t-digest): error bounds are probabilistic — don't assume exact
// 31. Recursion depth in median of medians: O(log n) — safe, but iterative for huge n
// 32. Quickselect iterative vs recursive: iterative uses O(1) space; recursive O(log n)
// 33. k-th smallest in 0-indexed vs 1-indexed APIs (LeetCode uses 1-indexed often)
// 34. Lower median vs upper median for even arrays — be explicit in your API
// 35. Sorting in JS is lexicographic by default — ALWAYS pass (a, b) => a - b
// 36. Array.prototype.sort is stable in ES2019+, but selection algorithms don't rely on it
// 37. For k = 1, simple linear scan for min is O(n) with tiny constants — beats quickselect
// 38. For k = n-1, linear scan for max — same
// 39. For k-th smallest where k is very small (k < 10), heap-based top-k may beat quickselect
// 40. Avoid re-copying arrays in loops — copy once, pass to selection

//============= 10. QUICK REFERENCE: WHEN TO USE WHAT =========================================

// PROBLEM                                | BEST ALGORITHM               | TIME
// ---------------------------------------|------------------------------|------------------
// k-th smallest (single query)           | quickselect (random pivot)   | O(n) expected
// k-th smallest (worst-case guarantee)   | median of medians / introselect | O(n) worst
// k-th smallest (small n, simple)        | sort + index                 | O(n log n)
// Median (single query)                  | quickselect at n/2           | O(n) expected
// Median (streaming)                     | two heaps                    | O(log n) per insert
// Median (dynamic, many queries)         | order-statistics tree        | O(log n) per op
// k smallest, UNSORTED output            | max-heap of size k           | O(n log k)
// k smallest, SORTED output              | max-heap + sort, or sort+slice | O(n log k + k log k) / O(n log n)
// k largest, SORTED output               | min-heap + sort, or sort+slice | O(n log k) / O(n log n)
// Top-k (k small, streaming)             | max-heap of size k           | O(n log k), O(k) space
// Top-k (k ≈ n/2)                        | quickselect + sort k         | O(n + k log k)
// Top-k (k ≈ n)                          | sort the whole array         | O(n log n)
// k-th of two sorted arrays              | binary search on partition   | O(log(min(m,n)))
// Dynamic order stats (insert/delete/kth) | order-statistics tree / BIT  | O(log n)
// Approximate percentile (huge/stream)   | t-digest / KLL sketch        | O(1) memory
// Minimum / maximum                      | single linear scan           | O(n)
// Second smallest / second largest       | tournament method (n + log n - 2 comparisons) | O(n)
// k-th smallest with duplicates (many)   | three-way quickselect        | O(n) expected
// Percentile p (0 < p < 1)               | quickselect at index floor(p*(n-1)) | O(n) expected
// Quartiles Q1, Q2, Q3                   | 3 quickselects, or sort      | O(n) / O(n log n)
// All order statistics                   | sort                         | O(n log n) — optimal