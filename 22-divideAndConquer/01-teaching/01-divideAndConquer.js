//----------------------------------------------------------------------------------------------
//-------------------------- Divide and Conquer Algorithms in JavaScript -----------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// DIVIDE AND CONQUER (D&C) is a fundamental algorithm design paradigm that solves
// a problem by:
//   1. DIVIDE:   breaking the problem into SEVERAL INDEPENDENT subproblems of the
//                SAME TYPE (typically smaller instances)
//   2. CONQUER:  solving each subproblem recursively (or iteratively when small)
//   3. COMBINE:  merging the subproblem solutions into a solution for the original
//
// FORMAL DEFINITION (three-step process):
//   D&C(P):
//     if P is small enough: solve P directly (BASE CASE)
//     else:
//       split P into independent subproblems P1, P2, ..., Pk
//       for each Pi: Si = D&C(Pi)         (CONQUER)
//       return COMBINE(S1, S2, ..., Sk)   (COMBINE)
//
// KEY PROPERTIES:
//   - SUBPROBLEMS ARE INDEPENDENT — no overlap (unlike dynamic programming)
//   - SUBPROBLEMS ARE SMALLER INSTANCES OF THE SAME PROBLEM (recursive structure)
//   - The recursion tree has depth O(log n) (for balanced splits)
//   - The total work is determined by the recurrence T(n) = a·T(n/b) + f(n)
//
// THE RECURSION TREE:
//   Each node represents a subproblem; the root is the original problem.
//   - Depth: number of levels until base cases
//   - Branching factor: a (number of subproblems per split)
//   - Size reduction: n -> n/b at each level
//   - Leaves: base-case subproblems
//   - Total work = sum of work at each node
//
// HISTORICAL NOTE:
//   - Divide and conquer has roots in ancient mathematics (Euclid's GCD)
//   - Von Neumann (1945) proposed merge sort
//   - Karatsuba (1960) showed D&C beats O(n²) for multiplication
//   - Strassen (1969) showed D&C beats O(n³) for matrix multiplication
//   - The Master Theorem (Bentley-Haken-Saxe, 1980) formalized recurrence analysis
//   - FFT (Cooley-Tukey, 1965) — one of the most important D&C algorithms
//
// WHY IT'S IMPORTANT:
//   - D&C turns O(n²) into O(n log n) (sorting, closest pair)
//   - D&C turns exponential into polynomial (some problems)
//   - D&C enables O(n log n) FFT, O(n^2.807) matrix multiply, O(n^1.585) Karatsuba
//   - D&C is the basis of many algorithms (merge sort, quick sort, binary search,
//     FFT, Strassen, Karatsuba, closest pair, median of medians)
//
// D&C vs DECREASE AND CONQUER:
//   - D&C:         multiple subproblems (usually 2+), each solved, combined
//   - Decrease:    ONE subproblem (rest handled by constant work)
//   - Examples:    D&C = merge sort; decrease = binary search, insertion sort
//   - D&C = divide into MANY; decrease = reduce to ONE smaller

//============= 2. WHAT IS THE DIVIDE AND CONQUER STRATEGY =========================================

// THE STRATEGY (detailed):
//
//   1. DIVIDE:  Break the input of size n into a subproblems, each of size n/b.
//               This step often takes O(n) — e.g., computing midpoints, splitting arrays.
//
//   2. CONQUER: Recursively solve each subproblem. The base case (small n) is solved
//               directly with a constant or simple algorithm.
//
//   3. COMBINE: Merge the subproblem solutions into one solution for size n.
//               This step often takes O(n) — e.g., merging sorted arrays, combining
//               partial results, computing cross-boundary contributions.
//
// RECURRENCE RELATION:
//   T(n) = a·T(n/b) + f(n)     for n > base_case
//   T(n) = Θ(1)                 for n <= base_case
//
// where:
//   - a = number of subproblems
//   - n/b = size of each subproblem (b is the splitting factor)
//   - f(n) = time for divide + combine (excluding recursive calls)
//
// THREE REGIMES (Master Theorem — see Section 8):
//   1. f(n) is dominated by the leaves:  T(n) = Θ(n^log_b(a))
//   2. f(n) is balanced with the leaves: T(n) = Θ(n^log_b(a) · log n)
//   3. f(n) dominates the leaves:        T(n) = Θ(f(n))
//
// EXAMPLES OF D&C STRATEGIES:
//
// MERGE SORT:
//   - Divide: split at midpoint — O(1)
//   - Conquer: sort each half — 2·T(n/2)
//   - Combine: merge two sorted halves — O(n)
//   - T(n) = 2T(n/2) + O(n) = O(n log n)
//
// QUICK SORT:
//   - Divide: partition around pivot — O(n)
//   - Conquer: sort each part — T(k) + T(n-1-k) where k is the pivot's position
//   - Combine: trivial (array is sorted in place)
//   - Average: T(n) = 2T(n/2) + O(n) = O(n log n)
//
// BINARY SEARCH:
//   - Divide: compare with middle — O(1)
//   - Conquer: recurse on one half — T(n/2)
//   - Combine: trivial (just return)
//   - T(n) = T(n/2) + O(1) = O(log n)
//
// KARATSUBA MULTIPLICATION:
//   - Divide: split numbers into high/low halves — O(1)
//   - Conquer: 3 multiplications of half-size — 3·T(n/2)
//   - Combine: add/subtract — O(n)
//   - T(n) = 3T(n/2) + O(n) = O(n^log₂3) ≈ O(n^1.585)
//
// STRASSEN MATRIX MULTIPLICATION:
//   - Divide: split matrices into 4 quarters — O(1)
//   - Conquer: 7 multiplications of half-size — 7·T(n/2)
//   - Combine: matrix additions — O(n²)
//   - T(n) = 7T(n/2) + O(n²) = O(n^log₂7) ≈ O(n^2.807)
//
// FFT (Fast Fourier Transform):
//   - Divide: split into even/odd coefficients — O(n)
//   - Conquer: 2 FFTs of half-size — 2·T(n/2)
//   - Combine: butterfly operations — O(n)
//   - T(n) = 2T(n/2) + O(n) = O(n log n)
//
// CLOSEST PAIR OF POINTS:
//   - Divide: split by x-coordinate — O(n log n) (need to sort) or O(n) with presort
//   - Conquer: solve each half — 2·T(n/2)
//   - Combine: check strip around dividing line — O(n) (bounded comparisons)
//   - T(n) = 2T(n/2) + O(n log n) (if re-sorting) or O(n) (with presort) = O(n log n)
//
// THE ESSENTIAL INSIGHT:
//   D&C solves a problem by solving SMALLER VERSIONS of the SAME PROBLEM and
//   COMBINING the results. The recursion IS the algorithm; the combine step is
//   where the "magic" happens.

//============= 3. DOES DIVIDE AND CONQUER ALWAYS WORK? =========================================

