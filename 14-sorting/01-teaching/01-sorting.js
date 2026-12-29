//----------------------------------------------------------------------------------------------
//-------------------------- Sorting in JavaScript ---------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. WHAT IS SORTING =========================================

// Sorting is the process of arranging a collection of elements in a DEFINED ORDER
// (ascending, descending, alphabetical, by custom key, etc.)
//
// A sorting algorithm takes an input sequence and produces a permutation where:
//   a[0] <= a[1] <= a[2] <= ... <= a[n-1]   (ascending)
// or according to any consistent comparator.
//
// Sorting is one of the most studied problems in computer science — dozens of algorithms
// exist, each with different trade-offs in time, space, stability, and adaptivity.
//
// JavaScript's built-in Array.prototype.sort() is the practical default, but understanding
// the algorithms is essential for interviews, custom comparators, and choosing the right
// approach for constrained environments.

//============= 2. WHY IS SORTING NECESSARY =========================================

// Sorting is a FOUNDATIONAL operation that enables or accelerates many other algorithms:
//
// 1.  BINARY SEARCH          — requires sorted input; O(log n) vs O(n) linear scan
// 2.  DEDUPLICATION          — adjacent duplicates are easy to remove after sorting
// 3.  MERGING                — merging sorted lists is O(n), unsorted is O(n log n)
// 4.  MEDIAN / ORDER STATS   — sorting gives kth smallest, median, percentiles directly
// 5.  GREEDY ALGORITHMS      — many require processing by weight/priority (Kruskal, Huffman)
// 6.  INTERVAL PROBLEMS      — merge intervals, meeting rooms, scheduling by start/end time
// 7.  GROUPING               — identical keys become contiguous after sorting
// 8.  TWO-POINTER TECHNIQUES — two-sum, three-sum, palindrome checks on sorted arrays
// 9.  RANGE QUERIES          — min/max, count in range, closest pair — all benefit
// 10. DATABASE INDEXES       — B-trees keep data sorted for O(log n) lookups
// 11. UI / DISPLAY           — tables, leaderboards, search results, file listings
// 12. DATA COMPRESSION       — Huffman coding sorts by frequency
// 13. COMPUTATIONAL GEOMETRY — convex hull, sweep line algorithms sort points
// 14. SCHEDULING             — CPU scheduling, task prioritization
// 15. ANOMALY DETECTION      — sorted data reveals clusters and outliers
//
// Real-world examples:
//   - E-commerce: sort products by price, rating, relevance
//   - Search engines: rank results by relevance score
//   - Social media: sort feed by timestamp, engagement
//   - Finance: sort transactions by date, amount
//   - Maps: sort waypoints by distance


//============= 3. CLASSIFICATION OF SORTING =========================================

//---------------- 3.1 By Comparison vs Non-Comparison -----------------
// COMPARISON SORTS: compare elements pairwise using <, >, comparator
//   - Lower bound: O(n log n) — proven (decision tree argument)
//   - Examples: bubble, selection, insertion, shell, merge, heap, quick, tree
//   - Cannot beat O(n log n) in the general case
//
// NON-COMPARISON (LINEAR) SORTS: use key structure, not pairwise comparison
//   - Can achieve O(n) under specific conditions (bounded integer keys)
//   - Examples: counting, bucket, radix
//   - Not general-purpose — rely on assumptions about input distribution

//---------------- 3.2 By Memory Usage -----------------
// IN-PLACE: uses O(1) or O(log n) extra space
//   - Examples: bubble, selection, insertion, shell, heap, quick (O(log n) stack)
//
// OUT-OF-PLACE: requires O(n) or more auxiliary space
//   - Examples: merge (O(n)), counting (O(n+k)), radix (O(n+k)), bucket (O(n+k))

//---------------- 3.3 By Stability -----------------
// STABLE: equal elements preserve their original relative order
//   - Examples: bubble, insertion, merge, counting, radix, bucket, TimSort
//   - Important when sorting by multiple keys sequentially
//
// UNSTABLE: equal elements may be reordered
//   - Examples: selection, quick, heap, shell

//---------------- 3.4 By Adaptivity -----------------
// ADAPTIVE: faster on partially sorted / nearly sorted input
//   - Examples: bubble (with early exit), insertion, shell, TimSort
//
// NON-ADAPTIVE: same time regardless of input order
//   - Examples: selection, heap, standard merge, quick (standard)

//---------------- 3.5 By Method -----------------
// EXCHANGE SORTS:  bubble, quick (partition-based)
// SELECTION SORTS: selection, heap
// INSERTION SORTS: insertion, shell
// MERGE SORTS:     merge, TimSort
// DISTRIBUTION:    counting, bucket, radix


//============= 4. OTHER CLASSIFICATIONS =========================================

//---------------- 4.1 By Recursion vs Iteration -----------------
// RECURSIVE:  merge, quick, tree sort, TimSort (merge phase)
// ITERATIVE:  bubble, selection, insertion, shell, heap, counting, radix, bucket
// HYBRID:     TimSort, IntroSort (mix of recursive and iterative phases)

//---------------- 4.2 By Internal vs External -----------------
// INTERNAL SORT: all data fits in memory (RAM) — most algorithms above
// EXTERNAL SORT: data is too large for memory — must use disk/streams
//   - Examples: external merge sort, polyphase merge sort
//   - See Section 17 for details

//---------------- 4.3 By Data Structure Used -----------------
// ARRAY-BASED:  bubble, selection, insertion, shell, heap, quick
// LINKED-LIST:  merge sort (natural fit — no random access needed)
// TREE-BASED:   tree sort (BST), heap sort (binary heap)
// HASH-BASED:   counting, bucket (buckets are often hash-like or range-based)

