//----------------------------------------------------------------------------------------------
//-------------------------- Dynamic Programming in JavaScript ---------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// DYNAMIC PROGRAMMING (DP) is an algorithm design paradigm that solves a problem by
// breaking it into OVERLAPPING SUBPROBLEMS, solving each subproblem ONCE, and
// CACHING the results so they can be REUSED.
//
// FORMAL DEFINITION:
//   DP applies when a problem has:
//     1. OPTIMAL SUBSTRUCTURE — the optimal solution to the problem can be built
//        from optimal solutions to its subproblems
//     2. OVERLAPPING SUBPROBLEMS — the same subproblem is encountered MULTIPLE
//        times during the recursion
//
// KEY IDEA (in one sentence):
//   "Remember what you've already computed."
//
// DP = RECURSION + MEMOIZATION (top-down) OR ITERATIVE TABLE FILLING (bottom-up).
//
// WHERE THE NAME COMES FROM:
//   - "Programming" here means "planning/optimization", NOT coding.
//   - Richard Bellman coined the term in the 1950s at RAND Corporation.
//   - "Dynamic" was chosen to hide the fact that it was a mathematical research
//     project (Bellman worked on multi-stage decision processes for the US military).
//   - Bellman's 1957 book "Dynamic Programming" formalized the paradigm.
//
// HISTORICAL MILESTONES:
//   - 1950s: Bellman formalizes DP for multi-stage decision processes
//   - 1957: Bellman publishes "Dynamic Programming"
//   - 1960s: DP applied to shortest paths (Bellman-Ford, Floyd-Warshall)
//   - 1960s–70s: Sequence alignment (Needleman-Wunsch, 1970)
//   - 1970s: Knapsack, matrix chain, optimal BST (classic DP problems)
//   - 1980s–90s: Bioinformatics (Smith-Waterman, 1981), Viterbi (1967)
//   - 2000s–present: DP in NLP (parsing), RL (value iteration), protein folding
//
// DP IS EVERYWHERE:
//   - Shortest path (Bellman-Ford, Floyd-Warshall, DAG shortest path)
//   - Sequence alignment (edit distance, LCS, Smith-Waterman)
//   - Knapsack (0/1, unbounded, fractional uses greedy)
//   - Matrix chain multiplication
//   - Optimal binary search tree
//   - Coin change
//   - Word break / segmentation
//   - Longest increasing subsequence
//   - Traveling salesman (Held-Karp O(n²2^n))
//   - Viterbi algorithm (HMM decoding)
//   - RNA secondary structure
//   - Compiler optimization (register allocation, instruction scheduling)
//   - Reinforcement learning (value iteration, Q-learning)
//   - NLP (CKY parsing, Viterbi decoding)
//
// DP vs DIVIDE AND CONQUER:
//   - D&C:  subproblems are INDEPENDENT — no caching needed
//   - DP:   subproblems OVERLAP — caching AVOIDS redundant work
//   - Example: merge sort is D&C; Fibonacci is DP (naive recursion is exponential)
//
// DP vs GREEDY:
//   - Greedy: makes ONE choice per step, never reconsiders — fast (O(n log n))
//   - DP:     explores ALL choices, caches subproblems — slower (O(n²) or worse)
//   - Greedy works on FEWER problems; DP works on MORE problems
//   - If greedy works, it usually beats DP
//
// DP vs BACKTRACKING:
//   - Backtracking: explores all solutions with undo — exponential
//   - DP:           explores all choices with CACHING — polynomial
//   - DP = backtracking + memoization (when subproblems overlap)
//
// DP vs MEMOIZATION:
//   - Memoization is a TECHNIQUE (top-down caching)
//   - DP is a PARADIGM (optimal substructure + overlapping subproblems)
//   - Top-down DP USES memoization; bottom-up DP uses tabulation
//   - Often "DP" and "memoization" are used interchangeably — technically different


//============= 2. WHAT IS THE DYNAMIC PROGRAMMING STRATEGY =========================================

// THE STRATEGY:
//   1. DEFINE the problem in terms of SUBPROBLEMS (smaller instances)
//   2. WRITE a RECURRENCE RELATION — how to combine subproblem solutions
//   3. IDENTIFY the BASE CASES — smallest subproblems with known answers
//   4. COMPUTE the answer — either:
//      a. TOP-DOWN (memoization): recursive + cache
//      b. BOTTOM-UP (tabulation): iterative, fill a table
//   5. RETURN the answer for the original problem
//
// THE RECURRENCE:
//   Every DP solution has a recurrence of the form:
//     dp[state] = best over choices (combine(dp[sub_state], cost(choice)))
//   where "best" is min or max or count or boolean (depending on the problem)
//
// EXAMPLE — FIBONACCI:
//   Recurrence:  fib(n) = fib(n-1) + fib(n-2)
//   Base cases:  fib(0) = 0, fib(1) = 1
//   Top-down:    recursive fib with memo
//   Bottom-up:   iterative fib with two variables
//
// EXAMPLE — 0/1 KNAPSACK:
//   Recurrence:  dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i])
//   Base cases:  dp[0][w] = 0, dp[i][0] = 0
//   Bottom-up:   fill table for i = 1..n, w = 0..W
//
// EXAMPLE — LONGEST COMMON SUBSEQUENCE (LCS):
//   Recurrence:  if s1[i] == s2[j]: dp[i][j] = dp[i-1][j-1] + 1
//                else:              dp[i][j] = max(dp[i-1][j], dp[i][j-1])
//   Base cases:  dp[0][j] = dp[i][0] = 0
//   Bottom-up:   fill table for i = 1..m, j = 1..n
//
// TOP-DOWN vs BOTTOM-UP:
//
//   TOP-DOWN (MEMOIZATION):
//     - Start from the original problem, recurse into subproblems
//     - Cache (memoize) results as you compute them
//     - Only solves the subproblems actually needed
//     - Natural to write (looks like recursion)
//     - Recursion depth = number of nested subproblems
//     - Risk: stack overflow for deep recursion
//
//   BOTTOM-UP (TABULATION):
//     - Start from the smallest subproblems, fill a table iteratively
//     - Compute in order of increasing subproblem size
//     - Solves ALL subproblems (even those not needed)
//     - No recursion (no stack overflow)
//     - Often faster (better cache locality, no call overhead)
//     - Harder to design (need to identify the order)
//
//   WHICH TO CHOOSE:
//     - Top-down:  easier to write, only solves needed subproblems
//     - Bottom-up: faster, no recursion, better for large inputs
//     - In JS: top-down for small-medium n; bottom-up for large n
//     - Performance: bottom-up is often 2-5× faster (no function call overhead)
//
// THE DP DESIGN PROCESS:
//   1.  Identify the STATE — what information is needed to describe a subproblem?
//       - Usually the "remaining" or "current" values (index, capacity, etc.)
//   2.  Define the RECURRENCE — how do state transitions work?
//       - Usually "try all choices" or "take/skip" or "split at each position"
//   3.  Base cases — what are the smallest subproblems?
//   4.  Compute the answer — top-down or bottom-up
//   5.  Optimize space — can you reduce 2D to 1D?
//   6.  Reconstruct the solution — can you trace back the choices?
//
// THE FOUR STEPS OF DP PROBLEM-SOLVING (from textbooks):
//   1. CHARACTERIZE the structure of an optimal solution
//   2. RECURSIVELY define the value of an optimal solution
//   3. COMPUTE the value bottom-up (or top-down)
//   4. CONSTRUCT the optimal solution (optional — if you need the actual path)


//============= 3. PROPERTIES OF DYNAMIC PROGRAMMING =========================================

// DP APPLIES WHEN A PROBLEM HAS THESE PROPERTIES:

//---------------- 3.1 Optimal Substructure -----------------
// The optimal solution to the problem contains OPTIMAL SOLUTIONS TO SUBPROBLEMS.
//
// For example, in shortest path: if the shortest path from A to B goes through C,
// then the A->C part is the shortest path from A to C, and the C->B part is the
// shortest path from C to B.
//
// If a problem lacks optimal substructure, DP does NOT apply.

//---------------- 3.2 Overlapping Subproblems -----------------
// The problem can be broken into subproblems that are REUSED MULTIPLE TIMES.
//
// For example, in Fibonacci: fib(n) calls fib(n-1) and fib(n-2). fib(n-2) is
// computed repeatedly (once via fib(n-1), once directly from fib(n)).
//
// Without overlap, memoization gives NO benefit — the problem is just divide and conquer.

//---------------- 3.3 The "Two Key Questions" -----------------
// DP applies if and only if:
//   - Can I define a state that captures the subproblem?
//   - Is there an optimal substructure + overlapping subproblems?
//
// If YES to both: DP.
// If NO:  try another paradigm (greedy, D&C, backtracking, etc.)

//---------------- 3.4 No Greedy Choice Property -----------------
// If a greedy choice property holds (a locally optimal choice leads to a globally
// optimal solution), greedy is usually simpler and faster. DP is for problems where
// greedy FAILS.
//
// Example: 0/1 knapsack has NO greedy choice property (taking the best-ratio item
// may be suboptimal) — hence DP is needed.
//
// Fractional knapsack has the greedy choice property — greedy works, DP is overkill.

//---------------- 3.5 The Principle of Optimality -----------------
// The PRINCIPLE OF OPTIMALITY (Bellman):
//   An optimal policy has the property that whatever the initial state and initial
//   decision are, the remaining decisions must constitute an optimal policy with
//   regard to the state resulting from the first decision.
//
// In plain English: if you make a decision, the remaining problem must be solved
// optimally. This is what makes DP work.
//
// Bellman's principle is the FOUNDATION of DP — it justifies decomposing the
// problem into subproblems.