// SHORT ANSWER: NO — D&C does not always work, and even when it does, it's not
// always the BEST choice.
//
// D&C REQUIRES:
//   1. OPTIMAL SUBSTRUCTURE:  the optimal solution to the problem can be built
//      from optimal solutions to subproblems
//   2. INDEPENDENT SUBPROBLEMS:  subproblems must NOT overlap in a way that causes
//      redundant work (if they overlap, you need MEMOIZATION -> DP)
//   3. EFFICIENT DIVIDE + COMBINE:  if divide or combine is O(n²), the total may
//      not improve over brute force
//   4. BALANCED SPLITS:  if splits are unbalanced (e.g., n-1 and 1), the recursion
//      depth becomes O(n) and total work can be O(n²) (e.g., quick sort with
//      first-element pivot on sorted input)
//
// WHEN D&C FAILS TO GIVE EFFICIENCY:
//   - SUBPROBLEMS OVERLAP:  e.g., naive Fibonacci — T(n) = T(n-1) + T(n-2) = O(2^n)
//     Each subproblem is recomputed many times -> DP is needed
//   - UNBALANCED SPLITS:  e.g., quick sort with bad pivot -> O(n²)
//   - COMBINE STEP TOO COSTLY:  if combine is O(n²), T(n) = 2T(n/2) + O(n²) = O(n²) —
//     no better than brute force
//   - NO NATURAL DECOMPOSITION:  some problems don't split into independent parts
//
// WHEN D&C IS INAPPROPRIATE:
//   - OVERLAPPING SUBPROBLEMS -> DYNAMIC PROGRAMMING
//   - PROBLEMS WITH GREEDY STRUCTURE -> GREEDY
//   - PROBLEMS WITH SIMPLE LINEAR SOLUTIONS -> ITERATIVE
//   - PROBLEMS WHERE SORTING DOESN'T HELP -> TRANSFORM AND CONQUER
//
// EXAMPLES WHERE D&C FAILS:
//
// NAIVE FIBONACCI (D&C without memoization):
//   fib(n) = fib(n-1) + fib(n-2)  -> T(n) = T(n-1) + T(n-2) + O(1) = O(2^n)
//   Subproblems overlap -> DP (memoization) gives O(n)
//
// 0/1 KNAPSACK WITH D&C:
//   split items into two halves; solve each half; combine?
//   The combine step requires considering all possible weights -> pseudo-polynomial
//   -> DP is the right approach, not D&C
//
// LONGEST COMMON SUBSEQUENCE (naive D&C):
//   if first chars match: 1 + LCS(s1[1:], s2[1:])
//   else: max(LCS(s1[1:], s2), LCS(s1, s2[1:]))
//   Subproblems overlap massively -> O(2^(m+n)) with D&C; DP gives O(mn)
//
// OPTIMAL BINARY SEARCH TREE (naive D&C):
//   try all roots; recursively build left and right subtrees
//   -> T(n) = sum_{i=1}^{n} (T(i-1) + T(n-i)) = O(4^n) / n^1.5
//   -> DP with memoization gives O(n³) or O(n²) (Knuth optimization)
//
// MATRIX CHAIN MULTIPLICATION (naive D&C):
//   try all split points; recursively multiply
//   -> T(n) = sum_{i} (T(i) + T(n-i)) = O(2^n)
//   -> DP gives O(n³)
//
// WHY D&C WORKS FOR SOME PROBLEMS:
//   - MERGE SORT: subproblems are INDEPENDENT (left half and right half don't overlap)
//   - BINARY SEARCH: only ONE subproblem (decrease-and-conquer)
//   - CLOSEST PAIR: subproblems are INDEPENDENT (different halves of the plane)
//   - KARATSUBA: subproblems are INDEPENDENT (different parts of the number)
//   - FFT: subproblems are INDEPENDENT (even and odd indices)
//
// THE CRITICAL DISTINCTION:
//   D&C:  independent subproblems -> no redundancy -> efficient
//   DP:   overlapping subproblems -> memoization avoids redundancy -> efficient
//
// RULE OF THUMB:
//   - If subproblems are INDEPENDENT: D&C
//   - If subproblems OVERLAP: DP (or memoized D&C)
//   - If only ONE subproblem: DECREASE AND CONQUER
//   - If subproblems are NP-hard to solve exactly: approximation / heuristics

//============= 4. DIVIDE AND CONQUER VISUALIZATION =========================================

// VISUALIZING THE RECURSION TREE:
//
// MERGE SORT on [5, 2, 8, 1, 9, 3]:
//
//                    [5,2,8,1,9,3]           level 0: divide (1 array -> 2)
//                   /             \
//              [5,2,8]            [1,9,3]   level 1: divide
//              /     \            /     \
//           [5,2]   [8]        [1,9]    [3] level 2: divide
//           /  \                /  \
//         [5]  [2]            [1]  [9]     level 3: base cases
//           \  /                \  /
//           [2,5]   [8]        [1,9]    [3] level 2: combine (merge)
//              \     /            \     /
//              [2,5,8]            [1,3,9]   level 1: combine
//                   \             /
//                  [1,2,3,5,8,9]            level 0: combine
//
// WORK PER LEVEL:
//   Level 0:  O(n) for merge (combine)
//   Level 1:  O(n) total (two merges of size n/2 each) — actually O(n) for combine
//   Level 2:  O(n) total (four merges of size n/4 each) — O(n) for combine
//   Level k:  O(n) for combine across all 2^k subproblems
//   Total:    O(n) × log n levels = O(n log n)
//
// RECURSION TREE FOR BINARY SEARCH on sorted [1, 3, 5, 7, 9, 11, 13, 15]:
//
//                     [1..15]  target 9
//                    /       \
//              [1..7]         [9..15]        compare 8 < 9 -> go right
//                              /    \
//                          [9..11]  [13..15]  compare 11 > 9 -> go left
//                           /   \
//                        [9]    [11]          compare 9 == 9 -> FOUND
//
// Only ONE branch is explored at each level — depth = log n, work per level = O(1)
// Total: O(log n)
//
// RECURSION TREE FOR QUICK SORT on [3, 1, 4, 1, 5, 9, 2] (pivot = 3):
//
//                    [3,1,4,1,5,9,2]         partition around 3
//                   /       |       \
//           [1,1,2]        [3]       [4,5,9]   pivot placed
//           /  |  \                   |
//         [1] [1] [2]              [4]    [5,9]
//                                       |     |
//                                      [5]   [9]
// Combine step: trivial (array is sorted in place)
// Work per level: O(n) (partition)
// Depth: O(log n) average, O(n) worst
// Total: O(n log n) average, O(n²) worst
//
// RECURSION TREE FOR KARATSUBA MULTIPLICATION (n = 4 digits):
//
//   X = a·10² + b,  Y = c·10² + d  (each of 2 digits)
//   X·Y = ac·10⁴ + ((a+b)(c+d) - ac - bd)·10² + bd
//   Three multiplications of half-size: ac, bd, (a+b)(c+d)
//
//                     X·Y (n=4)
//                    /    |    \
//              ac(2)   bd(2)   (a+b)(c+d) (2)
//              /|\      /|\       /|\
//             ...      ...       ...
//   Branching: 3, depth: log₂n, work per level: O(n) -> T(n) = 3T(n/2) + O(n) = O(n^1.585)
//
// VISUALIZATION INSIGHT:
//   The recurrence tree's SHAPE determines the algorithm's complexity:
//   - Branching a, depth log_b n, combine O(f(n)) -> Master Theorem
//   - Balanced trees (equal subproblem sizes) -> O(n log n) or O(n)
//   - Unbalanced trees (quick sort with bad pivot) -> O(n²)
//   - Overlapping subtrees (naive Fibonacci) -> exponential (DP needed)

//============= 5. UNDERSTANDING DIVIDE AND CONQUER =========================================