//---------------- 4.4 By Order of Processing -----------------
// LEFT-TO-RIGHT (single pass): bubble, selection, insertion
// DIVIDE-AND-CONQUER: merge, quick, TimSort
// DIGIT-BY-DIGIT: radix
// DISTRIBUTION: counting, bucket

//---------------- 4.5 By Comparison Count -----------------
// MINIMUM-COMPARISON (information-theoretic optimal): merge, heap (O(n log n) worst)
// NON-OPTIMAL: bubble, selection, insertion (O(n²))
// LINEAR (no comparisons): counting, radix, bucket

//---------------- 4.6 Summary Table of Classifications -----------------
// ALGORITHM    | COMPARISON | IN-PLACE | STABLE | ADAPTIVE | METHOD
// -------------|------------|----------|--------|----------|------------------
// Bubble       | YES        | YES      | YES    | YES      | Exchange
// Selection    | YES        | YES      | NO     | NO       | Selection
// Insertion    | YES        | YES      | YES    | YES      | Insertion
// Shell        | YES        | YES      | NO     | YES      | Insertion
// Merge        | YES        | NO       | YES    | NO*      | Divide & conquer
// Heap         | YES        | YES      | NO     | NO       | Selection
// Quick        | YES        | YES**    | NO     | NO       | Divide & conquer
// Tree         | YES        | NO       | YES*** | NO       | Tree
// Counting     | NO         | NO       | YES    | NO       | Distribution
// Bucket       | NO         | NO       | YES    | NO       | Distribution
// Radix        | NO         | NO       | YES    | NO       | Distribution
// Topological  | NO (DAG)   | NO       | N/A    | NO       | Graph order
// TimSort      | YES        | NO       | YES    | YES      | Hybrid
// (* TimSort is adaptive merge; plain merge is not)
// (** quick uses O(log n) stack)
// (*** tree sort with duplicate handling; BST inorder is stable if duplicates go right)

//============= 5. BUBBLE SORT =========================================

// Repeatedly swap adjacent out-of-order elements; largest "bubbles" to the end.
// Time: O(n²) average/worst, O(n) best (already sorted, with early exit)
// Space: O(1) — in-place
// Stable: YES
// Adaptive: YES (with swapped flag)
// PRACTICAL: never use in production — educational only

function bubbleSort(arr) {
  const n = arr.length ;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false ;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]] ;
        swapped = true ;
      }
    }
    if (!swapped) break ;              // early exit: already sorted
  }
  return arr ;
}
console.log(bubbleSort([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]


//============= 6. SELECTION SORT =========================================

// Repeatedly find the minimum of the unsorted part and swap it to the front.
// Time: O(n²) always (no early exit) — even on sorted input
// Space: O(1) — in-place
// Stable: NO (swaps can reorder equal elements)
// Adaptive: NO
// PRACTICAL: never use — fewer swaps than bubble, but always O(n²)

function selectionSort(arr) {
  const n = arr.length ;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i ;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j ;
    }
    if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]] ;
  }
  return arr ;
}
console.log(selectionSort([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]


//============= 7. INSERTION SORT =========================================

// Build a sorted prefix; insert each new element into its correct position.
// Time: O(n²) average/worst, O(n) best (nearly sorted)
// Space: O(1) — in-place
// Stable: YES
// Adaptive: YES — excellent for small or nearly-sorted arrays
// PRACTICAL: used by TimSort/IntroSort for small subarrays (< 16–32 elements)

function insertionSort(arr) {
  const n = arr.length ;
  for (let i = 1; i < n; i++) {
    const key = arr[i] ;
    let j = i - 1 ;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j] ;            // shift right
      j-- ;
    }
    arr[j + 1] = key ;                 // insert
  }
  return arr ;
}
console.log(insertionSort([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]

// Binary insertion sort — O(n log n) comparisons, O(n²) moves
function binaryInsertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i] ;
    let lo = 0, hi = i ;
    while (lo < hi) {                  // binary search for insertion point
      const mid = (lo + hi) >> 1 ;
      if (arr[mid] <= key) lo = mid + 1 ;
      else hi = mid ;
    }
    for (let j = i; j > lo; j--) arr[j] = arr[j - 1] ;
    arr[lo] = key ;
  }
  return arr ;
}


//============= 8. SHELL SORT =========================================

// Insertion sort with a GAP SEQUENCE — moves far elements quickly.
// Time: O(n log² n) typical (depends on gap sequence), O(n²) worst
// Space: O(1) — in-place
// Stable: NO (gap swaps reorder equal elements)
// Adaptive: YES
// PRACTICAL: simple, good for medium arrays; rarely used in modern JS
// Gap sequence matters: halving is simple; Knuth's is better; Ciura's is best

function shellSort(arr) {
  const n = arr.length ;
  // Halving gap sequence: n/2, n/4, ..., 1
  for (let gap = n >> 1; gap > 0; gap >>= 1) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i] ;
      let j = i ;
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap] ;
        j -= gap ;
      }
      arr[j] = temp ;
    }
  }
  return arr ;
}
console.log(shellSort([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]

// Knuth's gap sequence: 1, 4, 13, 40, 121, ... (3h + 1)
function shellSortKnuth(arr) {
  const n = arr.length ;
  let gap = 1 ;
  while (gap < n / 3) gap = 3 * gap + 1 ;   // generate largest gap < n/3
  for (; gap >= 1; gap = Math.floor(gap / 3)) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i] ;
      let j = i ;
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap] ;
        j -= gap ;
      }
      arr[j] = temp ;
    }
  }
  return arr ;
}