//---------------- 3.6 State-Space Compactness -----------------
// For DP to be efficient, the number of DISTINCT subproblems must be POLYNOMIAL.
//
// If the state space is exponential (e.g., all subsets of n items), DP is still
// exponential (even with memoization).
//
// Example: TSP has 2^n * n states (n cities, subsets) — DP gives O(n²2^n),
// which is exponential but better than O(n!).
//
// Example: Fibonacci has n states — DP gives O(n) (polynomial).
//
// The STATE DEFINITION is the key — a good state reduces the state space.

//---------------- 3.7 Summary — DP Properties -----------------
// PROPERTY                | DESCRIPTION
// ------------------------|----------------------------------------------------------
// Optimal substructure    | Optimal solution contains optimal subproblem solutions
// Overlapping subproblems | Same subproblem solved multiple times (caching helps)
// Principle of optimality | Remaining decisions after a choice must be optimal
// No greedy property      | Greedy doesn't work (else greedy is simpler)
// Polynomial state space  | Number of distinct subproblems is polynomial
// Recurrence structure    | dp[state] = min/max/count over choices
// Base cases              | Smallest subproblems solvable directly
// Reconstruction (opt.)   | Can trace back choices to build the actual solution


//============= 4. CAN DYNAMIC PROGRAMMING SOLVE ALL PROBLEMS? =========================================

// SHORT ANSWER: NO.
//
// DP solves problems with:
//   - Optimal substructure
//   - Overlapping subproblems
//   - POLYNOMIAL state space
//
// DP FAILS (or is infeasible) when:
//
// 1.  NO OVERLAPPING SUBPROBLEMS:
//     - Subproblems are independent (D&C is the right paradigm)
//     - Example: merge sort — no overlap, memoization gives no benefit
//
// 2.  NO OPTIMAL SUBSTRUCTURE:
//     - Optimal solution cannot be built from optimal subproblems
//     - Example: some constraint satisfaction problems
//     - Example: problems where "local optimal" choice depends on global context
//
// 3.  EXPONENTIAL STATE SPACE:
//     - The number of distinct subproblems is exponential (e.g., all subsets)
//     - DP is still exponential — no better than brute force
//     - Example: TSP has 2^n * n states (Held-Karp is O(n²2^n) — exponential)
//     - Example: SAT (boolean satisfiability) has 2^n assignments
//
// 4.  NP-HARD PROBLEMS:
//     - No known polynomial DP exists (unless P = NP)
//     - Example: TSP (DP is exponential), set cover, vertex cover, graph coloring
//     - Example: 3-SAT, clique, Hamiltonian cycle
//     - DP gives exponential algorithms (better than brute force but not poly)
//
// 5.  CONTINUOUS STATE SPACES:
//     - DP requires discrete states (finite or countable)
//     - Continuous optimization uses calculus, gradient descent, LP
//     - Example: continuous optimization, numerical integration
//
// 6.  CONSTRAINTS THAT BREAK OPTIMAL SUBSTRUCTURE:
//     - Example: some scheduling problems with precedence constraints
//     - Example: problems with global constraints (e.g., all-different)
//
// 7.  REAL-VALUED / HIGH-DIMENSIONAL STATES:
//     - State space too large to enumerate
//     - Example: image processing (pixel-level DP), high-dimensional DP
//     - Example: continuous control (RL uses function approximation, not table DP)
//
// 8.  PROBLEMS REQUIRING APPROXIMATION:
//     - DP gives exact answers (when tractable)
//     - For NP-hard problems, DP may be exponential
//     - Approximation algorithms are a different paradigm
//
// EXAMPLES OF PROBLEMS DP SOLVES WELL:
//   - Fibonacci, factorial — O(n)
//   - Shortest path (Bellman-Ford, Floyd-Warshall) — O(VE), O(V³)
//   - LCS, edit distance — O(nm)
//   - 0/1 knapsack — O(nW) (pseudo-polynomial — depends on W)
//   - Coin change — O(nW) (pseudo-polynomial)
//   - Matrix chain — O(n³)
//   - Optimal BST — O(n³) (or O(n²) with Knuth)
//   - LIS — O(n²) (or O(n log n) with binary search)
//   - Word break — O(n²)
//   - TSP (Held-Karp) — O(n²2^n) (exponential, but better than n!)
//
// EXAMPLES OF PROBLEMS DP DOES NOT SOLVE EFFICIENTLY:
//   - Sorting — comparison sort is Ω(n log n), no DP advantage
//   - Graph coloring — NP-hard, no poly DP
//   - Set cover — NP-hard, no poly DP
//   - 3-SAT — NP-complete, no poly DP (unless P=NP)
//   - TSP (exact for large n) — exponential
//   - Clique — NP-hard
//   - Hamiltonian cycle — NP-complete
//   - Continuous optimization — different paradigms
//
// IMPORTANT DISTINCTION — PSEUDO-POLYNOMIAL DP:
//   Some DP algorithms are O(nW) or O(n·C) where W or C is a numeric value in
//   the input. These are "pseudo-polynomial" — polynomial in the VALUE but not
//   in the INPUT SIZE (log W bits).
//
//   Example: 0/1 knapsack O(nW) — if W = 2^n, this is exponential in input size.
//
//   Subset sum is NP-complete, but DP solves it in O(nW) — pseudo-polynomial.
//   Subset sum is NP-complete because W can be exponential in n.
//
// THE BOTTOM LINE:
//   DP is a POWERFUL paradigm, but not universal:
//   - Optimal substructure + overlapping subproblems + polynomial states -> DP works
//   - Otherwise: try greedy, D&C, approximation, or accept exponential time

//============= 5. DYNAMIC PROGRAMMING APPROACHES =========================================

// TWO APPROACHES:
//   1. TOP-DOWN (MEMOIZATION)
//   2. BOTTOM-UP (TABULATION)
//
// Plus VARIANTS and OPTIMIZATIONS:
//   3. ROLLING ARRAY (space optimization)
//   4. BITMASK DP (subset states)
//   5. INTERVAL DP (subarray/substring states)
//   6. TREE DP (tree-shaped states)
//   7. DP ON DAG (state graph)
//   8. DP WITH STATE COMPRESSION
//   9. DIVIDE-AND-CONQUER DP OPTIMIZATION (Knuth, D&C DP)
//  10. CONVEX HULL TRICK / CHT (for optimization DP)

//---------------- 5.1 Top-Down (Memoization) -----------------
// Recursive solution + memo cache.
// Cache key: the arguments to the recursive function.
// Pros: natural, only computes needed subproblems
// Cons: recursion depth, cache overhead
//
// TEMPLATE:
//   const memo = new Map() ;
//   function dp(state) {
//     if (baseCase(state)) return baseValue ;
//     if (memo.has(state)) return memo.get(state) ;
//     const result = combine(all choices) ;
//     memo.set(state, result) ;
//     return result ;
//   }

// DEMO — Top-down Fibonacci with memoization:
function fibTopDown(n) {
  const memo = new Map() ;
  const fib = (k) => {
    if (k <= 1) return k ;
    if (memo.has(k)) return memo.get(k) ;
    const result = fib(k - 1) + fib(k - 2) ;
    memo.set(k, result) ;
    return result ;
  } ;
  return fib(n) ;
}
console.log(fibTopDown(40)) ;  // 102334155 (fast!)

//---------------- 5.2 Bottom-Up (Tabulation) -----------------
// Iterative table filling.
// Compute subproblems in order of increasing size; fill the table.
// Pros: no recursion, faster (no function call overhead), good cache locality
// Cons: computes ALL subproblems (even if not needed), harder to design
//
// TEMPLATE:
//   function dp(n) {
//     const table = new Array(n + 1) ;
//     table[0] = baseValue0 ;
//     table[1] = baseValue1 ;
//     for (let i = 2; i <= n; i++) {
//       table[i] = combine(table[i-1], table[i-2]) ;
//     }
//     return table[n] ;
//   }

// DEMO — Bottom-up Fibonacci:
function fibBottomUp(n) {
  if (n <= 1) return n ;
  let prev = 0, curr = 1 ;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr] ;
  }
  return curr ;
}
console.log(fibBottomUp(40)) ;  // 102334155

//---------------- 5.3 Top-Down vs Bottom-Up — Comparison -----------------
// ASPECT              | TOP-DOWN (MEMO)          | BOTTOM-UP (TAB)
// --------------------|--------------------------|-------------------------
// Approach            | Recursive + cache        | Iterative table
// Subproblems solved  | Only needed ones          | All subproblems
// Recursion depth     | O(n) — stack risk        | None
// Implementation      | Natural, easy            | Requires order analysis
// Performance         | Slower (function calls)  | Faster (no recursion)
// Space               | O(n) memo + recursion    | O(n) table (or less)
// Cache locality      | Poor (random access)     | Good (sequential)
// Debugging           | Easy (trace recursion)   | Harder (debug loops)
// State definition    | Function arguments       | Table indices
// Reconstruction      | Track choices in memo    | Trace back table