// THE RECURSION TREE METHOD (for analyzing D&C):
//   1. Draw the recursion tree
//   2. Compute the total work at each LEVEL
//   3. Sum over all levels
//   4. Verify base cases
//
// LEVEL-BY-LEVEL ANALYSIS:
//   - Level 0 (root): f(n) work
//   - Level 1: a nodes, each f(n/b) work -> a·f(n/b) total
//   - Level 2: a² nodes, each f(n/b²) work -> a²·f(n/b²) total
//   - Level k: a^k nodes, each f(n/b^k) work -> a^k·f(n/b^k) total
//   - Level log_b n: n^log_b(a) leaves, each Θ(1) -> Θ(n^log_b(a)) total
//
// SUMMING OVER LEVELS:
//   T(n) = Σ_{k=0}^{log_b n} a^k · f(n/b^k)
//
// When f(n) = n^d:
//   T(n) = Σ_{k=0}^{log_b n} a^k · (n/b^k)^d
//        = n^d · Σ_{k=0}^{log_b n} (a/b^d)^k
//   This is a GEOMETRIC SERIES with ratio r = a/b^d:
//     - r < 1:  series converges -> T(n) = Θ(n^d)   (root dominates)
//     - r = 1:  each level contributes Θ(n^d) -> T(n) = Θ(n^d · log n)  (balanced)
//     - r > 1:  series diverges exponentially -> T(n) = Θ(n^log_b(a))  (leaves dominate)
//
// EXAMPLE — MERGE SORT: a=2, b=2, d=1, r = 2/2^1 = 1
//   T(n) = Θ(n^1 · log n) = Θ(n log n)
//   Each level contributes Θ(n) — there are log n levels -> Θ(n log n)
//
// EXAMPLE — STRASSEN: a=7, b=2, d=2, r = 7/2^2 = 7/4 > 1
//   T(n) = Θ(n^log₂7) ≈ Θ(n^2.807)
//   Leaves dominate
//
// EXAMPLE — BINARY SEARCH: a=1, b=2, d=0, r = 1/2^0 = 1
//   T(n) = Θ(log n)
//   Each level contributes Θ(1) — log n levels -> Θ(log n)
//
// RECURSION TREE vs MASTER THEOREM:
//   - Recursion tree: concrete, visual, good for understanding
//   - Master Theorem: formula, fast, good for memorized patterns
//   - Both give the same result (Master Theorem is a corollary of the recursion tree
//     method for the standard case)
//
// BOUNDED-COMPARE PRINCIPLE (for D&C combine steps):
//   Often the combine step checks pairs that CROSS the divide boundary.
//   For many geometric problems (closest pair), the number of crossing pairs
//   can be bounded by a constant (e.g., at most 7 comparisons per point) —
//   this is what makes the combine step O(n) instead of O(n²).
//
// BALANCED vs UNBALANCED SPLITS:
//   - BALANCED (n/b with b constant):  depth O(log n), total work O(n log n) or O(n)
//   - UNBALANCED (n-1 and 1):  depth O(n), total work O(n²) (quick sort worst case)
//   - OPTIMAL:  balanced splits, ideally exactly n/2
//   - RANDOMIZED:  choose pivot randomly for expected balanced splits
//
// THREE WAYS TO GET BALANCED SPLITS:
//   1. Split by POSITION (e.g., merge sort: first half / second half)
//   2. Split by VALUE (e.g., quick sort: elements < pivot / > pivot)
//   3. Split by a KEY (e.g., closest pair: sort by x-coordinate, split by median x)
//
// COMBINE STEP STRATEGIES:
//   1. MERGE:  combine two sorted sequences (merge sort)
//   2. SUM/ADD:  add contributions from subproblems (Karatsuba, Strassen)
//   3. CHECK CROSS BOUNDARY:  handle pairs/elements that span both halves
//      (closest pair, maximum subarray, counting inversions)
//   4. TRIVIAL:  no combine needed (binary search, quick sort — sorted in place)
//
// THE RECURRENCE FOR COMMON D&C PATTERNS:
//   T(n) = 2T(n/2) + O(n)     -> O(n log n)    (merge sort, FFT)
//   T(n) = 2T(n/2) + O(1)     -> O(n)          (tree traversal, sum)
//   T(n) = T(n/2) + O(1)      -> O(log n)      (binary search)
//   T(n) = T(n/2) + O(n)      -> O(n)          (quickselect with good pivot, geometric series)
//   T(n) = 3T(n/2) + O(n)     -> O(n^1.585)    (Karatsuba)
//   T(n) = 7T(n/2) + O(n²)    -> O(n^2.807)    (Strassen)
//   T(n) = 2T(n-1) + O(1)     -> O(2^n)        (naive exponential — not efficient)
//   T(n) = 2T(n/2) + O(n²)    -> O(n²)         (combine dominates — no improvement)
//
// THE GOAL OF D&C:
//   Minimize the combine cost and keep splits balanced.
//   If combine is O(n), T(n) = 2T(n/2) + O(n) = O(n log n) — beats O(n²).
//   If combine is O(n²), T(n) = 2T(n/2) + O(n²) = O(n²) — no improvement.
//   If combine is O(1), T(n) = 2T(n/2) + O(1) = O(n) — linear!
//   If combine is O(n^d) with d > log_b(a), combine dominates — no improvement.
//
// THE "DIVIDE AND CONQUER TRADE-OFF":
//   - More subproblems (larger a) -> more leaves -> potentially better asymptotic
//     (e.g., Strassen uses 7 instead of 8 -> O(n^2.807) instead of O(n³))
//   - But more subproblems -> more combine work -> may increase constant factors
//   - The optimal a, b, f(n) depends on the problem

//============= 6. ADVANTAGES OF DIVIDE AND CONQUER =========================================

// 1.  IMPROVED ASYMPTOTIC COMPLEXITY:
//     - Turns O(n²) into O(n log n) (merge sort, closest pair)
//     - Turns O(n³) into O(n^2.807) (Strassen)
//     - Turns O(n²) into O(n^1.585) (Karatsuba)
//     - Enables O(n log n) FFT (crucial for signal processing)
//
// 2.  NATURAL RECURSION:
//     - The algorithm often mirrors the mathematical structure of the problem
//     - Recursive solutions are often SHORT and ELEGANT
//     - Easy to reason about correctness via induction
//
// 3.  PARALLELISM:
//     - Independent subproblems can be solved IN PARALLEL
//     - Merge sort can sort halves concurrently
//     - FFT, Strassen, Karatsuba can be parallelized
//     - Natural fit for multi-core / distributed systems
//
// 4.  CACHE FRIENDLINESS (for some algorithms):
//     - Subproblems are often smaller, fitting in cache
//     - Recursion on small arrays is cache-friendly
//     - However, deep recursion can cause cache misses (trade-off)
//
// 5.  SIMPLER CORRECTNESS PROOFS:
//     - Induction on the recursion tree
//     - Base case + recursive step
//     - Combine step is often the only nontrivial part
//
// 6.  MODULARITY / DECOMPOSITION:
//     - Divide and conquer splits the problem into manageable pieces
//     - Each piece can be solved independently
//     - Easy to test and debug each component
//
// 7.  SELF-SIMILARITY:
//     - The same algorithm applies at every level
//     - No need to design separate algorithms for each size
//     - Elegant and concise code
//
// 8.  OPTIMAL ALGORITHMS:
//     - Many D&C algorithms are optimal (merge sort is optimal for comparison sort)
//     - FFT is optimal for polynomial multiplication (under certain models)
//     - Closest pair is optimal (Ω(n log n) lower bound)
//
// 9.  GENERALITY:
//     - The same paradigm applies to many domains (sorting, geometry, algebra, strings)
//     - Master Theorem gives a universal analysis framework
//
// 10. SUPPORTS DIVIDE-AND-CONQUER OPTIMIZATIONS:
//     - Divide-and-conquer DP optimization (e.g., Knuth optimization, divide-and-conquer DP)
//     - Problems like optimal BST, matrix chain can be optimized from O(n³) to O(n²)
//     - Monotonicity of opt[i][j] enables D&C DP optimization
//
// 11. EXTERNAL SORTING:
//     - Merge sort is the basis for external sorting (data > memory)
//     - Subproblems can be solved on disk, merged sequentially
//     - Natural fit for MapReduce (split, process, combine)
//
// 12. STREAMING / ONLINE VARIANTS:
//     - Some D&C algorithms can be adapted to streaming (e.g., online median via two heaps)
//     - Divide-and-conquer structure allows incremental processing

//============= 7. DISADVANTAGES OF DIVIDE AND CONQUER =========================================