// Ciura's gap sequence (empirically best for n up to ~4000): 1, 4, 10, 27, 109, ...
const CIURA_GAPS = [1, 4, 10, 27, 109, 301, 703, 1501, 3204] ;
function shellSortCiura(arr) {
  const n = arr.length ;
  for (let k = CIURA_GAPS.length - 1; k >= 0; k--) {
    const gap = CIURA_GAPS[k] ;
    for (let i = gap; i < n; i++) {
      const temp = arr[i] ;
      let j = i ;
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap] ;
        j -= gap ;
      }
      arr[j] = temp ;
    }
  }
  return arr ;
}


//============= 9. MERGE SORT =========================================

// Divide array in half, sort each half recursively, merge sorted halves.
// Time: O(n log n) ALWAYS (best, average, worst)
// Space: O(n) — needs auxiliary array
// Stable: YES (if merge takes left on ties)
// Adaptive: NO (standard version; TimSort is adaptive merge)
// PRACTICAL: excellent — guaranteed O(n log n), stable, good for linked lists & external sort

function mergeSort(arr) {
  if (arr.length <= 1) return arr ;
  const mid = Math.floor(arr.length / 2) ;
  const left = mergeSort(arr.slice(0, mid)) ;
  const right = mergeSort(arr.slice(mid)) ;
  return merge(left, right) ;
}