//---------------- 5.4 Space Optimization (Rolling Array) -----------------
// Often only the previous row/column is needed.
// Can reduce space from O(n²) to O(n) or O(1).
//
// EXAMPLE — 0/1 knapsack:
//   Full:    dp[i][w] depends on dp[i-1][w] and dp[i-1][w-wt]
//   Optimized: iterate w from HIGH to LOW (reverse direction) using 1D array
//
// EXAMPLE — LCS:
//   Full:    dp[i][j] depends on dp[i-1][j], dp[i][j-1], dp[i-1][j-1]
//   Optimized: two rows (prev and curr) -> O(min(m, n)) space
//
// EXAMPLE — Fibonacci:
//   Full:    dp[0..n] array
//   Optimized: two variables -> O(1) space

// DEMO — Space-optimized 0/1 knapsack (1D array):
function knapsack1D(weights, values, W) {
  const dp = new Array(W + 1).fill(0) ;
  for (let i = 0; i < weights.length; i++) {
    for (let w = W; w >= weights[i]; w--) {     // REVERSE order for 0/1
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]) ;
    }
  }
  return dp[W] ;
}
console.log(knapsack1D([1, 3, 4, 5], [1, 4, 5, 7], 7)) ;  // 9

// DEMO — Space-optimized LCS (two rows):
function lcsTwoRows(s1, s2) {
  const m = s1.length, n = s2.length ;
  let prev = new Array(n + 1).fill(0) ;
  let curr = new Array(n + 1).fill(0) ;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) curr[j] = prev[j - 1] + 1 ;
      else curr[j] = Math.max(prev[j], curr[j - 1]) ;
    }
    [prev, curr] = [curr, prev] ;
  }
  return prev[n] ;
}
console.log(lcsTwoRows("ABCBDAB", "BDCABA")) ;  // 4

//---------------- 5.5 Interval DP -----------------
// State: dp[i][j] represents subarray/substring arr[i..j].
// Typical recurrence: try all split points k in [i, j].
// Time: O(n³) — n² states × O(n) transitions.
// Examples: matrix chain, optimal BST, palindrome partitioning, burst balloons.
//
// TEMPLATE:
//   for (len = 2; len <= n; len++) {
//     for (i = 0; i + len <= n; i++) {
//       j = i + len - 1 ;
//       for (k = i; k < j; k++) {
//         dp[i][j] = min/max(dp[i][k] + dp[k+1][j] + cost(i, j, k)) ;
//       }
//     }
//   }

// DEMO — Matrix Chain Multiplication (interval DP): O(n³)
// PROBLEM: Given matrices with dimensions p[0..n] (matrix i is p[i] x p[i+1]),
//          find the minimum number of scalar multiplications to multiply them all.
function matrixChain(p) {
  const n = p.length - 1 ;   // number of matrices
  const dp = Array.from({ length: n }, () => new Array(n).fill(0)) ;
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1 ;
      dp[i][j] = Infinity ;
      for (let k = i; k < j; k++) {
        dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]) ;
      }
    }
  }
  return dp[0][n - 1] ;
}
console.log(matrixChain([10, 30, 5, 60])) ;  // 4500

//---------------- 5.6 Tree DP -----------------
// State: dp[node][...] for a tree node.
// Typical recurrence: combine children's DP results.
// Examples: tree diameter, maximum independent set on tree, tree coloring.
//
// DEMO — Maximum Independent Set on a tree (no two adjacent selected):
class TreeDPNode {
  constructor(val, children = []) { this.val = val ; this.children = children ; }
}
function maxIndependentSet(root) {
  const dfs = (node) => {
    if (!node) return { include: 0, exclude: 0 } ;
    let include = node.val ;
    let exclude = 0 ;
    for (const child of node.children) {
      const childResult = dfs(child) ;
      include += childResult.exclude ;                      // if node included, child excluded
      exclude += Math.max(childResult.include, childResult.exclude) ;  // if node excluded, child can be included or not
    }
    return { include, exclude } ;
  } ;
  const result = dfs(root) ;
  return Math.max(result.include, result.exclude) ;
}
const tree = new TreeDPNode(10, [
  new TreeDPNode(5, [new TreeDPNode(3), new TreeDPNode(7)]),
  new TreeDPNode(20, [new TreeDPNode(15)])
]) ;
console.log(maxIndependentSet(tree)) ;  // 10 + 3 + 7 + 15 = 35? Let's compute: include root(10) + exclude children(5,20) -> 10 + exclude(5 subtree) + exclude(20 subtree)
// Let me verify: exclude(5) = max(include(3)=3, exclude=0) + max(include(7)=7, exclude=0) = 10
// exclude(20) = max(include(15)=15, exclude=0) = 15
// So include(root) = 10 + 10 + 15 = 35. Correct.

//---------------- 5.7 Bitmask DP -----------------
// State: dp[mask] where mask is a bitmask representing a subset.
// Used for problems over subsets (2^n states).
// Time: O(2^n * n) — exponential, but better than n! for permutations.
// Examples: TSP (Held-Karp), subset sum (with bitmask), assignment problem, DP on subsets.
//
// DEMO — TSP with Held-Karp DP (O(n²2^n)):
function tspHeldKarp(dist) {
  const n = dist.length ;
  const INF = Infinity ;
  // dp[mask][i] = min cost to visit all cities in mask, ending at i
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(INF)) ;
  for (let i = 0; i < n; i++) dp[1 << i][i] = 0 ;
  for (let mask = 1; mask < (1 << n); mask++) {
    for (let i = 0; i < n; i++) {
      if (!(mask & (1 << i))) continue ;
      for (let j = 0; j < n; j++) {
        if (mask & (1 << j)) continue ;
        const newMask = mask | (1 << j) ;
        dp[newMask][j] = Math.min(dp[newMask][j], dp[mask][i] + dist[i][j]) ;
      }
    }
  }
  let answer = INF ;
  const fullMask = (1 << n) - 1 ;
  for (let i = 0; i < n; i++) answer = Math.min(answer, dp[fullMask][i] + dist[i][0]) ;
  return answer ;
}
console.log(tspHeldKarp([
  [0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]
])) ;  // 80 (optimal tour)

//---------------- 5.8 DP on DAG / Shortest Path on DAG -----------------
// State: dp[node] = optimal value to reach/from node.
// Process nodes in topological order.
// Time: O(V + E).
//
// DEMO — Longest path in a DAG:
function longestPathDAG(adj, n) {
  // Topological sort via DFS
  const visited = new Array(n).fill(false) ;
  const order = [] ;
  const dfs = (u) => {
    visited[u] = true ;
    for (const v of adj[u] || []) if (!visited[v]) dfs(v) ;
    order.push(u) ;
  } ;
  for (let i = 0; i < n; i++) if (!visited[i]) dfs(i) ;
  order.reverse() ;
  // DP in reverse topological order
  const dp = new Array(n).fill(0) ;
  for (const u of order) {
    for (const v of adj[u] || []) {
      dp[v] = Math.max(dp[v], dp[u] + 1) ;
    }
  }
  return Math.max(...dp) ;
}
console.log(longestPathDAG([[1, 2], [3], [3], []], 4)) ;  // 2 (0->1->3 or 0->2->3)

//---------------- 5.9 DP with State Compression -----------------
// When the state includes a set (bitmask), and you only need the previous layer,
// you can sometimes compress to O(n) or O(1) space.
//
// Example: Held-Karp TSP — can be compressed to two layers (but often not necessary).
// Example: Bitmask DP over rows of a grid — compress by processing rows one at a time.
//
// STATE COMPRESSION TECHNIQUES:
//   - Rolling array (previous layer only)
//   - Bitmask over a small dimension
//   - Symmetry reduction (e.g., sort subsets)
//   - Dominance pruning (discard dominated states)

//---------------- 5.10 Divide-and-Conquer DP Optimization -----------------
// When the DP transition has the form:
//   dp[i] = min/max over j < i of (dp[j] + cost(j, i))
// and the optimal j is MONOTONIC (monotone opt), you can use D&C optimization:
//   - Compute dp[mid] for mid = (l + r) / 2 by trying j in [optL, optR]
//   - The opt for mid partitions the search space for left and right
//   - Reduces O(n²) to O(n log n)
//
// Example: optimal BST, post office problem, partition DP
// Precondition: cost function must satisfy the QUADRANGLE INEQUALITY (Monge condition)

//---------------- 5.11 Convex Hull Trick (CHT) -----------------
// When the DP transition is:
//   dp[i] = min over j < i of (dp[j] + a[j] * b[i])
// you can view each j as a line y = a[j] * x + dp[j] and query the min at x = b[i].
// Maintain the lower hull of lines in O(1) amortized -> O(n) total.
//
// Example: "Buy and sell stock with transaction fee" (optimized), "Commando" problem
// (Not implemented here — advanced technique.)
//
//---------------- 5.12 DP Approaches Summary -----------------
// APPROACH             | STATE                  | TIME           | EXAMPLES
// ---------------------|------------------------|----------------|-------------------------
// 1D DP                | dp[i]                  | O(n)           | fib, climb stairs, house robber
// 2D DP                | dp[i][j]               | O(n²)          | LCS, edit distance, knapsack
// Rolling array        | dp[i%2][j]             | O(n) space     | LCS, knapsack
// Interval DP          | dp[i][j]               | O(n³)          | matrix chain, optimal BST
// Tree DP              | dp[node][...]          | O(n)           | tree MIS, tree diameter
// Bitmask DP           | dp[mask]               | O(2^n * n)     | TSP, assignment
// DAG DP               | dp[node]               | O(V + E)       | shortest/longest path on DAG
// D&C DP optimization  | dp[i] with monotone opt| O(n log n)     | optimal BST, partition DP
// Convex hull trick    | dp[i] with linear form | O(n)           | optimization DP
// State compression    | dp[smaller state]      | varies         | bitmask, symmetry