// 1.  RECURSION OVERHEAD:
//     - Function call overhead (stack frames)
//     - Stack overflow risk for deep recursion (n > ~10^4 in JS)
//     - Recursive code can be slower than iterative due to call overhead
//     - Tail recursion is NOT optimized in JS (no TCO in most engines)
//
// 2.  EXTRA MEMORY:
//     - Merge sort needs O(n) auxiliary space
//     - Some D&C algorithms create temporary arrays at each recursion level
//     - Memory can add up (O(n) to O(n log n) depending on allocation pattern)
//     - IN-PLACE variants exist but are more complex
//
// 3.  NOT ALWAYS FASTER:
//     - Combine step can dominate (e.g., O(n²) combine -> no improvement)
//     - Unbalanced splits -> O(n²) (e.g., quick sort with bad pivot)
//     - For small n, brute force / iterative may be faster (constants)
//     - Cache misses from pointer chasing (recursion tree)
//
// 4.  OVERLAPPING SUBPROBLEMS:
//     - D&C does NOT cache subproblem results
//     - If subproblems overlap, work is duplicated (naive Fibonacci = O(2^n))
//     - Must switch to DP (memoization) for overlapping subproblems
//     - Recognizing overlap requires insight
//
// 5.  COMPLEXITY OF IMPLEMENTATION:
//     - Combine step can be tricky (closest pair strip check, Strassen's 7 products)
//     - Off-by-one errors in split points (n/2 vs (n+1)/2)
//     - Base case handling
//     - Debugging recursive code is harder (call stack inspection)
//
// 6.  PROOF DIFFICULTY:
//     - Correctness proofs require induction + careful analysis of combine step
//     - Complexity analysis requires Master Theorem (non-trivial)
//     - Combine step correctness is often the hardest part
//
// 7.  STACK DEPTH:
//     - Recursion depth is O(log n) for balanced splits (safe for n up to 2^53)
//     - Unbalanced splits -> O(n) depth -> stack overflow
//     - JS engines: ~10,000–15,000 stack frames by default -> n must be bounded
//
// 8.  PARALLELISM OVERHEAD:
//     - While D&C is parallelizable, thread synchronization has overhead
//     - For small subproblems, parallelization overhead > speedup
//     - Need threshold for sequential base case
//
// 9.  NOT APPLICABLE TO ALL PROBLEMS:
//     - Problems without optimal substructure (e.g., some constraint satisfaction)
//     - Problems with overlapping subproblems (need DP)
//     - Problems where the combine step is as hard as the original problem
//
// 10. DUPLICATE WORK IN SOME PROBLEMS:
//     - Without memoization, overlapping subproblems cause exponential blowup
//     - Naive D&C on Fibonacci, LCS, matrix chain, optimal BST is exponential
//     - Must recognize overlap and use DP
//
// 11. HIDDEN CONSTANTS:
//     - D&C algorithms often have larger constants than iterative counterparts
//     - Merge sort vs insertion sort for small n (insertion sort is faster)
//     - Cache behavior can be worse (random access patterns)
//     - Hybrid algorithms (TimSort, IntroSort) switch to iterative for small n
//
// 12. RECURSION LIMITS:
//     - Language/runtime limits on recursion depth
//     - JavaScript: no tail-call optimization in most engines (V8, etc.)
//     - Must convert to iterative for very deep recursion (explicit stack)
//     - This adds implementation complexity
//
// 13. DEBUGGING DIFFICULTY:
//     - Recursive call stacks are hard to trace
//     - Need to understand the recursion tree to find bugs
//     - Combine step bugs can be subtle (e.g., off-by-one in merge)
//
// 14. NOT ALWAYS OPTIMAL:
//     - D&C gives a specific complexity class (e.g., O(n log n)), but other
//       techniques may be better for specific problems
//     - Counting sort (O(n)) beats merge sort (O(n log n)) for bounded integers
//     - Hash table (O(1)) beats D&C search for exact match
//     - Greedy may be simpler for problems with greedy structure
//
// 15. GENERAL OVERHEAD:
//     - Function call overhead (especially in JS, where functions are heavy)
//     - Memory allocation (creating subarrays)
//     - Recursion setup/teardown
//     - For small problems, iterative is faster
//
// SUMMARY — WHEN D&C IS NOT IDEAL:
//   - Overlapping subproblems -> DP
//   - Greedy structure -> greedy
//   - Simple linear solution -> iterative
//   - Very deep recursion -> iterative with explicit stack
//   - Very small input -> brute force / insertion sort
//   - Memory-constrained -> in-place variants (heap sort vs merge sort)
//   - Real-time / embedded -> iterative, no recursion (stack constraints)
//   - Combine step expensive -> D&C may not improve asymptotics

//============= 8. MASTER THEOREM =========================================

// THE MASTER THEOREM is a formula for solving DIVIDE-AND-CONQUER RECURRENCES of
// the form:
//
//   T(n) = a·T(n/b) + f(n)     for n > 1
//   T(1) = Θ(1)
//
// where:
//   - a >= 1:  number of subproblems (branching factor)
//   - b > 1:   factor by which subproblem size shrinks (n/b)
//   - f(n):    cost of divide + combine (non-recursive work)
//
// Note: a, b, and f(n) are usually constants or simple functions of n.
//
// THE THREE CASES (using d where f(n) = Θ(n^d)):
//
//   Let d = the exponent of n in f(n) (so f(n) = Θ(n^d)).
//   Compare d with log_b(a) (the "critical exponent"):
//
//   CASE 1 — ROOT DOMINATES (d > log_b(a)):
//     T(n) = Θ(n^d) = Θ(f(n))
//     Intuition: the combine/divide work f(n) grows faster than the recursion;
//     most work is at the root.
//
//   CASE 2 — BALANCED (d = log_b(a)):
//     T(n) = Θ(n^d · log n)
//     Intuition: each level contributes Θ(n^d), and there are log_b n levels;
//     all levels contribute equally.
//
//   CASE 3 — LEAVES DOMINATE (d < log_b(a)):
//     T(n) = Θ(n^log_b(a))
//     Intuition: the recursion generates many leaves; most work is at the leaves.
//
// REGULARITY CONDITION (for Case 1 and Case 3):
//   The Master Theorem has an additional regularity condition for Cases 1 and 3
//   in its generalized form (for non-polynomial f(n)):
//     There exists ε > 0 such that f(n) = O(n^(log_b(a) - ε))   [Case 3]
//     or a·f(n/b) <= c·f(n) for some c < 1 and large n         [Case 1]
//   For polynomial f(n) = n^d, the regularity condition is AUTOMATIC.
//
// EXAMPLES:
//
// MERGE SORT: T(n) = 2T(n/2) + Θ(n)
//   a = 2, b = 2, d = 1, log_b(a) = log₂2 = 1
//   d == log_b(a) -> CASE 2: T(n) = Θ(n · log n)
//
// BINARY SEARCH: T(n) = T(n/2) + Θ(1)
//   a = 1, b = 2, d = 0, log_b(a) = log₂1 = 0
//   d == log_b(a) -> CASE 2: T(n) = Θ(log n)
//
// STRASSEN: T(n) = 7T(n/2) + Θ(n²)
//   a = 7, b = 2, d = 2, log_b(a) = log₂7 ≈ 2.807
//   d < log_b(a) -> CASE 3: T(n) = Θ(n^log₂7) ≈ Θ(n^2.807)
//
// KARATSUBA: T(n) = 3T(n/2) + Θ(n)
//   a = 3, b = 2, d = 1, log_b(a) = log₂3 ≈ 1.585
//   d < log_b(a) -> CASE 3: T(n) = Θ(n^log₂3) ≈ Θ(n^1.585)
//
// FFT: T(n) = 2T(n/2) + Θ(n)
//   a = 2, b = 2, d = 1, log_b(a) = 1
//   d == log_b(a) -> CASE 2: T(n) = Θ(n log n)
//
// NAIVE MATRIX MULTIPLY: T(n) = 8T(n/2) + Θ(n²)
//   a = 8, b = 2, d = 2, log_b(a) = 3
//   d < log_b(a) -> CASE 3: T(n) = Θ(n³)
//
// SELECTION (median of medians): T(n) = T(n/5) + T(7n/10) + Θ(n)
//   NOT in standard Master Theorem form (subproblem sizes differ)!
//   Use Akra-Bazzi or direct analysis:
//   T(n) = Θ(n) (since 1/5 + 7/10 = 9/10 < 1)
//
// QUICK SORT (balanced, ideal): T(n) = 2T(n/2) + Θ(n)
//   Same as merge sort -> Θ(n log n)
//
// QUICK SORT (worst case, unbalanced): T(n) = T(n-1) + Θ(n)
//   NOT in standard Master Theorem form (a=1, b=1 not > 1)
//   Direct analysis: T(n) = Θ(n²)
//
// DEMO — Master Theorem calculator:
function masterTheorem(a, b, d) {
  const critical = Math.log(a) / Math.log(b) ;
  if (Math.abs(d - critical) < 1e-9) {
    return { case: 2, complexity: `Θ(n^${d} · log n)` } ;
  }
  if (d > critical) {
    return { case: 1, complexity: `Θ(n^${d})` } ;
  }
  return { case: 3, complexity: `Θ(n^${critical.toFixed(3)})` } ;
}
console.log(masterTheorem(2, 2, 1)) ;  // Case 2: Θ(n log n)  (merge sort)
console.log(masterTheorem(1, 2, 0)) ;  // Case 2: Θ(log n)     (binary search)
console.log(masterTheorem(7, 2, 2)) ;  // Case 3: Θ(n^2.807)  (Strassen)
console.log(masterTheorem(3, 2, 1)) ;  // Case 3: Θ(n^1.585)  (Karatsuba)
console.log(masterTheorem(8, 2, 2)) ;  // Case 3: Θ(n^3)      (naive matrix multiply)