function merge(left, right) {
  const result = [] ;
  let i = 0, j = 0 ;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]) ;  // <= ensures STABILITY
    else result.push(right[j++]) ;
  }
  while (i < left.length) result.push(left[i++]) ;
  while (j < right.length) result.push(right[j++]) ;
  return result ;
}
console.log(mergeSort([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]

// Bottom-up (iterative) merge sort — no recursion, O(n log n)
function mergeSortBottomUp(arr) {
  const n = arr.length ;
  const aux = new Array(n) ;
  for (let width = 1; width < n; width *= 2) {
    for (let lo = 0; lo < n - width; lo += 2 * width) {
      const mid = lo + width - 1 ;
      const hi = Math.min(lo + 2 * width - 1, n - 1) ;
      mergeInPlace(arr, aux, lo, mid, hi) ;
    }
  }
  return arr ;
}
function mergeInPlace(arr, aux, lo, mid, hi) {
  for (let k = lo; k <= hi; k++) aux[k] = arr[k] ;
  let i = lo, j = mid + 1 ;
  for (let k = lo; k <= hi; k++) {
    if (i > mid) arr[k] = aux[j++] ;
    else if (j > hi) arr[k] = aux[i++] ;
    else if (aux[i] <= aux[j]) arr[k] = aux[i++] ;
    else arr[k] = aux[j++] ;
  }
}


//============= 10. HEAP SORT =========================================

// Build a max-heap, repeatedly swap root with last and sift down.
// Time: O(n log n) ALWAYS (guaranteed — no worst-case O(n²))
// Space: O(1) — in-place
// Stable: NO
// Adaptive: NO
// PRACTICAL: guaranteed O(n log n) worst case, low memory. Cache-unfriendly vs quick sort.

function heapSort(arr) {
  const n = arr.length ;
  // Build max-heap — O(n)
  for (let i = (n >> 1) - 1; i >= 0; i--) siftDownMax(arr, i, n) ;
  // Extract max repeatedly — O(n log n)
  for (let end = n - 1; end > 0; end--) {
    [arr[0], arr[end]] = [arr[end], arr[0]] ;
    siftDownMax(arr, 0, end) ;
  }
  return arr ;
}
function siftDownMax(arr, i, size) {
  while (true) {
    let largest = i ;
    const l = 2 * i + 1, r = 2 * i + 2 ;
    if (l < size && arr[l] > arr[largest]) largest = l ;
    if (r < size && arr[r] > arr[largest]) largest = r ;
    if (largest === i) break ;
    [arr[i], arr[largest]] = [arr[largest], arr[i]] ;
    i = largest ;
  }
}
console.log(heapSort([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]


//============= 11. QUICK SORT =========================================

// Pick a pivot, partition elements (< pivot, > pivot), recurse on both sides.
// Time: O(n log n) average, O(n²) worst (already-sorted with bad pivot)
// Space: O(log n) average stack, O(n) worst
// Stable: NO (partition swaps reorder equal elements)
// Adaptive: NO (standard; random/hybrid variants mitigate worst case)
// PRACTICAL: fast in practice — cache-friendly, low constants. Use randomized pivot.

// Lomuto partition — simple, but degrades on sorted input with first/last pivot
function quickSort(arr, lo = 0, hi = arr.length - 1) {
  if (lo >= hi) return arr ;
  const pivotIdx = partition(arr, lo, hi) ;
  quickSort(arr, lo, pivotIdx - 1) ;
  quickSort(arr, pivotIdx + 1, hi) ;
  return arr ;
}

function partition(arr, lo, hi) {
  // RANDOMIZED pivot — avoids O(n²) on sorted input
  const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
  [arr[randIdx], arr[hi]] = [arr[hi], arr[randIdx]] ;  // move pivot to end
  const pivot = arr[hi] ;
  let i = lo - 1 ;
  for (let j = lo; j < hi; j++) {
    if (arr[j] <= pivot) {             // <= for Lomuto
      i++ ;
      [arr[i], arr[j]] = [arr[j], arr[i]] ;
    }
  }
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]] ;      // place pivot
  return i + 1 ;
}

// Hoare partition — faster, fewer swaps, but trickier to get right
function hoarePartition(arr, lo, hi) {
  const pivot = arr[(lo + hi) >> 1] ;
  let i = lo - 1, j = hi + 1 ;
  while (true) {
    do { i++ ; } while (arr[i] < pivot) ;
    do { j-- ; } while (arr[j] > pivot) ;
    if (i >= j) return j ;
    [arr[i], arr[j]] = [arr[j], arr[i]] ;
  }
}

// Three-way partition (Dutch National Flag) — handles many duplicates in O(n)
// Better than Lomuto when input has many equal keys
function quickSortThreeWay(arr, lo = 0, hi = arr.length - 1) {
  if (lo >= hi) return arr ;
  const [lt, gt] = threeWayPartition(arr, lo, hi) ;
  quickSortThreeWay(arr, lo, lt - 1) ;
  quickSortThreeWay(arr, gt + 1, hi) ;
  return arr ;
}
function threeWayPartition(arr, lo, hi) {
  const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
  [arr[randIdx], arr[lo]] = [arr[lo], arr[randIdx]] ;
  const pivot = arr[lo] ;
  let lt = lo, i = lo, gt = hi ;
  while (i <= gt) {
    if (arr[i] < pivot) { [arr[lt], arr[i]] = [arr[i], arr[lt]] ; lt++ ; i++ ; }
    else if (arr[i] > pivot) { [arr[i], arr[gt]] = [arr[gt], arr[i]] ; gt-- ; }
    else i++ ;
  }
  return [lt, gt] ;
}


//============= 12. TREE SORT =========================================

// Insert all elements into a BINARY SEARCH TREE, then perform INORDER traversal.
// Inorder traversal of a BST yields elements in SORTED order.
// Time: O(n log n) average (balanced BST), O(n²) worst (degenerate / sorted input)
// Space: O(n) — tree nodes
// Stable: YES if duplicates are consistently placed (e.g., always go right);
//         with a balanced BST (AVL/Red-Black) it's O(n log n) guaranteed.
// Adaptive: NO
// PRACTICAL: rarely used directly (heap/merge/quick are faster),
//            but conceptually important — it's the basis of tree-based indexes (B-trees).

// Simple BST node
class TreeNode {
  constructor(val) {
    this.val = val ;
    this.left = null ;
    this.right = null ;
  }
}

// Insert into BST (duplicates go right)
function bstInsert(root, val) {
  if (!root) return new TreeNode(val) ;
  if (val < root.val) root.left = bstInsert(root.left, val) ;
  else root.right = bstInsert(root.right, val) ;  // duplicates go right (stable)
  return root ;
}

// Inorder traversal yields sorted order
function inorder(node, result = []) {
  if (!node) return result ;
  inorder(node.left, result) ;
  result.push(node.val) ;
  inorder(node.right, result) ;
  return result ;
}

// Tree sort using plain BST — O(n log n) average, O(n²) worst
function treeSort(arr) {
  let root = null ;
  for (const v of arr) root = bstInsert(root, v) ;
  return inorder(root, []) ;
}
console.log(treeSort([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]

// PROBLEM: Sorted input creates a degenerate tree (linked list) -> O(n²)
// SOLUTION: Use a SELF-BALANCING BST (AVL / Red-Black / Treap) for guaranteed O(n log n)
//           or randomize insertion order.

// Tree sort with a balanced BST (AVL-like height rebalancing sketch):
// In practice, use a library or implement AVL/Red-Black rotations.
// Below is a simplified AVL insert to demonstrate guaranteed O(n log n):

function height(node) { return node ? node.height : 0 ; }
function updateHeight(node) {
  node.height = 1 + Math.max(height(node.left), height(node.right)) ;
}
function balanceFactor(node) {
  return node ? height(node.left) - height(node.right) : 0 ;
}
function rotateRight(y) {
  const x = y.left ;
  y.left = x.right ;
  x.right = y ;
  updateHeight(y) ;
  updateHeight(x) ;
  return x ;
}
function rotateLeft(x) {
  const y = x.right ;
  x.right = y.left ;
  y.left = x ;
  updateHeight(x) ;
  updateHeight(y) ;
  return y ;
}
function avlInsert(node, val) {
  if (!node) { const n = new TreeNode(val) ; n.height = 1 ; return n ; }
  if (val < node.val) node.left = avlInsert(node.left, val) ;
  else node.right = avlInsert(node.right, val) ;
  updateHeight(node) ;
  const bf = balanceFactor(node) ;
  if (bf > 1 && val < node.left.val) return rotateRight(node) ;      // LL
  if (bf < -1 && val > node.right.val) return rotateLeft(node) ;    // RR
  if (bf > 1 && val > node.left.val) { node.left = rotateLeft(node.left) ; return rotateRight(node) ; } // LR
  if (bf < -1 && val < node.right.val) { node.right = rotateRight(node.right) ; return rotateLeft(node) ; } // RL
  return node ;
}
function treeSortBalanced(arr) {
  let root = null ;
  for (const v of arr) root = avlInsert(root, v) ;
  return inorder(root, []) ;
}
console.log(treeSortBalanced([5, 1, 4, 2, 8])) ; // [1, 2, 4, 5, 8]

// Note: Tree sort can also be done with a HEAP (heap sort — see above) or a TRIE
// (for strings). "Tree sort" typically means BST inorder traversal.


//============= 13. COMPARISON OF SORTING ALGORITHMS =========================================

// ALGORITHM      | BEST      | AVERAGE   | WORST     | SPACE   | STABLE | ADAPTIVE | METHOD
// ---------------|-----------|-----------|-----------|---------|--------|----------|-------------------
// Bubble         | O(n)      | O(n²)     | O(n²)     | O(1)    | YES    | YES      | Exchange
// Selection      | O(n²)     | O(n²)     | O(n²)     | O(1)    | NO     | NO       | Selection
// Insertion      | O(n)      | O(n²)     | O(n²)     | O(1)    | YES    | YES      | Insertion
// Shell          | O(n log n)| O(n^1.5)  | O(n²)     | O(1)    | NO     | YES      | Insertion
// Merge          | O(n log n)| O(n log n)| O(n log n)| O(n)    | YES    | NO*      | Divide & conquer
// Heap           | O(n log n)| O(n log n)| O(n log n)| O(1)    | NO     | NO       | Selection (heap)
// Quick          | O(n log n)| O(n log n)| O(n²)     | O(log n)| NO     | NO       | Divide & conquer
// Tree (BST)     | O(n log n)| O(n log n)| O(n²)     | O(n)    | YES**  | NO       | Tree
// Tree (AVL)     | O(n log n)| O(n log n)| O(n log n)| O(n)    | YES**  | NO       | Tree (balanced)
// Counting       | O(n + k)  | O(n + k)  | O(n + k)  | O(n + k)| YES    | NO       | Distribution
// Bucket         | O(n + k)  | O(n + k)  | O(n²)     | O(n + k)| YES    | NO       | Distribution
// Radix (LSD)    | O(d(n+k)) | O(d(n+k)) | O(d(n+k)) | O(n + k)| YES    | NO       | Distribution
// Topological    | O(V + E)  | O(V + E)  | O(V + E)  | O(V)    | N/A    | NO       | Graph
// TimSort        | O(n)      | O(n log n)| O(n log n)| O(n)    | YES    | YES      | Hybrid
// IntroSort      | O(n log n)| O(n log n)| O(n log n)| O(log n)| NO     | NO       | Hybrid
//
// (* plain merge is not adaptive; TimSort is)
// (** BST inorder is stable if duplicates always go right)
//
// KEY OBSERVATIONS:
// - O(n log n) is the information-theoretic lower bound for COMPARISON sorts
// - Only counting, bucket, radix beat it — and only with assumptions on keys
// - Quick sort is fastest IN PRACTICE despite O(n²) worst case (randomized pivot fixes it)
// - Merge sort is the only stable, guaranteed O(n log n) comparison sort
// - Heap sort is the only in-place, guaranteed O(n log n) comparison sort
// - Insertion sort wins on small (n < ~32) or nearly-sorted arrays
// - TimSort combines merge + insertion + adaptation — V8's default for objects
// - Tree sort is O(n log n) only with a balanced tree; plain BST degrades to O(n²)

//---------------- 13.1 Which Algorithm to Use? -----------------
// - Default in JS:            arr.sort((a, b) => a - b)  — uses V8's TimSort
// - Need STABILITY?           TimSort (built-in), merge sort, tree sort
// - Need GUARANTEED O(n log n)? merge sort, heap sort, AVL tree sort
// - Need IN-PLACE + O(n log n)? heap sort
// - Need FASTEST IN PRACTICE? quick sort (randomized), TimSort
// - Small integers (bounded)? counting sort
// - Large integers?           radix sort
// - Uniform floats?           bucket sort
// - Nearly sorted?            insertion sort, TimSort
// - Small arrays (< 32)?      insertion sort
// - Linked list?              merge sort (no random access needed)
// - External (huge data)?     merge sort (sequential access)
// - Memory tight?             heap sort, quick sort
// - Educational?              bubble, selection, insertion — in that order


//============= 14. LINEAR SORTING ALGORITHMS =========================================

// LINEAR sorts run in O(n) (or O(n + k)) — they BEAT the O(n log n) comparison lower bound.
// How? They DON'T compare elements pairwise — they use the STRUCTURE of keys
// (integer values, digit positions, bucket ranges).
//
// Requirements / trade-offs:
//   - COUNTING: keys must be integers in a small range [0, k]
//   - BUCKET:   keys should be uniformly distributed (floats)
//   - RADIX:    keys must be integers (or fixed-length strings/digits)
//   - All three need O(n + k) extra space
//   - All three are STABLE (radix requires stability in its subroutine)
//
// When to use:
//   - You know the key range is small (ages 0–120, grades 0–100, ASCII codes)
//   - You need O(n) performance on large datasets
//   - You can afford O(n + k) extra memory
//
// When NOT to use:
//   - Key range is huge (e.g., 1 to 10^9) -> O(k) memory blows up
//   - Keys are arbitrary objects/strings without a natural numeric encoding
//   - Memory is constrained


//============= 15. COUNTING SORT =========================================

// Count occurrences of each value, then reconstruct sorted order.
// Time: O(n + k) where k = range of values
// Space: O(n + k)
// Stable: YES (if done right)
// PRACTICAL: excellent for small integer ranges (ages, scores, grades)
// NOT comparison-based — beats O(n log n) lower bound

function countingSort(arr) {
  if (arr.length === 0) return arr ;
  const min = Math.min(...arr) ;
  const max = Math.max(...arr) ;
  const range = max - min + 1 ;
  const count = new Array(range).fill(0) ;
  for (const v of arr) count[v - min]++ ;      // count occurrences
  const result = [] ;
  for (let i = 0; i < range; i++) {
    while (count[i] > 0) { result.push(i + min) ; count[i]-- ; }
  }
  return result ;
}
console.log(countingSort([4, 2, 2, 8, 3, 3, 1])) ; // [1, 2, 2, 3, 3, 4, 8]

// Stable counting sort (for use as a subroutine in radix sort)
function countingSortStable(arr) {
  if (arr.length === 0) return arr ;
  const min = Math.min(...arr), max = Math.max(...arr) ;
  const range = max - min + 1 ;
  const count = new Array(range).fill(0) ;
  for (const v of arr) count[v - min]++ ;
  for (let i = 1; i < range; i++) count[i] += count[i - 1] ;   // prefix sums
  const result = new Array(arr.length) ;
  for (let i = arr.length - 1; i >= 0; i--) {   // iterate backwards for stability
    const idx = arr[i] - min ;
    result[--count[idx]] = arr[i] ;
  }
  return result ;
}


//============= 16. BUCKET SORT (BIN SORT) =========================================

// Distribute elements into BUCKETS by value range, sort each bucket, concatenate.
// Also called BIN SORT.
// Time: O(n + k) average, O(n²) worst (all elements in one bucket)
// Space: O(n + k)
// Stable: YES (if buckets preserve order and are sorted stably)
// PRACTICAL: excellent for UNIFORMLY distributed floats in [0, 1)
//            Requires knowing the value range and distribution.

function bucketSort(arr, bucketCount = Math.ceil(Math.sqrt(arr.length))) {
  if (arr.length <= 1) return arr ;
  const min = Math.min(...arr), max = Math.max(...arr) ;
  const range = (max - min) / bucketCount || 1 ;
  const buckets = Array.from({ length: bucketCount }, () => []) ;
  for (const v of arr) {
    const idx = Math.min(bucketCount - 1, Math.floor((v - min) / range)) ;
    buckets[idx].push(v) ;
  }
  const result = [] ;
  for (const bucket of buckets) {
    insertionSort(bucket) ;            // small buckets: insertion sort is fast
    result.push(...bucket) ;
  }
  return result ;
}
console.log(bucketSort([0.42, 0.32, 0.93, 0.15, 0.71, 0.56])) ;
// [0.15, 0.32, 0.42, 0.56, 0.71, 0.93]

// Integer bucket sort — when values are integers with bounded range
function bucketSortIntegers(arr, bucketCount = 10) {
  if (arr.length <= 1) return arr ;
  const min = Math.min(...arr), max = Math.max(...arr) ;
  const range = (max - min + 1) / bucketCount || 1 ;
  const buckets = Array.from({ length: bucketCount }, () => []) ;
  for (const v of arr) {
    const idx = Math.min(bucketCount - 1, Math.floor((v - min) / range)) ;
    buckets[idx].push(v) ;
  }
  const result = [] ;
  for (const bucket of buckets) {
    bucket.sort((a, b) => a - b) ;
    result.push(...bucket) ;
  }
  return result ;
}
console.log(bucketSortIntegers([29, 25, 3, 49, 9, 37, 21, 43])) ;
// [3, 9, 21, 25, 29, 37, 43, 49]


//============= 17. RADIX SORT =========================================

// Sort digit by digit (LSD: least significant first) using stable counting sort.
// Time: O(d × (n + k)) where d = digits, k = base (10 for decimal)
// Space: O(n + k)
// Stable: YES (required)
// PRACTICAL: excellent for large integer arrays with bounded digit count
// NOT comparison-based
// Variants: LSD (least significant digit first — needs stability),
//           MSD (most significant digit first — recursive, can be cache-friendly)

function radixSort(arr) {
  if (arr.length === 0) return arr ;
  const max = Math.max(...arr) ;
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    arr = countingSortByDigit(arr, exp) ;
  }
  return arr ;
}
function countingSortByDigit(arr, exp) {
  const n = arr.length ;
  const output = new Array(n) ;
  const count = new Array(10).fill(0) ;
  for (const v of arr) count[Math.floor(v / exp) % 10]++ ;
  for (let i = 1; i < 10; i++) count[i] += count[i - 1] ;
  for (let i = n - 1; i >= 0; i--) {
    const digit = Math.floor(arr[i] / exp) % 10 ;
    output[--count[digit]] = arr[i] ;
  }
  return output ;
}
console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66])) ;
// [2, 24, 45, 66, 75, 90, 170, 802]