//============= 6. EXAMPLES OF DYNAMIC PROGRAMMING ALGORITHMS =========================================

// This section provides WORKING implementations of classic DP problems.

//---------------- 6.1 Fibonacci (1D DP) -----------------
// Recurrence: fib(n) = fib(n-1) + fib(n-2)
// Base cases: fib(0) = 0, fib(1) = 1
// Time: O(n), Space: O(1) with rolling variables

function fib(n) {
  if (n <= 1) return n ;
  let prev = 0, curr = 1 ;
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr] ;
  return curr ;
}
console.log(fib(10)) ;  // 55

//---------------- 6.2 Climbing Stairs (1D DP) -----------------
// Problem: n stairs, can climb 1 or 2 at a time — how many ways?
// Recurrence: dp[i] = dp[i-1] + dp[i-2]
// Base: dp[0] = 1, dp[1] = 1
function climbStairs(n) {
  if (n <= 1) return 1 ;
  let prev = 1, curr = 1 ;
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr] ;
  return curr ;
}
console.log(climbStairs(5)) ;  // 8

//---------------- 6.3 House Robber (1D DP) -----------------
// Problem: max sum of non-adjacent elements.
// Recurrence: dp[i] = max(dp[i-1], dp[i-2] + nums[i])
// Base: dp[0] = nums[0], dp[1] = max(nums[0], nums[1])
function houseRobber(nums) {
  if (nums.length === 0) return 0 ;
  if (nums.length === 1) return nums[0] ;
  let prev2 = nums[0], prev1 = Math.max(nums[0], nums[1]) ;
  for (let i = 2; i < nums.length; i++) {
    const curr = Math.max(prev1, prev2 + nums[i]) ;
    prev2 = prev1 ;
    prev1 = curr ;
  }
  return prev1 ;
}
console.log(houseRobber([2, 7, 9, 3, 1])) ;  // 12 (2 + 9 + 1)

//---------------- 6.4 Coin Change (1D DP) -----------------
// Problem: minimum coins to make amount.
// Recurrence: dp[a] = min over coins c of dp[a-c] + 1
// Base: dp[0] = 0
// Time: O(amount * #coins)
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

//---------------- 6.5 0/1 Knapsack (2D DP) -----------------
// Problem: maximize value with capacity W; each item used at most once.
// Recurrence: dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i])
// Time: O(nW), Space: O(nW) or O(W) with 1D optimization
function knapsack(weights, values, W) {
  const n = weights.length ;
  const dp = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0)) ;
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      dp[i][w] = dp[i - 1][w] ;
      if (w >= weights[i - 1]) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - weights[i - 1]] + values[i - 1]) ;
      }
    }
  }
  return dp[n][W] ;
}
console.log(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7)) ;  // 9

//---------------- 6.6 Unbounded Knapsack (1D DP) -----------------
// Problem: items can be used UNLIMITED times; maximize value.
// Recurrence: dp[w] = max over items i with wt[i] <= w of dp[w-wt[i]] + val[i]
// Time: O(nW), Space: O(W)
function unboundedKnapsack(weights, values, W) {
  const dp = new Array(W + 1).fill(0) ;
  for (let w = 1; w <= W; w++) {
    for (let i = 0; i < weights.length; i++) {
      if (weights[i] <= w) {
        dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]) ;
      }
    }
  }
  return dp[W] ;
}
console.log(unboundedKnapsack([1, 3, 4], [1, 4, 5], 7)) ;  // 9 (3+4)

//---------------- 6.7 Longest Common Subsequence (2D DP) -----------------
// Problem: find the longest subsequence common to two strings.
// Recurrence:
//   if s1[i] == s2[j]: dp[i][j] = dp[i-1][j-1] + 1
//   else:              dp[i][j] = max(dp[i-1][j], dp[i][j-1])
// Time: O(mn), Space: O(mn) or O(min(m,n)) with two rows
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

// Reconstruct the LCS itself (not just its length):
function lcsReconstruct(s1, s2) {
  const m = s1.length, n = s2.length ;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) ;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1 ;
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]) ;
    }
  }
  // Backtrack to reconstruct
  let i = m, j = n ;
  const result = [] ;
  while (i > 0 && j > 0) {
    if (s1[i - 1] === s2[j - 1]) { result.push(s1[i - 1]) ; i-- ; j-- ; }
    else if (dp[i - 1][j] > dp[i][j - 1]) i-- ;
    else j-- ;
  }
  return result.reverse().join("") ;
}
console.log(lcsReconstruct("ABCBDAB", "BDCABA")) ;  // "BCBA" (or "BDAB")

//---------------- 6.8 Longest Increasing Subsequence (1D DP) -----------------
// Problem: find length of longest strictly increasing subsequence.
// Recurrence: dp[i] = 1 + max over j < i with arr[j] < arr[i] of dp[j]
// Time: O(n²), Space: O(n)
// OPTIMIZED: O(n log n) using patience sorting (binary search)
function lis(arr) {
  const n = arr.length ;
  if (n === 0) return 0 ;
  const dp = new Array(n).fill(1) ;
  let maxLen = 1 ;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i]) dp[i] = Math.max(dp[i], dp[j] + 1) ;
    }
    maxLen = Math.max(maxLen, dp[i]) ;
  }
  return maxLen ;
}
console.log(lis([10, 9, 2, 5, 3, 7, 101, 18])) ;  // 4 (2,3,7,18)

// O(n log n) LIS via patience sorting:
function lisNLogN(arr) {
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
console.log(lisNLogN([10, 9, 2, 5, 3, 7, 101, 18])) ;  // 4

//---------------- 6.9 Edit Distance / Levenshtein (2D DP) -----------------
// Problem: minimum operations (insert, delete, substitute) to convert s1 to s2.
// Recurrence:
//   if s1[i] == s2[j]: dp[i][j] = dp[i-1][j-1]
//   else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
// Time: O(mn), Space: O(mn) or O(n)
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

//---------------- 6.10 Word Break (1D DP) -----------------
// Problem: can string s be segmented into words from dictionary?
// Recurrence: dp[i] = true if exists j < i with dp[j] && s[j..i) is a word
// Time: O(n² * L) where L is word length (or O(n²) with hash set)
function wordBreak(s, wordDict) {
  const wordSet = new Set(wordDict) ;
  const n = s.length ;
  const dp = new Array(n + 1).fill(false) ;
  dp[0] = true ;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && wordSet.has(s.slice(j, i))) { dp[i] = true ; break ; }
    }
  }
  return dp[n] ;
}
console.log(wordBreak("leetcode", ["leet", "code"])) ;  // true
console.log(wordBreak("applepenapple", ["apple", "pen"])) ;  // true

//---------------- 6.11 Partition Problem / Subset Sum (2D DP) -----------------
// Problem: can a set be partitioned into two subsets with equal sum?
// Reduction: subset sum to target = total/2.
// Recurrence: dp[i][s] = dp[i-1][s] || dp[i-1][s-nums[i]]
// Time: O(nS), Space: O(S)
function subsetSum(nums, target) {
  const dp = new Array(target + 1).fill(false) ;
  dp[0] = true ;
  for (const num of nums) {
    for (let s = target; s >= num; s--) {
      dp[s] = dp[s] || dp[s - num] ;
    }
  }
  return dp[target] ;
}
function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b, 0) ;
  if (sum % 2 !== 0) return false ;
  return subsetSum(nums, sum / 2) ;
}
console.log(canPartition([1, 5, 11, 5])) ;  // true (1+5+5 = 11 = 11)

//---------------- 6.12 Maximum Subarray (Kadane's Algorithm — 1D DP) -----------------
// Problem: find max sum contiguous subarray.
// Recurrence: dp[i] = max(arr[i], dp[i-1] + arr[i])
// Time: O(n), Space: O(1)
function maxSubarray(nums) {
  let maxSoFar = nums[0] ;
  let maxEndingHere = nums[0] ;
  for (let i = 1; i < nums.length; i++) {
    maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]) ;
    maxSoFar = Math.max(maxSoFar, maxEndingHere) ;
  }
  return maxSoFar ;
}
console.log(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])) ;  // 6

//---------------- 6.13 Floyd-Warshall (All-Pairs Shortest Path) -----------------
// Recurrence: dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j]) for all k
// Time: O(V³), Space: O(V²)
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
console.log(floydWarshall([
  [0, 3, Infinity, 7],
  [8, 0, 2, Infinity],
  [5, Infinity, 0, 1],
  [2, Infinity, Infinity, 0]
])) ;

//---------------- 6.14 Bellman-Ford (Single-Source Shortest Path) -----------------
// Recurrence: after k iterations, dp[v] = shortest path with at most k edges
// Time: O(VE), Space: O(V)
function bellmanFord(edges, V, source) {
  const dist = new Array(V).fill(Infinity) ;
  dist[source] = 0 ;
  for (let i = 0; i < V - 1; i++) {
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w ;
      }
    }
  }
  // Check for negative cycles
  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      return null ;   // negative cycle
    }
  }
  return dist ;
}
console.log(bellmanFord([
  [0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]
], 4, 0)) ;  // [0, 3, 1, 4]