// LIMITATIONS OF THE MASTER THEOREM:
//   1. Subproblems must be the SAME SIZE (n/b) — not applicable to quick sort
//      worst case (n-1 and 0) or median of medians (n/5 and 7n/10)
//   2. f(n) must be "well-behaved" (polynomial or regular)
//   3. Only gives asymptotics (not exact constants)
//   4. Subproblems must be a CONSTANT number (a is constant)
//   5. Subproblem size must be a CONSTANT FRACTION (b is constant)
//
// EXTENSIONS:
//   - AKRA-BAZZI:  handles varying subproblem sizes (e.g., T(n) = T(n/5) + T(7n/10) + n)
//   - ROUGHGARDEN:  extension for non-polynomial f(n)
//   - SUBSTITUTION METHOD:  guess and verify (works for any recurrence)
//   - RECURSION TREE METHOD:  sum over all levels (works for any recurrence)
//   - ITERATION METHOD:  unroll the recurrence
//
// FOR NON-STANDARD RECURRENCES:
//   - Use the substitution method: guess T(n) = O(g(n)), prove by induction
//   - Use the recursion tree: sum over all levels
//   - For quick sort average: T(n) = (2/n)·Σ T(i) + Θ(n) = O(n log n) (via analysis)
//   - For quick sort worst: T(n) = T(n-1) + Θ(n) = Θ(n²) (arithmetic series)
//   - For median of medians: T(n) = T(n/5) + T(7n/10) + Θ(n) = Θ(n) (Akra-Bazzi)

//============= 9. DIVIDE AND CONQUER APPLICATIONS =========================================

// This section provides WORKING JavaScript implementations of classic D&C algorithms.

//---------------- 9.1 Merge Sort -----------------
// DIVIDE: split array at midpoint — O(1)
// CONQUER: sort each half recursively — 2·T(n/2)
// COMBINE: merge two sorted halves — O(n)
// T(n) = 2T(n/2) + O(n) = O(n log n)
// STABLE, needs O(n) extra space
// BEST for linked lists, external sorting, stable sorts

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
    if (left[i] <= right[j]) result.push(left[i++]) ;   // <= for stability
    else result.push(right[j++]) ;
  }
  while (i < left.length) result.push(left[i++]) ;
  while (j < right.length) result.push(right[j++]) ;
  return result ;
}
console.log(mergeSort([5, 1, 4, 2, 8, 3])) ;  // [1, 2, 3, 4, 5, 8]

// Bottom-up (iterative) merge sort — no recursion
function mergeSortIterative(arr) {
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
console.log(mergeSortIterative([5, 1, 4, 2, 8, 3])) ;  // [1, 2, 3, 4, 5, 8]

//---------------- 9.2 Quick Sort -----------------
// DIVIDE: partition around pivot — O(n)
// CONQUER: sort each part — T(k) + T(n-1-k)
// COMBINE: trivial (in-place)
// Average: T(n) = 2T(n/2) + O(n) = O(n log n)
// Worst: T(n) = T(n-1) + O(n) = O(n²) (bad pivot)

function quickSort(arr, lo = 0, hi = arr.length - 1) {
  if (lo >= hi) return arr ;
  const pivotIdx = partition(arr, lo, hi) ;
  quickSort(arr, lo, pivotIdx - 1) ;
  quickSort(arr, pivotIdx + 1, hi) ;
  return arr ;
}
function partition(arr, lo, hi) {
  const randIdx = lo + Math.floor(Math.random() * (hi - lo + 1)) ;
  [arr[randIdx], arr[hi]] = [arr[hi], arr[randIdx]] ;
  const pivot = arr[hi] ;
  let i = lo - 1 ;
  for (let j = lo; j < hi; j++) {
    if (arr[j] <= pivot) { i++ ; [arr[i], arr[j]] = [arr[j], arr[i]] ; }
  }
  [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]] ;
  return i + 1 ;
}
console.log(quickSort([5, 1, 4, 2, 8, 3])) ;  // [1, 2, 3, 4, 5, 8]

//---------------- 9.3 Binary Search -----------------
// DIVIDE: compare with middle — O(1)
// CONQUER: recurse on one half — T(n/2)
// COMBINE: trivial
// T(n) = T(n/2) + O(1) = O(log n)
// PRECONDITION: sorted array

function binarySearch(arr, target, lo = 0, hi = arr.length - 1) {
  if (lo > hi) return -1 ;
  const mid = lo + ((hi - lo) >> 1) ;
  if (arr[mid] === target) return mid ;
  if (arr[mid] < target) return binarySearch(arr, target, mid + 1, hi) ;
  return binarySearch(arr, target, lo, mid - 1) ;
}
console.log(binarySearch([1, 2, 3, 4, 5, 6, 7], 5)) ;  // 4

//---------------- 9.4 Karatsuba Multiplication -----------------
// DIVIDE: split numbers into high/low halves — O(1)
// CONQUER: 3 multiplications of half-size — 3·T(n/2)
// COMBINE: add/subtract — O(n)
// T(n) = 3T(n/2) + O(n) = O(n^1.585)
// Compared to grade-school O(n²)

function karatsuba(x, y) {
  // BigInt for large numbers
  x = BigInt(x) ; y = BigInt(y) ;
  if (x < 10n || y < 10n) return x * y ;
  const n = Math.max(x.toString().length, y.toString().length) ;
  const half = Math.floor(n / 2) ;
  const base = 10n ** BigInt(half) ;
  const a = x / base, b = x % base ;
  const c = y / base, d = y % base ;
  const ac = karatsuba(a, c) ;
  const bd = karatsuba(b, d) ;
  const adbc = karatsuba(a + b, c + d) - ac - bd ;
  return ac * base * base + adbc * base + bd ;
}
console.log(karatsuba(1234n, 5678n).toString()) ;  // "7006652"