// Handles negative numbers by separating positives/negatives
function radixSortWithNegatives(arr) {
  const neg = arr.filter(x => x < 0).map(x => -x) ;
  const pos = arr.filter(x => x >= 0) ;
  const sortedNeg = radixSort(neg).map(x => -x).reverse() ;
  return [...sortedNeg, ...radixSort(pos)] ;
}
console.log(radixSortWithNegatives([-5, 3, -1, 0, 2, -10])) ;
// [-10, -5, -1, 0, 2, 3]

// Radix sort for strings (fixed-length) — treat each character as a digit
function radixSortStrings(arr) {
  if (arr.length === 0) return arr ;
  const maxLen = Math.max(...arr.map(s => s.length)) ;
  const padded = arr.map(s => s.padEnd(maxLen, " ")) ;
  for (let pos = maxLen - 1; pos >= 0; pos--) {
    const buckets = Array.from({ length: 256 }, () => []) ;
    for (const s of padded) buckets[s.charCodeAt(pos)].push(s) ;
    padded.splice(0, padded.length, ...buckets.flat()) ;
  }
  return padded.map(s => s.trimEnd()) ;
}
console.log(radixSortStrings(["banana", "apple", "cherry", "date"])) ;
// ["apple", "banana", "cherry", "date"]


//============= 18. TOPOLOGICAL SORT =========================================