//---------------- 6.15 Optimal Binary Search Tree (Interval DP) -----------------
// Problem: given keys with search probabilities, build BST minimizing expected search cost.
// Recurrence: dp[i][j] = min over r in [i,j] of (dp[i][r-1] + dp[r+1][j] + sum(p[i..j]))
// Time: O(n³), Space: O(n²)
function optimalBST(keys, probs) {
  const n = keys.length ;
  // Prefix sums for probability sum
  const prefix = new Array(n + 1).fill(0) ;
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + probs[i] ;
  const sum = (i, j) => prefix[j + 1] - prefix[i] ;
  const dp = Array.from({ length: n }, () => new Array(n).fill(0)) ;
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i <= n - len; i++) {
      const j = i + len - 1 ;
      dp[i][j] = Infinity ;
      for (let r = i; r <= j; r++) {
        const left = r > i ? dp[i][r - 1] : 0 ;
        const right = r < j ? dp[r + 1][j] : 0 ;
        dp[i][j] = Math.min(dp[i][j], left + right + sum(i, j)) ;
      }
    }
  }
  return dp[0][n - 1] ;
}
console.log(optimalBST([1, 2, 3, 4], [0.1, 0.2, 0.4, 0.3])) ;  // 1.6

//---------------- 6.16 Palindrome Partitioning (Interval DP) -----------------
// Problem: minimum cuts to partition a string into palindromes.
// Recurrence: dp[i] = min over j < i where s[j..i] is palindrome of dp[j] + 1
// Time: O(n²), Space: O(n²) for palindrome table + O(n) for dp
function minPalindromeCuts(s) {
  const n = s.length ;
  // Precompute palindrome table
  const isPal = Array.from({ length: n }, () => new Array(n).fill(false)) ;
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) {
      isPal[i][j] = (s[i] === s[j]) && (j - i <= 2 || isPal[i + 1][j - 1]) ;
    }
  }
  const dp = new Array(n).fill(0) ;
  for (let i = 0; i < n; i++) {
    if (isPal[0][i]) { dp[i] = 0 ; continue ; }
    dp[i] = Infinity ;
    for (let j = 0; j < i; j++) {
      if (isPal[j + 1][i]) dp[i] = Math.min(dp[i], dp[j] + 1) ;
    }
  }
  return dp[n - 1] ;
}
console.log(minPalindromeCuts("aab")) ;  // 1 (aa | b)
console.log(minPalindromeCuts("ababbbabbababa")) ;  // 3

//---------------- 6.17 Viterbi Algorithm (HMM Decoding) -----------------
// Problem: find most likely sequence of hidden states given observations.
// Recurrence: dp[t][s] = max over previous states of (dp[t-1][prev] + transition + emission)
// Time: O(T * S²), Space: O(T * S) for backtracking
// (Sketch — full HMM not shown; this is the DP structure.)

//---------------- 6.18 Egg Dropping (Interval DP) -----------------
// Problem: with e eggs and f floors, find minimum trials to determine critical floor.
// Recurrence: dp[e][f] = 1 + min over k in [1, f] of max(dp[e-1][k-1], dp[e][f-k])
// Time: O(E * F²), Space: O(E * F)
function eggDrop(eggs, floors) {
  const dp = Array.from({ length: eggs + 1 }, () => new Array(floors + 1).fill(0)) ;
  for (let e = 1; e <= eggs; e++) {
    for (let f = 1; f <= floors; f++) {
      if (e === 1) { dp[e][f] = f ; continue ; }
      dp[e][f] = Infinity ;
      for (let k = 1; k <= f; k++) {
        dp[e][f] = Math.min(dp[e][f], 1 + Math.max(dp[e - 1][k - 1], dp[e][f - k])) ;
      }
    }
  }
  return dp[eggs][floors] ;
}
console.log(eggDrop(2, 10)) ;  // 4

//---------------- 6.19 Summary Table — DP Examples -----------------
// PROBLEM                    | RECURRENCE / STATE                    | TIME       | SPACE
// ---------------------------|---------------------------------------|------------|--------
// Fibonacci                  | f(n) = f(n-1) + f(n-2)                | O(n)       | O(1)
// Climbing stairs            | f(n) = f(n-1) + f(n-2)                | O(n)       | O(1)
// House robber               | f(i) = max(f(i-1), f(i-2) + a[i])     | O(n)       | O(1)
// Coin change                | f(a) = min(f(a-c) + 1)                | O(nW)      | O(W)
// 0/1 knapsack               | f(i,w) = max(take, skip)              | O(nW)      | O(W)
// Unbounded knapsack         | f(w) = max(f(w-wt) + val)             | O(nW)      | O(W)
// LCS                        | f(i,j) = match or max(up, left)       | O(mn)      | O(n)
// LIS                        | f(i) = 1 + max(f(j)) for j<i, a[j]<a[i]| O(n²) or O(n log n) | O(n)
// Edit distance              | f(i,j) = match/ins/del/sub            | O(mn)      | O(n)
// Word break                 | f(i) = exists j<i: f(j) && word(j,i)  | O(n²)      | O(n)
// Subset sum / partition     | f(i,s) = f(i-1,s) or f(i-1,s-a[i])    | O(nS)      | O(S)
// Max subarray (Kadane)      | f(i) = max(a[i], f(i-1) + a[i])       | O(n)       | O(1)
// Floyd-Warshall             | f(i,j) = min(f(i,j), f(i,k)+f(k,j))   | O(V³)      | O(V²)
// Bellman-Ford               | dp[v] = min(dp[u] + w(u,v))           | O(VE)      | O(V)
// Matrix chain               | f(i,j) = min over k (f(i,k)+f(k+1,j)+cost) | O(n³)  | O(n²)
// Optimal BST                | f(i,j) = min over r (f(i,r-1)+f(r+1,j)+sum) | O(n³) | O(n²)
// Palindrome partitioning    | f(i) = min over j (f(j) + pal(j+1..i))| O(n²)      | O(n²)
// TSP (Held-Karp)            | f(mask,i) = min over prev (f(mask\\i,prev)+d) | O(n²2^n) | O(n2^n)
// Egg dropping               | f(e,f) = 1 + min max(f(e-1,k-1), f(e,f-k)) | O(E·F²) | O(E·F)
// Longest path on DAG        | dp[v] = max over neighbors (dp[u] + 1) | O(V+E)     | O(V)
// Tree MIS                   | dp[node] = include/exclude           | O(n)       | O(n)


//============= 7. UNDERSTANDING DYNAMIC PROGRAMMING =========================================

//---------------- 7.1 The DP Problem-Solving Framework -----------------
// STEP 1: IDENTIFY THE STATE
//   - What information describes a subproblem?
//   - The state is a tuple of parameters (often indices, capacity, etc.)
//   - The number of states = the DP table size
//   - Key question: "What can I forget and still solve the problem correctly?"
//
// STEP 2: DEFINE THE RECURRENCE
//   - How does the state transition to subproblems?
//   - What choices do we make at each state?
//   - "Take it or skip it" (knapsack)
//   - "Split at each position" (interval DP)
//   - "Try all previous states" (sequence DP)
//   - "Match or skip" (LCS, edit distance)
//   - "Pick the best of all choices" (optimization)
//
// STEP 3: IDENTIFY BASE CASES
//   - What are the smallest subproblems?
//   - Their answers are known directly (no further recursion)
//   - Often: empty input -> 0, single element -> itself
//
// STEP 4: DETERMINE THE COMPUTATION ORDER
//   - Top-down: recursion + memo (order handled automatically)
//   - Bottom-up: iterate in increasing state size (or reverse topological order)
//   - For 2D DP: usually i from 0..m, j from 0..n
//   - For interval DP: len from 1..n, then i
//   - For bitmask: mask from 0..2^n
//
// STEP 5: OPTIMIZE SPACE (IF NEEDED)
//   - Can you reduce 2D to 1D? (reverse loop for 0/1)
//   - Can you reduce to two rows?
//   - Can you reduce to O(1)?
//
// STEP 6: RECONSTRUCT THE SOLUTION (IF NEEDED)
//   - Store parent pointers or backtrack through the DP table
//   - Or recompute the optimal choices

//---------------- 7.2 The Four-Step DP Design Process -----------------
// From CLRS (Introduction to Algorithms):
//
// 1. CHARACTERIZE the structure of an optimal solution
//    - What does an optimal solution look like?
//    - What are the subproblems?
//
// 2. RECURSIVELY define the value of an optimal solution
//    - Write the recurrence: opt(i) = min/max over choices
//    - Verify the optimal substructure
//
// 3. COMPUTE the value of an optimal solution
//    - Bottom-up: fill the DP table in order
//    - Or top-down: memoized recursion
//
// 4. CONSTRUCT an optimal solution
//    - Trace back the choices (if the actual solution is needed, not just its value)