//---------------- 9.5 Strassen's Matrix Multiplication -----------------
// DIVIDE: split matrices into 4 quarters — O(1)
// CONQUER: 7 multiplications of half-size — 7·T(n/2)
// COMBINE: matrix additions — O(n²)
// T(n) = 7T(n/2) + O(n²) = O(n^2.807)
// Compared to naive O(n³)
// NOTE: Strassen has high constants; in practice, only faster for large n
//       (n > ~1000) and not always used in practice.

function strassen(A, B) {
  const n = A.length ;
  if (n === 1) return [[A[0][0] * B[0][0]]] ;
  const half = n >> 1 ;
  const split = (M) => {
    const a = [], b = [], c = [], d = [] ;
    for (let i = 0; i < half; i++) {
      a.push(M[i].slice(0, half)) ;
      b.push(M[i].slice(half)) ;
    }
    for (let i = half; i < n; i++) {
      c.push(M[i].slice(0, half)) ;
      d.push(M[i].slice(half)) ;
    }
    return [a, b, c, d] ;
  } ;
  const add = (X, Y) => X.map((row, i) => row.map((v, j) => v + Y[i][j])) ;
  const sub = (X, Y) => X.map((row, i) => row.map((v, j) => v - Y[i][j])) ;
  const [A11, A12, A21, A22] = split(A) ;
  const [B11, B12, B21, B22] = split(B) ;
  const M1 = strassen(add(A11, A22), add(B11, B22)) ;
  const M2 = strassen(add(A21, A22), B11) ;
  const M3 = strassen(A11, sub(B12, B22)) ;
  const M4 = strassen(A22, sub(B21, B11)) ;
  const M5 = strassen(add(A11, A12), B22) ;
  const M6 = strassen(sub(A21, A11), add(B11, B12)) ;
  const M7 = strassen(sub(A12, A22), add(B21, B22)) ;
  const C11 = add(sub(add(M1, M4), M5), M7) ;
  const C12 = add(M3, M5) ;
  const C21 = add(M2, M4) ;
  const C22 = add(sub(add(M1, M3), M2), M6) ;
  const result = [] ;
  for (let i = 0; i < half; i++) result.push([...C11[i], ...C12[i]]) ;
  for (let i = 0; i < half; i++) result.push([...C21[i], ...C22[i]]) ;
  return result ;
}
console.log(strassen([[1, 2], [3, 4]], [[5, 6], [7, 8]])) ;
// [[19, 22], [43, 50]]

//---------------- 9.6 Closest Pair of Points -----------------
// DIVIDE: split by x-coordinate — O(n log n) for presort (once) or O(n)
// CONQUER: solve each half — 2·T(n/2)
// COMBINE: check strip around dividing line — O(n)
// T(n) = 2T(n/2) + O(n) = O(n log n)
// KEY INSIGHT: at most 7 comparisons per point in the strip (packing argument)

function closestPair(points) {
  if (points.length <= 1) return Infinity ;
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
    // Strip check — at most 7 comparisons per point
    const strip = py.filter(p => Math.abs(p[0] - midX) < d) ;
    for (let i = 0; i < strip.length; i++) {
      for (let j = i + 1; j < strip.length && strip[j][1] - strip[i][1] < d; j++) {
        const dd = Math.hypot(strip[i][0] - strip[j][0], strip[i][1] - strip[j][1]) ;
        if (dd < d) d = dd ;
      }
    }
    return d ;
  } ;
  return recurse(sortedX, sortedY) ;
}
console.log(closestPair([[1, 1], [2, 2], [3, 3], [10, 10]])) ;  // ~1.414

//---------------- 9.7 Maximum Subarray (Divide and Conquer) -----------------
// DIVIDE: split at midpoint — O(1)
// CONQUER: solve left and right — 2·T(n/2)
// COMBINE: compute best crossing subarray — O(n)
// T(n) = 2T(n/2) + O(n) = O(n log n)
// NOTE: Kadane's algorithm is O(n), better for this specific problem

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
console.log(maxSubarrayDC([-2, 1, -3, 4, -1, 2, 1, -5, 4])) ;  // 6

//---------------- 9.8 Counting Inversions (Divide and Conquer) -----------------
// DIVIDE: split array — O(1)
// CONQUER: count inversions in each half — 2·T(n/2)
// COMBINE: count cross inversions during merge — O(n)
// T(n) = 2T(n/2) + O(n) = O(n log n)
// A pair (i, j) with i < j and arr[i] > arr[j] is an inversion.

function countInversions(arr) {
  if (arr.length <= 1) return { sorted: arr, count: 0 } ;
  const mid = arr.length >> 1 ;
  const left = countInversions(arr.slice(0, mid)) ;
  const right = countInversions(arr.slice(mid)) ;
  let count = left.count + right.count ;
  const merged = [] ;
  let i = 0, j = 0 ;
  while (i < left.sorted.length && j < right.sorted.length) {
    if (left.sorted[i] <= right.sorted[j]) {
      merged.push(left.sorted[i++]) ;
    } else {
      merged.push(right.sorted[j++]) ;
      count += left.sorted.length - i ;   // count inversions
    }
  }
  while (i < left.sorted.length) merged.push(left.sorted[i++]) ;
  while (j < right.sorted.length) merged.push(right.sorted[j++]) ;
  return { sorted: merged, count } ;
}
console.log(countInversions([2, 4, 1, 3, 5])) ;  // { sorted: [1,2,3,4,5], count: 3 }

//---------------- 9.9 Fast Fourier Transform (FFT) -----------------
// DIVIDE: split polynomial into even and odd coefficients — O(n)
// CONQUER: 2 FFTs of half-size — 2·T(n/2)
// COMBINE: butterfly operations — O(n)
// T(n) = 2T(n/2) + O(n) = O(n log n)
// Compared to O(n²) naive polynomial multiplication
// NOTE: FFT is one of the most important algorithms in history
//       (signal processing, data compression, cryptography, etc.)

function fft(a, invert = false) {
  const n = a.length ;
  if (n === 1) return a ;
  // Split even and odd
  const even = [], odd = [] ;
  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) even.push(a[i]) ;
    else odd.push(a[i]) ;
  }
  // Recursive FFT
  const evenFFT = fft(even, invert) ;
  const oddFFT = fft(odd, invert) ;
  // Combine (butterfly)
  const result = new Array(n) ;
  const angle = (2 * Math.PI / n) * (invert ? -1 : 1) ;
  for (let k = 0; k < n / 2; k++) {
    const t = oddFFT[k] * { re: Math.cos(angle * k), im: Math.sin(angle * k) } ;
    // Complex multiplication: t = oddFFT[k] * e^(i * angle * k)
    const tr = oddFFT[k].re * Math.cos(angle * k) - oddFFT[k].im * Math.sin(angle * k) ;
    const ti = oddFFT[k].re * Math.sin(angle * k) + oddFFT[k].im * Math.cos(angle * k) ;
    result[k] = { re: evenFFT[k].re + tr, im: evenFFT[k].im + ti } ;
    result[k + n / 2] = { re: evenFFT[k].re - tr, im: evenFFT[k].im - ti } ;
  }
  return result ;
}
// (FFT demo requires complex number arithmetic — see details below)

//---------------- 9.10 Median of Medians (Deterministic Selection) -----------------
// DIVIDE: group into groups of 5 — O(n)
// CONQUER: find median of each group, recursively find median of medians — T(n/5)
// COMBINE: partition around pivot, recurse on one side — T(7n/10)
// T(n) = T(n/5) + T(7n/10) + O(n) = O(n) (Akra-Bazzi)
// See the Selection Algorithms file for details.

//---------------- 9.11 Tower of Hanoi -----------------
// DIVIDE: move n-1 disks — T(n-1)
// CONQUER: recursive — same
// COMBINE: move disk n — O(1)
// T(n) = T(n-1) + O(1) = O(2^n)
// Classic D&C problem — exponential time (must move 2^n - 1 disks)