// NOTE: Topological sort is NOT a sorting algorithm in the classical sense.
// It orders VERTICES of a DIRECTED ACYCLIC GRAPH (DAG) so every edge u -> v
// has u BEFORE v. It is a GRAPH algorithm, not a comparison sort.
// It appears in sorting discussions because it "orders" elements by dependency.
//
// Defined ONLY for DAGs. If the graph has a cycle, no topological order exists.
// Time: O(V + E) — linear in graph size
// Space: O(V)
// Applications: build systems (make, npm), package managers, course scheduling,
//   spreadsheet evaluation, task pipelines, dependency resolution, version control.
//
// Two standard algorithms: Kahn's (BFS with in-degrees) and DFS post-order (reverse).

//---------------- 18.1 Kahn's Algorithm (BFS-based) -----------------
// Uses IN-DEGREE + queue. O(V + E). Also detects cycles (order.length < V).
function topologicalSortKahn(graph) {
  const inDegree = new Map() ;
  for (const node of graph.keys()) inDegree.set(node, 0) ;
  for (const neighbors of graph.values()) {
    for (const neighbor of neighbors) {
      inDegree.set(neighbor, (inDegree.get(neighbor) || 0) + 1) ;
    }
  }

  const queue = [] ;
  for (const [node, deg] of inDegree) {
    if (deg === 0) queue.push(node) ;
  }

  const order = [] ;
  let head = 0 ;
  while (head < queue.length) {
    const node = queue[head++] ;
    order.push(node) ;
    for (const neighbor of graph.get(node) || []) {
      inDegree.set(neighbor, inDegree.get(neighbor) - 1) ;
      if (inDegree.get(neighbor) === 0) queue.push(neighbor) ;
    }
  }
  return order.length === graph.size ? order : [] ;   // [] => cycle
}