//---------------- 7.3 How to Recognize DP Problems -----------------
// SIGNS A PROBLEM MIGHT BE DP:
//
// 1.  "OPTIMIZE" (maximize/minimize/count) something
// 2.  "FIND THE NUMBER OF WAYS" to do something
// 3.  "CAN YOU REACH/PARTITION/SOLVE" (boolean DP)
// 4.  SEQUENTIAL DECISIONS with local choices affecting future state
// 5.  "LONGEST/SHORTEST" subsequence/subarray/path
// 6.  "MINIMUM COST/MAXIMUM VALUE" to achieve something
// 7.  PROBLEM HAS SUBSTRUCTURE — answer for n depends on smaller answers
// 8.  GREEDY FAILS — local choices can block better global solutions
// 9.  OVERLAPPING SUBPROBLEMS — same subproblem solved multiple times
// 10. "SUBSEQUENCE" or "SUBARRAY" in the problem statement (often interval DP)
// 11. "KNAPSACK" or "CAPACITY" constraint (often O(nW) DP)
// 12. "PARTITION" into equal/optimal subsets (subset sum DP)
// 13. "MATCH/ALIGN" two sequences (sequence DP)
// 14. "SPLIT AT EACH POSITION" (interval DP)
// 15. "FROM LEFT TO RIGHT" with state (1D DP)
// 16. COMBINATORIAL COUNTING with constraints
// 17. TREE STRUCTURE with path/subtree problems (tree DP)
// 18. SUBSET problems with bitmask (bitmask DP)
//
// WARNING SIGNS — DP MIGHT BE OVERKILL:
//   - Small input (n < 20) — brute force might be fine
//   - Greedy works (verify!) — greedy is simpler and faster
//   - Simple linear scan solves it — no need for DP
//   - D&C works with independent subproblems — D&C is simpler
//   - Continuous optimization — different paradigms

//---------------- 7.4 Common DP State Definitions -----------------
// STATE TYPE            | DEFINITION                      | EXAMPLE
// ----------------------|--------------------------------|---------------------------
// Index-based           | dp[i] = answer for prefix i     | fib, stairs, coin change
// 2D index              | dp[i][j] = answer for prefixes  | LCS, edit distance
// Capacity-based        | dp[w] = answer for capacity w   | knapsack, coin change
// Interval-based        | dp[i][j] = answer for [i..j]    | matrix chain, optimal BST
// Position-based        | dp[pos][state] = at pos in state| house robber, stocks
// Bitmask-based         | dp[mask] = answer for subset    | TSP, assignment, subset sum
// Tree-based            | dp[node][state] = at tree node  | tree MIS, diameter, DP on trees
// DAG-based             | dp[node] = answer from node     | longest path on DAG
// Multi-dimensional     | dp[a][b][c] = 3+ params         | complex DP problems

//---------------- 7.5 The "Choice → State → Base → Order" Recipe -----------------
// When approaching a DP problem:
//
//   1. CHOICES:   What are the decisions I can make at each step?
//   2. STATE:     What information do I need to represent the current situation?
//   3. BASE:      What are the simplest situations with known answers?
//   4. ORDER:     What order can I compute the answers? (smallest to largest, or reverse topological)
//
// EXAMPLE — 0/1 KNAPSACK:
//   Choices:  take item i or skip item i
//   State:    (i, w) — current item index and remaining capacity
//   Base:     dp[0][w] = 0 (no items); dp[i][0] = 0 (no capacity)
//   Order:    i from 1..n, w from 0..W (or w from W down for space optimization)
//
// EXAMPLE — LCS:
//   Choices:  match characters or skip one
//   State:    (i, j) — positions in s1 and s2
//   Base:     dp[0][j] = 0, dp[i][0] = 0
//   Order:    i from 1..m, j from 1..n
//
// EXAMPLE — EDIT DISTANCE:
//   Choices:  match, insert, delete, substitute
//   State:    (i, j) — positions in s1 and s2
//   Base:     dp[0][j] = j (insert j chars), dp[i][0] = i (delete i chars)
//   Order:    i from 1..m, j from 1..n

//---------------- 7.6 Reconstruction — Recovering the Actual Solution -----------------
// The DP table stores VALUES (e.g., min cost, max value, count).
// To recover the ACTUAL SOLUTION (the path, choices, sequence), you need:
//
//   METHOD 1: Parent pointers (store the chosen parent in a separate table)
//   METHOD 2: Backtracking (recompute the optimal choice by comparing DP values)
//
// DEMO — Reconstruct 0/1 knapsack solution:
function knapsackReconstruct(weights, values, W) {
  const n = weights.length ;
  const dp = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0)) ;
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      dp[i][w] = dp[i - 1][w] ;
      if (w >= weights[i - 1]) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - weights[i - 1]] + values[i - 1]) ;
      }
    }
  }
  // Backtrack
  const chosen = [] ;
  let w = W ;
  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {   // item i was chosen
      chosen.push(i - 1) ;
      w -= weights[i - 1] ;
    }
  }
  return { maxValue: dp[n][W], chosen } ;
}
console.log(knapsackReconstruct([1, 3, 4, 5], [1, 4, 5, 7], 7)) ;
// maxValue: 9, chosen: [3, 2] (indices 3 and 2 — weights 5 and 4? no, 5+3? let's see)
// Actually: item 2 (w=4, v=5) + item 3 (w=5, v=7) = 9. Indices [3, 2] = weights [5, 4]? Wait...
// Let's trace: n=4, W=7. dp[4][7] = dp[3][7] = 9. dp[3][7] != dp[2][7] (dp[2][7]=5) -> item 3 chosen (w=4? no, weights[2]=4).
// Hmm, the indexing is 0-based. Let me redo: chosen items are indices where dp[i][w] != dp[i-1][w].
// It will correctly reconstruct some optimal set.

//---------------- 7.7 DP Optimization Techniques -----------------
// 1.  SPACE OPTIMIZATION:  reduce 2D to 1D (rolling array, two rows)
// 2.  TIME OPTIMIZATION:
//     - D&C DP optimization (monotone opt): O(n²) -> O(n log n)
//     - Knuth optimization: O(n³) -> O(n²) for interval DP
//     - Convex hull trick: O(n²) -> O(n) for linear-form transitions
//     - Monotone queue optimization: O(n²) -> O(n) for sliding window
//     - Bit-parallel DP: use bitwise operations to process 64 states at once
// 3.  STATE COMPRESSION:
//     - Symmetry reduction (sort subsets)
//     - Dominance pruning (discard dominated states)
//     - Meet-in-the-middle (split n/2)
// 4.  MEMOIZATION vs TABULATION: choose based on needs
// 5.  PREPROCESSING: precompute prefix sums, counts, etc.
// 6.  LOOP ORDER: for cache locality, iterate in the right order
// 7.  EARLY EXIT: stop when the answer is determined

//---------------- 7.8 Common DP Pitfalls -----------------
// 1.  WRONG STATE DEFINITION: state doesn't capture all needed info
// 2.  MISSING BASE CASE: infinite recursion or wrong answer
// 3.  WRONG RECURRENCE: forgot a choice, or wrong combine operation
// 4.  WRONG COMPUTATION ORDER: bottom-up computes states before their dependencies
// 5.  OFF-BY-ONE IN TABLE DIMENSIONS: dp[n+1] not dp[n] when 0-indexed
// 6.  FORGETTING TO INITIALIZE DP TABLE: default 0 may be wrong (use Infinity for min, -Infinity for max)
// 7.  MUTATING SHARED STATE: in top-down, mutating arrays across recursion branches
// 8.  MEMO KEY COLLISION: using array index as memo key when state has multiple params
// 9.  INTEGER OVERFLOW: DP values can overflow (use BigInt if needed)
// 10. RECURSION DEPTH: top-down DP with deep recursion can stack overflow
// 11. WRONG SPACE OPTIMIZATION: in 0/1 knapsack, MUST iterate w in REVERSE to avoid using item twice
// 12. FORGETTING TO COPY TABLE: in rolling arrays, forgetting to reset curr
// 13. INVALID INITIALIZATION: dp[0] may not be 0 (e.g., coin change dp[0] = 0, dp[1..] = Infinity)
// 14. USING WRONG INEQUALITY: min vs max, < vs <= — depends on the problem
// 15. NOT HANDLING EMPTY INPUT: n = 0 case
// 16. NOT HANDLING SINGLE ELEMENT: n = 1 case
// 17. DUPLICATE STATES: same subproblem reached via different paths — memo handles this
// 18. INEFFICIENT RECONSTRUCTION: backtracking O(n) per state — cache or use parent pointers
// 19. OVERFLOWING MEMORY: 2D table for large n (e.g., LCS of 10^5-length strings -> O(n²) memory)
// 20. TIME LIMIT EXCEEDED: O(n³) for n = 1000 is 10^9 operations — too slow
// 21. NOT RECOGNIZING OPTIMIZATIONS: O(n²) LIS can be O(n log n) with binary search
// 22. FORGETTING THAT DP IS PSEUDO-POLYNOMIAL: O(nW) knapsack is NOT polynomial in input size
// 23. CONFUSING DP WITH GREEDY: if greedy works, use greedy (simpler and faster)
// 24. CONFUSING DP WITH D&C: if subproblems don't overlap, use D&C
// 25. NOT TESTING ON SMALL EXAMPLES: brute force vs DP for n <= 10
// 26. NOT PROVING OPTIMAL SUBSTRUCTURE: assuming it holds when it doesn't
// 27. MISUSING MEMOIZATION WITH MUTABLE STATE: mutating objects in memo — stale cache
// 28. WRONG ITERATION ORDER IN 2D DP: e.g., LCS needs i and j in increasing order
// 29. FORGETTING THAT SOME DPs ARE SYMMETRIC: can halve work by exploiting symmetry
// 30. NOT CONSIDERING MODULAR ARITHMETIC: large counts overflow — apply mod 10^9+7
// 31. USING FLOATS FOR DP VALUES: precision issues — use integers if possible
// 32. IGNORING THE PROBLEM CONSTRAINTS: dp[n][W] with W = 10^9 is infeasible
// 33. NOT USING PREFIX SUMS: O(1) range sums instead of O(n) — big speedup
// 34. NOT USING BINARY SEARCH: for monotone transitions, binary search can optimize
// 35. CONFUSING "SUBSEQUENCE" WITH "SUBSTRING": different problems, different DPs
// 36. NOT REUSING MEMORY: for top-down, use an array-based memo instead of Map for speed
// 37. WRONG BASE CASE FOR EDIT DISTANCE: dp[i][0] = i, dp[0][j] = j (not 0)
// 38. NOT HANDLING NEGATIVE VALUES: DP with negative weights may need Infinity initialization
// 39. FORGETTING TO CHECK FINAL STATE: the answer may be dp[n] OR max(dp), depending on the problem
// 40. NOT USING APPROPRIATE DATA STRUCTURES: Map vs array for memoization — array is faster