function hanoi(n, from, to, aux, moves = []) {
  if (n === 0) return moves ;
  hanoi(n - 1, from, aux, to, moves) ;
  moves.push([from, to]) ;
  hanoi(n - 1, aux, to, from, moves) ;
  return moves ;
}
console.log(hanoi(3, 'A', 'C', 'B').length) ;  // 7 (2³ - 1) moves

//---------------- 9.12 Closest Pair of Points (Alternative — O(n log n) without presort) -----------------
// Presorting by x and y gives O(n log n) total; without presort, each recursion
// re-sorts -> O(n log² n).

//---------------- 9.13 Fast Exponentiation -----------------
// DIVIDE: split exponent — O(log n)
// CONQUER: compute x^(n/2) — T(n/2)
// COMBINE: square or multiply — O(1)
// T(n) = T(n/2) + O(1) = O(log n)

function fastPower(x, n) {
  if (n === 0) return 1 ;
  if (n < 0) return 1 / fastPower(x, -n) ;
  const half = fastPower(x, Math.floor(n / 2)) ;
  if (n % 2 === 0) return half * half ;
  return half * half * x ;
}
console.log(fastPower(2, 10)) ;  // 1024

//---------------- 9.14 Euclidean Algorithm (GCD) -----------------
// Decrease and conquer (one subproblem)
// T(a, b) = T(b, a mod b) — O(log n)
// By Lamé's theorem, number of steps is O(log(min(a, b)))

function gcd(a, b) {
  while (b !== 0) { [a, b] = [b, a % b] ; }
  return a ;
}
console.log(gcd(48, 18)) ;  // 6

//---------------- 9.15 Maximum and Minimum (Divide and Conquer) -----------------
// DIVIDE: split array — O(1)
// CONQUER: find max/min in each half — 2·T(n/2)
// COMBINE: compare the two results — O(1)
// T(n) = 2T(n/2) + O(1) = O(n) — NO improvement over simple scan
// BUT: D&C version does 3n/2 - 2 comparisons (better constant than naive 2n - 2)

function findMinMax(arr, lo = 0, hi = arr.length - 1) {
  if (lo === hi) return { min: arr[lo], max: arr[lo] } ;
  if (lo + 1 === hi) {
    return { min: Math.min(arr[lo], arr[hi]), max: Math.max(arr[lo], arr[hi]) } ;
  }
  const mid = (lo + hi) >> 1 ;
  const left = findMinMax(arr, lo, mid) ;
  const right = findMinMax(arr, mid + 1, hi) ;
  return {
    min: Math.min(left.min, right.min),
    max: Math.max(left.max, right.max)
  } ;
}
console.log(findMinMax([3, 1, 4, 1, 5, 9, 2, 6])) ;  // { min: 1, max: 9 }

//---------------- 9.16 Tree Traversal (Natural D&C) -----------------
// Trees are naturally divide-and-conquer: divide into left and right subtrees,
// recursively process each, combine results.

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val ; this.left = left ; this.right = right ;
  }
}

function treeHeight(node) {
  if (!node) return -1 ;
  return 1 + Math.max(treeHeight(node.left), treeHeight(node.right)) ;
}

function treeSum(node) {
  if (!node) return 0 ;
  return node.val + treeSum(node.left) + treeSum(node.right) ;
}

const root = new TreeNode(1, new TreeNode(2), new TreeNode(3)) ;
console.log(treeHeight(root)) ;  // 1
console.log(treeSum(root)) ;     // 6

//---------------- 9.17 Summary Table — D&C Applications -----------------
// ALGORITHM                    | RECURRENCE                   | COMPLEXITY    | NOTES
// -----------------------------|------------------------------|---------------|---------------------------
// Merge sort                   | T(n) = 2T(n/2) + O(n)        | O(n log n)    | stable, O(n) space
// Quick sort (avg)             | T(n) = 2T(n/2) + O(n)        | O(n log n)    | in-place, average
// Quick sort (worst)           | T(n) = T(n-1) + O(n)         | O(n²)         | bad pivot
// Binary search                | T(n) = T(n/2) + O(1)         | O(log n)      | sorted array required
// Karatsuba multiplication     | T(n) = 3T(n/2) + O(n)        | O(n^1.585)    | beats O(n²)
// Strassen matrix multiply     | T(n) = 7T(n/2) + O(n²)       | O(n^2.807)    | beats O(n³)
// FFT                          | T(n) = 2T(n/2) + O(n)        | O(n log n)    | polynomial multiplication
// Closest pair of points       | T(n) = 2T(n/2) + O(n)        | O(n log n)    | 7-comparison bound
// Max subarray (D&C)           | T(n) = 2T(n/2) + O(n)        | O(n log n)    | Kadane is O(n)
// Counting inversions          | T(n) = 2T(n/2) + O(n)        | O(n log n)    | merge-based
// Median of medians            | T(n) = T(n/5) + T(7n/10) + O(n) | O(n)       | Akra-Bazzi
// Tower of Hanoi               | T(n) = 2T(n-1) + O(1)        | O(2^n)        | exponential
// Fast exponentiation          | T(n) = T(n/2) + O(1)         | O(log n)      | repeated squaring
// Euclidean GCD                | T(a,b) = T(b, a mod b)       | O(log n)      | Lamé's theorem
// Find min/max (D&C)           | T(n) = 2T(n/2) + O(1)        | O(n)          | 3n/2 comparisons
// Tree traversal               | T(n) = 2T(n/2) + O(1)        | O(n)          | natural D&C
// Polynomial evaluation        | T(n) = T(n/2) + O(1)         | O(log n)      | Horner is O(n)
// Matrix chain (with D&C opt)  | T(n) = O(n²)                 | O(n²)         | Knuth optimization
// Optimal BST (with D&C opt)   | T(n) = O(n²)                 | O(n²)         | Knuth optimization
// Divide-and-conquer DP        | T(n) = O(n log n)            | O(n log n)    | for DP with monotone opt

//============= 10. COMMON PITFALLS (DIVIDE AND CONQUER) =========================================