//---------------- 18.2 DFS Post-Order (reverse) -----------------
// Run DFS, push nodes AFTER exploring children, then reverse. O(V + E).
function topologicalSortDFS(graph) {
  const visited = new Set() ;
  const stack = [] ;
  function dfs(node) {
    visited.add(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) dfs(neighbor) ;
    }
    stack.push(node) ;                     // post-order
  }
  for (const node of graph.keys()) {
    if (!visited.has(node)) dfs(node) ;
  }
  return stack.reverse() ;
}

// Example: course schedule (prereq -> course)
const courses = new Map([
  ["algorithms", ["data structures"]],
  ["data structures", ["programming"]],
  ["programming", []],
]) ;
console.log(topologicalSortKahn(courses)) ; // ["programming", "data structures", "algorithms"]

//---------------- 18.3 Cycle Detection via Kahn -----------------
function hasCycleKahn(graph) {
  return topologicalSortKahn(graph).length !== graph.size ;
}

//---------------- 18.4 Topological Sort vs Classical Sorting -----------------
// Classical sorting: orders ELEMENTS by a TOTAL ORDER (comparator)
// Topological sort: orders NODES by DEPENDENCY in a DAG (partial order)
//   - Not all pairs are comparable — only along edges
//   - Output is one valid linear extension of the partial order
//   - Multiple valid answers can exist (ties are arbitrary)
//   - A cycle means no valid order exists — classical sorting has no such constraint


//============= 19. EXTERNAL SORTING =========================================

// External sorting is used when the data is TOO LARGE TO FIT IN MAIN MEMORY (RAM).
// Data lives on disk (or a stream), and we must sort it with sequential access
// while minimizing random I/O.
//
// KEY IDEA: EXTERNAL MERGE SORT
//   1. READ chunks of data that fit in memory (e.g., 100 MB at a time)
//   2. SORT each chunk in memory (using any internal sort — quick/merge/heap)
//   3. WRITE each sorted chunk back to disk as a "run"
//   4. MERGE the sorted runs using a K-WAY MERGE (min-heap over run heads)
//   5. Repeat merging until one sorted file remains (multi-pass if needed)
//
// COMPLEXITY:
//   - Time: O(n log n) — same as internal sort, but with I/O cost
//   - I/O:  O(n log n / B) — B = block size
//   - Passes: ceil(log_k(R)) where R = number of runs, k = merge fan-in
//   - Space: O(M) — M = available memory (chunk size)
//
// WHY IT MATTERS IN JS:
//   - Node.js can read/write streams; external sort is used for large files
//   - Databases, log processing, and big-data pipelines rely on it
//   - JavaScript engines don't provide a built-in external sort — implement with
//     streams and a k-way merge heap
//
// VARIANTS:
//   - Polyphase merge sort — uses fewer tape drives, more passes
//   - Replacement selection — produces longer initial runs, fewer passes
//   - K-way merge with a min-heap — standard modern approach
//   - External distribution sort — external bucket/radix sort for bounded keys

//---------------- 19.1 Simplified External Merge Sort (in-memory simulation) -----------------
// This simulates the external sort logic without actual disk I/O.
// For real Node.js use, replace read/write with fs.createReadStream / createWriteStream.
//
// Assume: `data` is a huge array (simulating a file), `chunkSize` is memory limit.
// Step 1: sort chunks in memory
// Step 2: k-way merge the sorted chunks using a min-heap

class MinHeap {
  constructor(compare = (a, b) => a.val - b.val) {
    this.heap = [] ;
    this.compare = compare ;
  }
  push(val) { this.heap.push(val) ; this._up(this.heap.length - 1) ; }
  pop() {
    if (!this.heap.length) return undefined ;
    const top = this.heap[0], last = this.heap.pop() ;
    if (this.heap.length) { this.heap[0] = last ; this._down(0) ; }
    return top ;
  }
  peek() { return this.heap[0] ; }
  size() { return this.heap.length ; }
  isEmpty() { return this.heap.length === 0 ; }
  _up(i) {
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (this.compare(this.heap[p], this.heap[i]) <= 0) break ;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]] ;
      i = p ;
    }
  }
  _down(i) {
    const n = this.heap.length ;
    while (true) {
      let best = i, l = 2*i+1, r = 2*i+2 ;
      if (l < n && this.compare(this.heap[l], this.heap[best]) < 0) best = l ;
      if (r < n && this.compare(this.heap[r], this.heap[best]) < 0) best = r ;
      if (best === i) break ;
      [this.heap[i], this.heap[best]] = [this.heap[best], this.heap[i]] ;
      i = best ;
    }
  }
}

// K-way merge of sorted runs (arrays) — O(N log k)
function kWayMerge(runs) {
  const heap = new MinHeap((a, b) => a.val - b.val) ;
  // push the first element of each run
  for (let i = 0; i < runs.length; i++) {
    if (runs[i].length > 0) {
      heap.push({ val: runs[i][0], run: i, idx: 0 }) ;
    }
  }
  const result = [] ;
  while (!heap.isEmpty()) {
    const { val, run, idx } = heap.pop() ;
    result.push(val) ;
    const nextIdx = idx + 1 ;
    if (nextIdx < runs[run].length) {
      heap.push({ val: runs[run][nextIdx], run, idx: nextIdx }) ;
    }
  }
  return result ;
}