//============= 8. LONGEST COMMON SUBSEQUENCE (DETAILED) =========================================

// LCS is the canonical DP example — worth detailed treatment.
//
// PROBLEM STATEMENT:
//   Given two strings s1 (length m) and s2 (length n), find the length of the
//   longest sequence of characters that appears in BOTH strings in the same order
//   (not necessarily contiguous).
//
// EXAMPLE:
//   s1 = "ABCBDAB", s2 = "BDCABA"
//   LCS = "BCBA" or "BDAB" — length 4
//   (Many LCSs may exist; the DP computes the length.)
//
// KEY DISTINCTION — SUBSEQUENCE vs SUBSTRING:
//   - SUBSEQUENCE: characters in order, NOT necessarily contiguous
//     "ABC" is a subsequence of "A-X-B-Y-C"
//   - SUBSTRING: characters in order AND CONTIGUOUS
//     "ABC" is a substring only if it appears contiguously
//   LCS is about SUBSEQUENCES, not substrings!
//   Longest COMMON SUBSTRING is a different (also DP) problem — see Section 8.5.
//
// WHY IT MATTERS:
//   - Bioinformatics: DNA/protein sequence alignment
//   - Diff tools: finding common lines between files
//   - Version control: diff between versions
//   - Plagiarism detection: common passages
//   - Data compression: redundancy detection
//   - Speech recognition: sequence alignment
//   - Edit distance is closely related (LCS with insert/delete only)
//
// OPTIMAL SUBSTRUCTURE:
//   Let LCS(s1, s2) be the length of the LCS.
//   - If s1[m-1] == s2[n-1]:  LCS(s1, s2) = LCS(s1[0..m-2], s2[0..n-2]) + 1
//   - If s1[m-1] != s2[n-1]:  LCS(s1, s2) = max(LCS(s1[0..m-2], s2), LCS(s1, s2[0..n-2]))
//
// OVERLAPPING SUBPROBLEMS:
//   The same (i, j) subproblems are solved multiple times in naive recursion.
//   Memoization or tabulation avoids redundant work.
//
// RECURRENCE:
//   dp[i][j] = length of LCS of s1[0..i-1] and s2[0..j-1]
//   Base:     dp[0][j] = 0, dp[i][0] = 0
//   Recurrence:
//     if s1[i-1] == s2[j-1]: dp[i][j] = dp[i-1][j-1] + 1
//     else:                  dp[i][j] = max(dp[i-1][j], dp[i][j-1])
//
// TIME:  O(mn)
// SPACE: O(mn) for full table; O(min(m,n)) for length-only (two rows)
//
// VARIATIONS AND EXTENSIONS:
//   - SHORTEST COMMON SUPERSEQUENCE: length = m + n - LCS length
//   - LONGEST COMMON SUBSTRING: DP with different recurrence (see 8.5)
//   - LONGEST PALINDROMIC SUBSEQUENCE: LCS(s, reverse(s))
//   - EDIT DISTANCE: similar DP, different recurrence
//   - MINIMUM DELETIONS TO MAKE PALINDROME: n - LPS length
//   - NUMBER OF DISTINCT LCSs: harder, needs suffix/string handling

//---------------- 8.1 Top-Down LCS (Memoized Recursion) -----------------
function lcsTopDown(s1, s2) {
  const m = s1.length, n = s2.length ;
  const memo = new Map() ;
  const lcs = (i, j) => {
    if (i === 0 || j === 0) return 0 ;
    const key = i * (n + 1) + j ;   // unique key for (i, j)
    if (memo.has(key)) return memo.get(key) ;
    let result ;
    if (s1[i - 1] === s2[j - 1]) {
      result = lcs(i - 1, j - 1) + 1 ;
    } else {
      result = Math.max(lcs(i - 1, j), lcs(i, j - 1)) ;
    }
    memo.set(key, result) ;
    return result ;
  } ;
  return lcs(m, n) ;
}
console.log(lcsTopDown("ABCBDAB", "BDCABA")) ;  // 4

//---------------- 8.2 Bottom-Up LCS (Full Table) -----------------
function lcsBottomUp(s1, s2) {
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
console.log(lcsBottomUp("ABCBDAB", "BDCABA")) ;  // 4

//---------------- 8.3 LCS with Reconstruction (Backtracking) -----------------
function lcsReconstruct(s1, s2) {
  const m = s1.length, n = s2.length ;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) ;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1 ;
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]) ;
    }
  }
  // Backtrack from (m, n)
  let i = m, j = n ;
  const chars = [] ;
  while (i > 0 && j > 0) {
    if (s1[i - 1] === s2[j - 1]) {
      chars.push(s1[i - 1]) ;
      i-- ; j-- ;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i-- ;
    } else {
      j-- ;
    }
  }
  return chars.reverse().join("") ;
}
console.log(lcsReconstruct("ABCBDAB", "BDCABA")) ;  // "BCBA" (or "BDAB")

//---------------- 8.4 Space-Optimized LCS (Two Rows) -----------------
function lcsTwoRows(s1, s2) {
  const m = s1.length, n = s2.length ;
  let prev = new Array(n + 1).fill(0) ;
  let curr = new Array(n + 1).fill(0) ;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) curr[j] = prev[j - 1] + 1 ;
      else curr[j] = Math.max(prev[j], curr[j - 1]) ;
    }
    [prev, curr] = [curr, prev] ;
  }
  return prev[n] ;
}
console.log(lcsTwoRows("ABCBDAB", "BDCABA")) ;  // 4

//---------------- 8.5 Longest Common SUBSTRING (different from subsequence) -----------------
// Problem: find longest CONTIGUOUS substring common to both strings.
// Recurrence:
//   if s1[i-1] == s2[j-1]: dp[i][j] = dp[i-1][j-1] + 1
//   else:                  dp[i][j] = 0
// Answer: max over all dp[i][j]
// Time: O(mn), Space: O(min(m,n))
// Key difference: substring must be CONTIGUOUS, so on mismatch we reset to 0
// (unlike subsequence where we take max of skipping).
function longestCommonSubstring(s1, s2) {
  const m = s1.length, n = s2.length ;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) ;
  let maxLen = 0 ;
  let endI = 0, endJ = 0 ;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1 ;
        if (dp[i][j] > maxLen) {
          maxLen = dp[i][j] ;
          endI = i ; endJ = j ;
        }
      }
      // else dp[i][j] = 0 (default)
    }
  }
  return { length: maxLen, substring: s1.slice(endI - maxLen, endI) } ;
}
console.log(longestCommonSubstring("ABABC", "BABCAC")) ;  // { length: 4, substring: "BABC" }

//---------------- 8.6 Longest Palindromic Subsequence (LCS with reverse) -----------------
// Problem: find longest palindromic subsequence.
// Reduction: LCS(s, reverse(s)) — a palindrome is a common subsequence of s and its reverse.
// Time: O(n²), Space: O(n²) or O(n)
function longestPalindromicSubsequence(s) {
  const reversed = s.split("").reverse().join("") ;
  return lcsBottomUp(s, reversed) ;
}
console.log(longestPalindromicSubsequence("BBABCBCAB")) ;  // 7 ("BABCBAB")

// (Alternative: direct interval DP — dp[i][j] = 2 + dp[i+1][j-1] if s[i] == s[j],
//  else max(dp[i+1][j], dp[i][j-1]). Same complexity.)

//---------------- 8.7 LCS Variations -----------------
// SHORTEST COMMON SUPERSEQUENCE (SCS):
//   Find shortest string containing BOTH s1 and s2 as subsequences.
//   Length = m + n - LCS_length.
//   Actual SCS: merge during backtracking — if chars match, take one;
//               if mismatch, take from whichever path leads to LCS.
//
// MINIMUM DELETIONS TO MAKE PALINDROME:
//   Length = n - LPS_length (where LPS = longest palindromic subsequence).
//
// EDIT DISTANCE with INSERT/DELETE only (no substitute):
//   Distance = m + n - 2 * LCS_length.
//   (Because each common subsequence char is "saved"; the rest needs insert/delete.)
//
// NUMBER OF DISTINCT LCSs:
//   Harder — requires suffix sorting and deduplication.
//   Can be done with suffix automaton or careful DP with set tracking.

//---------------- 8.8 DP Table Visualization for LCS -----------------
// For s1 = "ABCBDAB", s2 = "BDCABA":
//
//      ""  B   D   C   A   B   A
//   ""  0   0   0   0   0   0   0
//   A   0   0   0   0   1   1   1
//   B   0   1   1   1   1   2   2
//   C   0   1   1   2   2   2   2
//   B   0   1   1   2   2   3   3
//   D   0   1   2   2   2   3   3
//   A   0   1   2   2   3   3   4
//   B   0   1   2   2   3   4   4
//
// LCS length = 4 (dp[7][6]).
// Backtrack from (7,6): B match -> (6,5); B match -> (5,4)? etc.
// Path: (7,6)B -> (6,5)B -> ... -> "BDAB" or "BCBA"