// 1.  FORGETTING THE BASE CASE: infinite recursion -> stack overflow
// 2.  WRONG BASE CASE: e.g., arr.length <= 0 instead of <= 1 -> infinite loop
// 3.  OFF-BY-ONE IN SPLIT: mid = (lo + hi) / 2 vs (lo + hi + 1) / 2 — depends on convention
// 4.  UNBALANCED SPLITS: e.g., quick sort with first-element pivot -> O(n²)
// 5.  USING D&C FOR OVERLAPPING SUBPROBLEMS: naive Fibonacci O(2^n) -> use DP O(n)
// 6.  COMBINE STEP TOO EXPENSIVE: if combine is O(n²), T(n) = O(n²) — no improvement
// 7.  RECURSION DEPTH: JS engines have ~10,000 stack frames by default — deep recursion overflows
//     -> use iterative version or increase stack (not recommended in production)
// 8.  MUTATING INPUT ARRAYS: D&C often creates subarrays — copying is O(n) per level
//     -> total O(n log n) extra work (which matches merge sort's complexity)
// 9.  NOT USING MEMOIZATION WHEN NEEDED: overlapping subproblems must use DP
// 10. INCORRECT MERGE/COMBINE: off-by-one in merge loop — common bug
// 11. NOT ANALYZING WITH MASTER THEOREM: don't guess complexity — derive via Master Theorem
// 12. CONFUSING D&C WITH DECREASE AND CONQUER: binary search has ONE subproblem
//     -> it's decrease-and-conquer, not D&C (though often taught together)
// 13. FORGETTING STABILITY (in sorting): merge sort is stable if merge uses <=
// 14. FORGETTING TO COPY SUBARRAYS: mutating the input can cause bugs when caller
//     expects original unchanged
// 15. STACK OVERFLOW IN QUICK SORT: worst-case O(n) recursion depth -> use iterative
//     or randomize pivot, or switch to insertion sort for small arrays
// 16. NOT SORTING FIRST (closest pair): presorting by x and y reduces to O(n log n)
//     -> without presort, each recursion re-sorts -> O(n log² n)
// 17. STRASSEN CONSTANTS: high constants; only faster for very large n
//     -> benchmark before using in production
// 18. KARATSUBA BIGINT: must use BigInt for large numbers (JS Number loses precision)
// 19. FFT COMPLEXITY: requires complex arithmetic or careful handling of real/imaginary
//     -> naive FFT implementation can be slower than optimized O(n²) for small n
// 20. NOT HANDLING EDGE CASES: empty array, single element, all equal, duplicates
// 21. MERGE SORT O(n) SPACE: merge sort is not in-place — O(n) extra space
//     -> use heap sort (O(1) space) or in-place merge sort (complex)
// 22. QUICK SORT PARTITION BUGS: Lomuto vs Hoare partition — different return conventions
//     -> Hoare returns a split point, Lomuto returns pivot index
// 23. DUPLICATES IN QUICK SORT: Lomuto with many duplicates -> O(n²)
//     -> use three-way partition (Dutch National Flag) for duplicates
// 24. NOT CHOOSING RANDOM PIVOT: quick sort worst case on sorted input
// 25. RECURSION OVERHEAD IN JS: function calls are relatively expensive in JS
//     -> for small n, switch to iterative
// 26. NOT USING ITERATIVE MERGE SORT FOR LINKED LISTS: linked lists have no
//     random access -> merge sort is O(n log n) with O(1) extra space (no array)
// 27. CONFUSING T(n) = 2T(n/2) + O(n) WITH T(n) = 2T(n-1) + O(1): vastly different
//     -> first is O(n log n), second is O(2^n)
// 28. IGNORING MEMORY ALLOCATION: D&C creates many temporary arrays
//     -> memory pressure for large n; consider in-place variants
// 29. NOT TESTING ON SMALL INPUTS: always test with n = 0, 1, 2, 3
// 30. NOT VERIFYING BASE CASE INDEPENDENCE: base case must solve small input directly
//     -> don't call recursion for base case
// 31. MASTER THEOREM MISAPPLICATION: only works for T(n) = a·T(n/b) + f(n)
//     -> quick sort average needs separate analysis
// 32. FORGETTING TO HANDLE EVEN vs ODD LENGTHS: n/2 vs (n+1)/2 splits
// 33. NOT CONSIDERING CONSTANT FACTORS: D&C algorithms may have larger constants
//     than iterative counterparts for small n
// 34. NOT PARALLELIZING WHEN POSSIBLE: D&C is naturally parallelizable
//     -> for large n on multi-core, parallel implementation can be much faster
// 35. USING D&C FOR PROBLEMS WITH SIMPLE LINEAR SOLUTIONS: e.g., max subarray —
//     Kadane's O(n) beats D&C O(n log n)
// 36. FORGETTING TO RETURN MODIFIED ARRAY: quick sort sorts in place, returns array
//     -> document whether function mutates or returns new array
// 37. NOT DOCUMENTING RECURRENCE: write T(n) = ... in comments for clarity
// 38. NOT TESTING FOR STABILITY (when needed): merge sort stable if merge uses <=;
//     quick sort is not stable
// 39. IGNORING MEMORY HIERARCHY: recursion tree may cause cache misses
//     -> for cache-critical applications, consider iterative variants
// 40. NOT USING BUILT-IN SORT: JS Array.sort (TimSort) is highly optimized
//     -> for general sorting, use built-in unless you need specific properties

//============= 11. QUICK REFERENCE: DIVIDE AND CONQUER =========================================

// ALGORITHM                    | RECURRENCE                     | COMPLEXITY    | OPTIMAL?
// -----------------------------|--------------------------------|---------------|----------
// Merge sort                   | 2T(n/2) + O(n)                 | O(n log n)    | YES (comparison)
// Quick sort (avg)             | 2T(n/2) + O(n)                 | O(n log n)    | YES (avg)
// Quick sort (worst)           | T(n-1) + O(n)                  | O(n²)         | —
// Binary search                | T(n/2) + O(1)                  | O(log n)      | YES
// Karatsuba                    | 3T(n/2) + O(n)                 | O(n^1.585)    | —
// Strassen                     | 7T(n/2) + O(n²)                | O(n^2.807)    | —
// FFT                          | 2T(n/2) + O(n)                 | O(n log n)    | YES
// Closest pair                 | 2T(n/2) + O(n)                 | O(n log n)    | YES
// Max subarray (D&C)           | 2T(n/2) + O(n)                 | O(n log n)    | NO (Kadane O(n))
// Counting inversions          | 2T(n/2) + O(n)                 | O(n log n)    | YES
// Median of medians            | T(n/5) + T(7n/10) + O(n)       | O(n)          | YES
// Tower of Hanoi               | 2T(n-1) + O(1)                 | O(2^n)        | YES (must move all)
// Fast exponentiation          | T(n/2) + O(1)                  | O(log n)      | YES
// Euclid's GCD                 | T(b, a mod b)                  | O(log n)      | YES
// Find min/max (D&C)           | 2T(n/2) + O(1)                 | O(n)          | YES (3n/2 comps)
// Tree traversal               | 2T(n/2) + O(1)                 | O(n)          | YES
//
// THE MASTER THEOREM (simplified for f(n) = Θ(n^d)):
//   - d > log_b(a):  Θ(n^d)
//   - d = log_b(a):  Θ(n^d · log n)
//   - d < log_b(a):  Θ(n^log_b(a))
//
// THREE STEPS OF D&C:
//   DIVIDE:   split into a subproblems of size n/b
//   CONQUER:  recursively solve each subproblem
//   COMBINE:  merge subproblem solutions
//
// WHEN TO USE D&C:
//   - Problem splits into INDEPENDENT subproblems of the same type
//   - Combine step is EFFICIENT (O(n) or O(n log n), not O(n²))
//   - Splits are BALANCED (or randomization makes them balanced)
//   - Optimal substructure holds
//   - NOT overlapping subproblems (that's DP)
//   - NOT simple greedy structure (that's greedy)
//   - NOT simple linear (that's iterative)
//
// WHEN NOT TO USE D&C:
//   - Overlapping subproblems -> DP
//   - Greedy works -> greedy
//   - Simple linear solution -> iterative
//   - Combine step expensive -> no improvement
//   - Very deep recursion -> iterative with explicit stack
//   - Memory constrained -> in-place variants or other paradigms
//   - Small n -> brute force / iterative
//
// CLASSIC D&C PROBLEMS:
//   - Sorting: merge sort, quick sort
//   - Searching: binary search
//   - Multiplication: Karatsuba, Strassen
//   - Transform: FFT
//   - Geometry: closest pair, convex hull (Graham scan uses sort)
//   - Counting: inversions
//   - Selection: median of medians
//   - Misc: Tower of Hanoi, fast exponentiation, Euclidean GCD
//
// THE MASTER THEOREM IN ONE LINE:
//   For T(n) = aT(n/b) + n^d: compare d vs log_b(a)
//     - d > log_b(a):  T(n) = Θ(n^d)
//     - d = log_b(a):  T(n) = Θ(n^d log n)
//     - d < log_b(a):  T(n) = Θ(n^log_b(a))
//
// D&C vs OTHER PARADIGMS:
//   - D&C vs DP:        D&C has independent subproblems; DP has overlapping
//   - D&C vs Greedy:    D&C explores all subproblems; greedy makes one choice
//   - D&C vs Decrease:  D&C has multiple subproblems; decrease has one
//   - D&C vs Backtrack: D&C splits independently; backtrack explores with undo
//   - D&C vs Transform: D&C splits the input; transform changes representation