// Simplified external merge sort — simulate disk with arrays
function externalMergeSort(data, chunkSize) {
  // Step 1: sort each chunk in memory (internal sort) and store as "runs"
  const runs = [] ;
  for (let i = 0; i < data.length; i += chunkSize) {
    const chunk = data.slice(i, i + chunkSize) ;
    chunk.sort((a, b) => a - b) ;             // internal sort (e.g., TimSort)
    runs.push(chunk) ;
  }
  // Step 2: k-way merge all runs
  return kWayMerge(runs) ;
}

const hugeData = [9, 3, 7, 1, 8, 2, 6, 4, 5, 0, 15, 12, 11, 14, 13, 10] ;
console.log(externalMergeSort(hugeData, 4)) ;
// [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

//---------------- 19.2 Multi-Pass External Merge Sort -----------------
// If there are too many runs to merge at once (k-way merge memory limit),
// merge in GROUPS of k runs, write intermediate merged runs, repeat.
// Number of passes: ceil(log_k(R)) where R = initial runs, k = merge fan-in.

function multiPassExternalMergeSort(data, chunkSize, fanIn = 2) {
  // Step 1: initial runs
  let runs = [] ;
  for (let i = 0; i < data.length; i += chunkSize) {
    const chunk = data.slice(i, i + chunkSize) ;
    chunk.sort((a, b) => a - b) ;
    runs.push(chunk) ;
  }
  // Step 2: multi-pass k-way merge
  while (runs.length > 1) {
    const nextRuns = [] ;
    for (let i = 0; i < runs.length; i += fanIn) {
      const group = runs.slice(i, i + fanIn) ;
      nextRuns.push(kWayMerge(group)) ;
    }
    runs = nextRuns ;
  }
  return runs[0] || [] ;
}

console.log(multiPassExternalMergeSort(hugeData, 4, 2)) ;
// [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

//---------------- 19.3 External Sort in Node.js (conceptual) -----------------
// Real implementation uses streams:
//   const readStream = fs.createReadStream("input.txt") ;
//   const writeStream = fs.createWriteStream("output.txt") ;
// Steps:
//   1. Read chunks of `chunkSize` lines/bytes into memory
//   2. Sort the chunk in memory
//   3. Write sorted chunk to a temp file (run)
//   4. After all runs written, open k-way merge across temp files
//   5. Write merged output to final file
//   6. Delete temp files
// Node's built-in `readline` + `fs` streams make this feasible.
// Libraries: `external-sort`, `stream-sort` (npm)

//---------------- 19.4 External Sort Complexity -----------------
// Metric                  | Value
// ------------------------|----------------------------------------
// Time (comparisons)      | O(n log n)
// Time (I/O)              | O(n log n / B)  (B = block size)
// Number of passes        | O(log_k(R))     (R = runs, k = fan-in)
// Memory (RAM)            | O(M)            (M = chunk size)
// Disk space              | O(n) + temp runs
//
// KEY POINT: External sorting is dominated by I/O, not CPU.
// Minimizing passes and using large sequential reads/writes is critical.
// K-way merge with a min-heap is the modern standard.


//============= 20. COMMON PITFALLS (ALL SORTS) =========================================

// 1. Forgetting the comparator in JS: [10, 9].sort() => [10, 9] (lexicographic!)
// 2. Using a - b for strings: "a" - "b" => NaN; use a.localeCompare(b)
// 3. Sort mutates the original array — use toSorted() or [...arr].sort()
// 4. Quick sort with first/last pivot on sorted input -> O(n²) worst case
//    -> RANDOMIZE the pivot
// 5. Quick sort stack overflow on very large arrays -> use iterative or hybrid
// 6. Merge sort O(n) extra space — careful in memory-constrained environments
// 7. Counting sort on huge value ranges (e.g., 1 to 10^9) -> O(k) memory blowup
// 8. Radix sort with negative numbers -> must handle separately (see above)
// 9. Bucket sort with non-uniform distribution -> all elements in one bucket -> O(n²)
// 10. Bubble/selection sort in production -> O(n²) on large arrays
// 11. Comparator not transitive: (a, b) => Math.random() - 0.5 -> garbage
// 12. Comparator returns boolean instead of number -> wrong order
// 13. Mutating the array inside the comparator -> undefined behavior
// 14. Sorting objects by a missing/undefined property -> inconsistent comparisons
// 15. Tree sort on sorted input with plain BST -> degenerate O(n²); use AVL/Red-Black
// 16. Topological sort on a cyclic graph -> returns [] or partial order
// 17. Topological sort requires a DAG — not a total-order sort
// 18. External sort: too many runs -> multiple merge passes; choose fan-in wisely
// 19. External sort: sorting a run in memory with O(n log n) but I/O dominates
// 20. External sort: forgetting to delete temp files -> disk exhaustion
// 21. Shell sort: gap sequence choice matters — halving is O(n²) worst, Knuth/Ciura better
// 22. Counting sort stable version: iterate BACKWARDS when placing elements
// 23. Radix sort: needs a STABLE subroutine (counting sort) — unstable breaks correctness
// 24. Bucket sort: bucket count too small -> large buckets -> slower than O(n)
// 25. Bucket sort: bucket count too large -> memory waste
// 26. Assuming sort() is stable — it is in ES2019+, but older engines vary
// 27. V8's sort on typed arrays (Float64Array) uses a different algorithm — not stable
// 28. Sorting Linked Lists — merge sort is O(n log n) with O(1) extra space for lists
// 29. Partial sorting: need only top-k? Don't sort the whole array — use heap/quickselect
// 30. Recursion depth in merge/quick sort on huge arrays -> stack overflow