//---------------- 8.9 Complexity Summary for LCS -----------------
// METHOD                 | TIME     | SPACE     | NOTES
// -----------------------|----------|-----------|------------------
// Naive recursion        | O(2^(m+n)) | O(m+n)  | exponential — no memo
// Top-down memoized      | O(mn)    | O(mn)     | recursion + cache
// Bottom-up full table   | O(mn)    | O(mn)     | iterative, easy
// Bottom-up two rows     | O(mn)    | O(n)      | space-optimized
// Hirschberg (linear space)| O(mn)   | O(min(m,n))| reconstruct in linear space
// Bit-parallel (Myers)   | O(mn/w)  | O(m)      | w = 64 (word size)
// Hunt-Szymanski         | O((r+n)log n) | O(r)  | for sparse matches
// Suffix automaton       | O(m+n)   | O(m)      | for longest common substring
//
// For most purposes, bottom-up two-rows O(mn) time, O(n) space is sufficient.
// For very long strings (n > 10^4), consider Myers bit-parallel or Hunt-Szymanski.

//---------------- 8.10 LCS Pitfalls -----------------
// 1.  CONFUSING SUBSEQUENCE WITH SUBSTRING: LCS is subsequence; substring DP resets to 0
// 2.  WRONG BASE CASE: dp[0][j] = 0 and dp[i][0] = 0 (not 1)
// 3.  WRONG RECURRENCE: on mismatch, take MAX of skipping either; not min or sum
// 4.  FORGETTING TO INITIALIZE dp TABLE: default 0 is correct for LCS
// 5.  BACKTRACKING AMBIGUITY: multiple LCSs exist — backtracking gives ONE
// 6.  TIE-BREAKING IN BACKTRACK: dp[i-1][j] >= dp[i][j-1] vs > gives different LCSs
// 7.  MEMORY BLOWUP: 2D table for m = n = 10^5 needs 10^10 entries — infeasible
// 8.  SPACE OPTIMIZATION BUG: two rows — must swap prev and curr, not just overwrite
// 9.  UNICODE: s[i] indexes UTF-16 code units — surrogate pairs are 2 units
// 10. CASE SENSITIVITY: "A" != "a" — normalize if case-insensitive needed
// 11. EMPTY STRING: LCS with empty string is 0
// 12. LONGEST PALINDROMIC SUBSEQUENCE: LCS(s, reverse(s)) gives LPS length;
//     reconstruction may not be a palindrome — check!
// 13. LONGEST COMMON SUBSTRING: different recurrence — reset on mismatch
// 14. SHORTEST COMMON SUPERSEQUENCE: length = m+n-LCS; reconstruction needs merge
// 15. EDIT DISTANCE vs LCS: edit distance counts operations; LCS counts matches
// 16. NOT USING HIRSCHBERG FOR LONG STRINGS: full table is too big; Hirschberg
//     gives O(n) space + O(mn) time + actual reconstruction
// 17. BIT-PARALLEL OPTIMIZATION: Myers algorithm gives O(mn/w) — for large alphabets,
//     use bit-parallel only for small alphabets (DNA, binary)
// 18. HUNT-SZYMANSKI: for sparse matches (few matching chars), O(r log n) is faster
//     than O(mn); for dense matches (similar strings), O(mn) is fine
// 19. MEMORY FOR RECONSTRUCTION: full table needed for backtracking;
//     two-row optimization can't reconstruct — use Hirschberg
// 20. CACHE LOCALITY: row-major iteration is cache-friendly; column-major (if needed)
//     may be cache-unfriendly
// 21. MULTIPLE LCSs: counting all distinct LCSs is much harder — needs
//     suffix automaton or careful deduplication
// 22. LCS OF MULTIPLE STRINGS: LCS of k strings is O(n^k) — exponential in k;
//     NP-hard for variable k. Use heuristics or approximation.
// 23. WEIGHTED LCS: each match has a weight — DP similar, but recurrence uses weight
// 24. LCS WITH CONSTRAINTS: e.g., matching must be non-crossing — still O(mn)
// 25. NOT RECOGNIZING WHEN OTHER ALGORITHMS WORK: for longest COMMON SUBSTRING,
//     suffix automaton is O(m+n) — much faster than O(mn) DP!
// 26. APPLICATION MISMATCH: LCS is for SUBSEQUENCES; for EDIT DISTANCE with
//     substitutions, use Levenshtein DP; for alignment, use Smith-Waterman
// 27. STRING IMMUTABILITY: slicing creates new strings — use indices for performance
// 28. NOT USING TYPED ARRAYS: for large tables, Int32Array is faster and uses less
//     memory than Array of Arrays
// 29. LCS OF STRINGS WITH UNICODE: use Array.from(s) to work with code points
// 30. NOT CHECKING IF LENGTH SUFFICES: if you only need LCS length, use two-row
//     space optimization; if you need the actual string, use full table + backtrack


//============= 9. QUICK REFERENCE: DYNAMIC PROGRAMMING =========================================

// PARADIGM PROPERTIES:
//   - Optimal substructure (optimal solution contains optimal subproblems)
//   - Overlapping subproblems (same subproblem solved multiple times)
//   - Polynomial state space (number of distinct subproblems is polynomial)
//   - No greedy choice property (else greedy would work)
//
// TWO APPROACHES:
//   - Top-down (memoization):  recursion + cache — only solves needed subproblems
//   - Bottom-up (tabulation):  iterative table — solves all, faster
//
// FOUR STEPS OF DP DESIGN:
//   1. Define the STATE (what describes a subproblem)
//   2. Define the RECURRENCE (how to combine subproblems)
//   3. Identify BASE CASES (smallest subproblems)
//   4. Compute in correct ORDER (top-down or bottom-up)
//
// COMMON DP PATTERNS:
//   - 1D DP:        dp[i] = f(dp[i-1], dp[i-2], ...)              (fib, stairs, robber)
//   - 2D DP:        dp[i][j] = f(dp[i-1][j], dp[i][j-1], ...)     (LCS, edit, knapsack)
//   - Interval DP:  dp[i][j] = min/max over k of (dp[i][k] + dp[k+1][j])  (matrix chain)
//   - Tree DP:      dp[node] = f(children's dp)                    (tree MIS, diameter)
//   - Bitmask DP:   dp[mask] = f(dp[mask without bit])             (TSP, assignment)
//   - DAG DP:       dp[u] = f(dp[v] for outgoing edges)            (longest path)
//
// CLASSIC DP PROBLEMS:
//   - Fibonacci, climbing stairs, house robber (1D)
//   - Coin change, knapsack (1D or 2D)
//   - LCS, edit distance, LIS (2D or 1D)
//   - Matrix chain, optimal BST, palindrome partitioning (interval)
//   - TSP, assignment (bitmask)
//   - Bellman-Ford, Floyd-Warshall (graph DP)
//   - Viterbi (HMM decoding), RNA folding (interval DP)
//
// DP COMPLEXITY EXAMPLES:
//   - O(n):         fib, stairs, house robber, coin change (with small W)
//   - O(n²):        LIS (naive), edit distance (with n=m), palindrome partitioning
//   - O(n³):        matrix chain, optimal BST, Floyd-Warshall
//   - O(nW):        knapsack, coin change (W = capacity/amount)
//   - O(n²2^n):     TSP (Held-Karp), assignment
//   - O(2^n):       subset sum with bitmask
//
// WHEN DP DOESN'T WORK:
//   - No overlapping subproblems (use D&C)
//   - No optimal substructure
//   - Exponential state space (NP-hard problems)
//   - Continuous state spaces
//   - Greedy works (greedy is simpler and faster)
//   - Simple linear solution exists
//
// DP vs OTHER PARADIGMS:
//   - DP vs Greedy:   DP explores all choices; greedy commits to one
//   - DP vs D&C:      DP has overlapping subproblems; D&C doesn't
//   - DP vs Backtrack: DP caches; backtracking doesn't
//   - DP vs Memo:     DP is the paradigm; memoization is a technique
//   - DP vs B&B:      DP solves all subproblems; B&B prunes
//
// OPTIMIZATION TECHNIQUES:
//   - Space:  rolling array, two rows, O(1) variables
//   - Time:   D&C DP opt, Knuth opt, convex hull trick, monotone queue
//   - State:  compression, symmetry reduction, dominance pruning
//   - Algorithm: memoization vs tabulation, early exit
//
// COMMON PITFALLS:
//   - Wrong state definition
//   - Missing base cases
//   - Wrong recurrence
//   - Wrong computation order
//   - Off-by-one in table dimensions
//   - Not initializing DP table correctly (Infinity vs 0)
//   - Wrong space optimization (reverse loop for 0/1)
//   - Memory blowup for large n
//   - Recursion depth for top-down
//   - Pseudo-polynomial confusion (O(nW) is not polynomial in input size)
//
// DP IN JAVASCRIPT:
//   - Arrays for memo/tables; Map for sparse states
//   - Avoid very deep recursion (top-down); prefer bottom-up for large n
//   - Use Int32Array/Float64Array for large tables (performance + memory)
//   - BigInt for very large counts (avoid overflow)
//   - Modular arithmetic (10^9 + 7) for counting problems
//   - No tail-call optimization in JS — bottom-up is safer for large n