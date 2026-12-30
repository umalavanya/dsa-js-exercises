//----------------------------------------------------------------------------------------------
//-------------------------- Greedy Algorithms in JavaScript -----------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// A GREEDY ALGORITHM builds a solution STEP BY STEP, at each step making the
// choice that looks BEST AT THAT MOMENT (the "locally optimal" choice) —
// without worrying about future consequences and WITHOUT reconsidering past choices.
//
// FORMAL DEFINITION:
//   A greedy algorithm constructs a solution through a sequence of choices c1, c2, ..., cn
//   where each ci is the BEST choice available given the choices c1..c_{i-1} ALREADY made.
//   Once made, a choice is NEVER undone (no backtracking).
//
// THE GREEDY STRATEGY (in one sentence):
//   "Do what looks best right now, and never look back."
//
// KEY IDEA — OPTIMAL SUBSTRUCTURE + GREEDY CHOICE PROPERTY:
//   A problem is solvable by a greedy algorithm if it has:
//   1. OPTIMAL SUBSTRUCTURE: an optimal solution contains optimal solutions to subproblems
//   2. GREEDY CHOICE PROPERTY: a locally optimal (greedy) choice is part of SOME
//      globally optimal solution — so we never need to reconsider it
//
// WHY GREEDY IS IMPORTANT:
//   - SIMPLE to design and implement (often 10–30 lines)
//   - FAST: usually O(n log n) (sorting dominates) or O(n)
//   - MEMORY-EFFICIENT: O(1) or O(n) — no huge DP tables
//   - Often the OPTIMAL solution for a surprising range of problems
//   - Foundation for many classic algorithms (Huffman, Dijkstra, Kruskal, Prim,
//     activity selection, fractional knapsack, interval scheduling)
//
// WHY GREEDY IS DANGEROUS:
//   - Greedy does NOT always work! It can produce a SUBOPTIMAL solution
//   - The same problem that is greedy-solvable with one objective may fail with another
//   - Proving greedy correctness requires an EXCHANGE ARGUMENT (non-trivial)
//   - A small change to the problem (e.g., fractional -> 0/1 knapsack) breaks greedy
//
// HISTORICAL NOTE:
//   - Greedy algorithms date back to the 1950s (Huffman 1952, Dijkstra 1956, Kruskal 1956)
//   - The term "greedy" comes from the idea of being "greedy" for immediate gain
//   - The "greedy method" as a formal paradigm was crystallized in the 1970s–80s
//
// GREEDY vs DYNAMIC PROGRAMMING:
//   - Greedy:  makes ONE choice per step, never reconsiders — O(n log n) or O(n)
//   - DP:      explores ALL choices, caches overlapping subproblems — O(n²) or worse
//   - Greedy is FASTER but works on FEWER problems
//   - DP is SLOWER but works on MORE problems
//   - If greedy works, it usually beats DP in both time and space
//
// GREEDY vs BACKTRACKING:
//   - Greedy:  one path, no undo — O(n log n)
//   - Backtracking: explores all paths with undo — exponential
//   - Greedy commits; backtracking explores
//
// GREEDY vs DIVIDE AND CONQUER:
//   - D&C: splits into INDEPENDENT subproblems, solves each, combines
//   - Greedy: makes a choice, reduces to ONE subproblem (decrease-and-conquer-like)
//   - Greedy is a form of DECREASE AND CONQUER with a greedy choice
//
// THE CENTRAL QUESTION OF THIS FILE:
//   "DOES GREEDY ALWAYS WORK?" — NO! This file shows when it works, when it fails,
//   and how to PROVE it works (or find counterexamples).


//============= 2. WHY ARE GREEDY ALGORITHMS NECESSARY =========================================

// Greedy algorithms are necessary for several reasons:
//
// 1.  SIMPLICITY:  greedy solutions are often 5–20 lines — easy to understand,
//     implement, and debug
// 2.  SPEED:  typically O(n log n) (sorting) or O(n) — faster than DP O(n²) or
//     exponential brute force / backtracking
// 3.  MEMORY:  O(1) or O(n) space — no DP tables, no recursion stack explosion
// 4.  OPTIMALITY FOR SPECIAL CASES:  many important problems (MST, shortest path,
//     Huffman coding, activity selection) have EXACT greedy solutions
// 5.  APPROXIMATION FOUNDATION:  greedy is the basis for many approximation
//     algorithms (2-approx vertex cover, O(log n)-approx set cover, MST-based TSP)
// 6.  BASELINE HEURISTIC:  greedy is the first heuristic for NP-hard problems
//     (nearest neighbor TSP, greedy set cover) — simple, fast, often decent
// 7.  REAL-TIME / STREAMING:  greedy makes online decisions with no future knowledge
//     (online caching, online scheduling, ski rental)
// 8.  BUILDING BLOCK:  greedy choices appear inside other algorithms (Kruskal,
//     Prim, Dijkstra, Huffman, topological sort, Kahn's algorithm)
//
// WHERE GREEDY IS THE OPTIMAL SOLUTION:
//   - Minimum spanning tree (Kruskal, Prim)
//   - Single-source shortest path with non-negative weights (Dijkstra)
//   - Huffman coding (optimal prefix-free codes)
//   - Activity selection / interval scheduling (earliest finish)
//   - Fractional knapsack (value/weight ratio)
//   - Interval partitioning (min rooms = max overlap)
//   - Coin change (CANONICAL coin systems only — e.g., US coins 1,5,10,25)
//   - Task scheduling with deadlines (earliest deadline)
//   - Job sequencing with profits (by deadline, max profit)
//   - Optimal merge pattern (merge two smallest)
//   - Minimum number of platforms / meeting rooms
//   - Gas station / jump game (max reach)
//   - Maximum number of non-overlapping intervals
//   - Polymorphic/Dijkstra path with lexicographic tie-breaking
//
// WHERE GREEDY FAILS (classic counterexamples):
//   - 0/1 knapsack (fractional knapsack greedy fails for 0/1)
//   - General coin change (non-canonical coin systems — e.g., {1, 3, 4} for 6)
//   - Traveling salesman (nearest neighbor is suboptimal)
//   - Graph coloring (first-fit can use more colors than optimal)
//   - Set cover (greedy is O(log n)-approx, not optimal)
//   - Vertex cover (greedy matching is 2-approx, not optimal)
//   - Longest increasing subsequence (greedy "take first smaller" fails)
//   - Maximum subarray (greedy "take positive" fails on [-2, 1, -3, 4])
//   - Optimal binary search tree (greedy "highest frequency root" fails)
//   - Matrix chain multiplication (greedy "smallest first" fails)
//
// REAL-WORLD EXAMPLES OF GREEDY:
//   - Network routing: Dijkstra's shortest path (greedy)
//   - Data compression: Huffman coding (greedy)
//   - File merging: merge smallest files first (greedy)
//   - Scheduling: earliest deadline first (EDF) in real-time OS
//   - CPU scheduling: shortest job first (greedy heuristic)
//   - Caching: LRU eviction (greedy: evict least recently used)
//   - Change making: greedy for canonical currencies (US dollar, euro)
//   - Interval scheduling: book maximum meetings (earliest finish)
//   - Network design: build cheapest spanning tree (Kruskal/Prim)
//   - Load balancing: assign to least-loaded server (greedy heuristic)
//   - Recommendation: top-k by immediate score (greedy heuristic)


//============= 3. CLASSIFICATION OF GREEDY ALGORITHMS =========================================

//---------------- 3.1 By Structure -----------------
// SINGLE-PASS GREEDY:  scan once, take/discard based on a rule
//   - Interval scheduling (sort by end, take if compatible)
//   - Gas station, jump game
//
// SORT-AND-GREED:  sort by a key, then make greedy choices in that order
//   - Activity selection (sort by finish time)
//   - Fractional knapsack (sort by value/weight ratio)
//   - Job sequencing (sort by deadline/profit)
//   - Interval partitioning (sort by start time)
//   - Task scheduling (sort by deadline)
//
// PRIORITY-QUEUE GREEDY:  repeatedly extract the best element from a priority queue
//   - Huffman coding (merge two smallest — min-heap)
//   - Optimal merge pattern (min-heap)
//   - Dijkstra's algorithm (min-heap by distance)
//   - Prim's MST (min-heap by edge weight)
//   - Kruskal's MST (sort edges + union-find)
//   - Task scheduling with cooldown (max-heap by frequency)
//   - Meeting rooms II (min-heap by end time)
//
// INCREMENTAL GREEDY:  build the solution one element at a time
//   - Kruskal's MST (add cheapest edge that doesn't form a cycle)
//   - Prim's MST (add cheapest edge from tree to outside)
//   - Dijkstra (settle nearest unvisited node)
//   - Greedy graph coloring (assign smallest available color)
//   - Greedy set cover (pick set covering most uncovered elements)
//
// EXCHANGE-BASED GREEDY:  the correctness proof uses an exchange argument
//   - Activity selection, fractional knapsack, Huffman, MST

//---------------- 3.2 By Correctness Guarantee -----------------
// OPTIMAL GREEDY:  always produces the optimal solution
//   - Kruskal, Prim, Dijkstra (non-negative weights), Huffman,
//     activity selection, fractional knapsack, interval partitioning
//
// APPROXIMATION GREEDY:  guaranteed within a factor of optimal
//   - 2-approx vertex cover (greedy maximal matching)
//   - 2-approx TSP (MST-based)
//   - O(log n)-approx set cover (greedy max-coverage)
//   - 1/2-approx max coverage (greedy)
//   - 1/2-approx max cut (random/greedy)
//
// HEURISTIC GREEDY:  no worst-case guarantee (may be arbitrarily bad)
//   - Nearest neighbor TSP
//   - Greedy graph coloring (can use up to Δ+1 colors; optimal can be 2)
//   - Greedy bin packing (first-fit, best-fit, next-fit)
//   - Greedy load balancing
//   - Greedy set cover (when not analyzed as approximation)
//   - Greedy scheduling (shortest job first — optimal for average wait, not makespan)
//
// ONLINE GREEDY:  decisions made without seeing future input
//   - Ski rental (2-competitive)
//   - Online caching (LRU is k-competitive)
//   - Online matching (greedy is 1/2-competitive)
//   - Online scheduling (list scheduling is 2-competitive for makespan)

//---------------- 3.3 By Choice Type -----------------
// EARLIEST FINISH:    activity selection, interval scheduling
// EARLIEST DEADLINE:  task scheduling, job sequencing
// SMALLEST WEIGHT:    Huffman, optimal merge, Prim (edges)
// LARGEST VALUE/RATIO: fractional knapsack
// NEAREST NODE:       Prim (MST), Dijkstra (shortest path)
// CHEAPEST EDGE:      Kruskal (MST)
// MOST COVERED:       set cover, max coverage
// LEAST LOADED:       load balancing, scheduling
// SMALLEST AVAILABLE: graph coloring
// HIGHEST FREQUENCY:  task scheduling with cooldown
// MAX REACH:          jump game, gas station

//---------------- 3.4 By Problem Domain -----------------
// SCHEDULING:       activity selection, interval partitioning, job sequencing,
//                   task scheduling with deadlines/cooldown
// GRAPH:            Kruskal, Prim (MST), Dijkstra (shortest path),
//                   greedy coloring, greedy matching
// CODING:           Huffman coding, optimal merge pattern
// KNAPSACK:         fractional knapsack (optimal greedy)
// COVERING:         set cover (approximation), vertex cover (2-approx)
// COIN CHANGE:      canonical coin systems (optimal greedy)
// STREAMING:        online caching, ski rental, online matching
// PACKING:          bin packing (heuristics)
// SCHEDULING:       interval scheduling, meeting rooms, platforms
// GAMES:            greedy heuristics for game AI (may fail optimality)

//---------------- 3.5 Summary Table of Greedy Algorithms -----------------
// PROBLEM                     | GREEDY CHOICE              | TIME       | OPTIMAL?   | NOTES
// ----------------------------|----------------------------|------------|------------|---------------------------
// Activity selection          | Earliest finish            | O(n log n) | YES        | classic; exchange proof
// Interval partitioning       | Earliest start + min-heap  | O(n log n) | YES        | min rooms = max overlap
// Fractional knapsack         | Value/weight ratio         | O(n log n) | YES        | 0/1 knapsack: NO (DP)
// Huffman coding              | Merge two smallest         | O(n log n) | YES        | min-heap; optimal prefix code
// Optimal merge pattern       | Merge two smallest         | O(n log n) | YES        | same as Huffman
// Kruskal's MST               | Cheapest non-cycle edge    | O(E log E) | YES        | sort + union-find
// Prim's MST                  | Cheapest edge to tree      | O(E log V) | YES        | min-heap + visited
// Dijkstra's shortest path    | Nearest unsettled node     | O(E log V) | YES*       | *non-negative weights only
// Job sequencing              | Highest profit + deadline  | O(n log n) | YES        | sort by profit; DSU slots
// Task scheduling (deadlines) | Earliest deadline          | O(n log n) | YES        | EDF optimal for feasibility
// Task scheduling (cooldown)  | Highest frequency          | O(n log n) | YES        | max-heap + idle slots
// Coin change (canonical)     | Largest coin first         | O(n)       | YES*       | *canonical systems only
// Coin change (general)       | Largest coin first         | O(n)       | NO         | DP needed; counterexample {1,3,4}->6
// Gas station                 | Greedy start + tank        | O(n)       | YES        | if total gas >= total cost
// Jump game                   | Max reach                  | O(n)       | YES        | track farthest reachable
// Meeting rooms               | Min-heap by end time       | O(n log n) | YES        | equals max overlap
// Min platforms               | Sort + min-heap            | O(n log n) | YES        | train platforms
// Vertex cover                | Maximal matching           | O(E)       | NO (2-approx)| greedy maximal matching
// Set cover                   | Max uncovered coverage     | O(n·m)     | NO (log n) | greedy approximation
// TSP (nearest neighbor)      | Nearest unvisited city     | O(n²)      | NO (heur)| heuristic; can be bad
// TSP (MST 2-approx)          | MST preorder               | O(n²)      | NO (2-approx)| 2× optimal
// Graph coloring (first-fit)  | Smallest available color   | O(V+E)     | NO (Δ+1)  | can be far from optimal
// Bin packing (first-fit)     | First bin that fits        | O(n²)      | NO (11/9) | first-fit decreasing better
// Load balancing (LPT)        | Longest processing time    | O(n log n) | NO (4/3)  | list scheduling 2-approx
// Online caching (LRU)        | Evict least recently used  | O(1)/op    | NO (k-comp)| k-competitive
// Ski rental                  | Rent until cost > buy      | O(1)       | NO (2-comp)| 2-competitive
//
// (*) Dijkstra is greedy and optimal for NON-NEGATIVE edge weights.
//     For negative weights, use Bellman-Ford (DP, not greedy).
//
// (*) Coin change greedy is optimal ONLY for canonical coin systems
//     (e.g., US: 1, 5, 10, 25, 50, 100). For {1, 3, 4}, greedy fails for 6.
//
// KEY OBSERVATIONS:
// - Greedy works for MANY classic problems: MST, shortest path, Huffman,
//   activity selection, fractional knapsack, interval partitioning
// - Greedy FAILS for: 0/1 knapsack, general coin change, TSP, set cover,
//   vertex cover, graph coloring, bin packing, load balancing
// - For NP-hard problems, greedy gives APPROXIMATION or HEURISTIC (not optimal)
// - For DP-solvable problems, greedy may fail (0/1 knapsack, LIS, etc.)
// - The PROOF of greedy correctness is non-trivial (exchange argument)
// - A small change to a problem (fractional -> 0/1) can break greedy
// - Greedy is often the FIRST thing to try — simple and fast; if it fails, use DP

//---------------- 3.6 How to Recognize a Greedy-Solvable Problem -----------------
// SIGNS GREEDY MIGHT WORK:
//   1.  The problem asks for a MINIMUM or MAXIMUM (optimization)
//   2.  There's a NATURAL ordering of choices (by finish time, by weight, by ratio)
//   3.  The "local best" choice has an OPTIMAL SUBSTRUCTURE
//   4.  The problem has a MATROID structure (see Section 5.4 — matroids)
//   5.  An EXCHANGE ARGUMENT seems possible: "if optimal doesn't use greedy choice,
//       we can swap to make it use the greedy choice without worsening"
//   6.  The problem is a classic greedy problem (activity selection, MST, Huffman,
//       fractional knapsack, interval scheduling)
//   7.  There's a "prefix" structure — you can commit to a choice and never look back
//
// SIGNS GREEDY MIGHT FAIL:
//   1.  The problem is 0/1 knapsack-like (indivisible items — can't take fractions)
//   2.  Choices interact in complicated ways (not just independent)
//   3.  The "local best" choice can block a better global combination
//   4.  You need to explore multiple options (suggesting DP or backtracking)
//   5.  The problem is NP-hard (TSP, set cover, vertex cover, coloring)
//   6.  The problem is a classic DP problem (LCS, edit distance, matrix chain,
//       0/1 knapsack, coin change with non-canonical coins)
//   7.  Greedy fails on small examples — always test with small counterexamples!
//
// THE GOLDEN RULE:
//   ALWAYS TEST GREEDY ON SMALL EXAMPLES (n <= 5) BEFORE COMMITTING.
//   If you find a counterexample, greedy is WRONG — use DP or backtracking.
//   If no counterexample, PROVE greedy with an exchange argument.
//   If you can't prove it, be skeptical — it may still be wrong for larger inputs.


//============= 4. THE GREEDY STRATEGY — STEP BY STEP =========================================

// THE GREEDY STRATEGY:
//   1. DEFINE the set of candidate choices (the "alphabet" of options)
//   2. DEFINE a SELECTION CRITERION (the "greedy key" — what does "best" mean?)
//   3. At each step:
//      a. SORT (or use a priority queue) to find the best candidate
//      b. PICK the best candidate that is FEASIBLE (respects constraints)
//      c. COMMIT — add it to the solution, never undo
//      d. REMOVE/EXCLUDE options that are now infeasible
//   4. STOP when no feasible candidate remains
//   5. RETURN the solution (and verify correctness via exchange argument)
//
// THE FEASIBILITY CONDITION:
//   - At each step, the partial solution must remain EXTENSIBLE to a valid solution
//   - In feasible sets that form a MATROID, greedy is always optimal (see Section 5.4)
//
// TWO KEY QUESTIONS:
//   1. IN WHAT ORDER should we consider elements? (the greedy key)
//   2. WHEN should we include an element? (the feasibility test)
//
// EXAMPLE — ACTIVITY SELECTION:
//   - Candidates: activities
//   - Selection criterion: earliest FINISH TIME
//   - Feasibility: activity starts AFTER the last selected activity's finish
//   - Commit: select the activity, update last finish time
//   - Proof: exchange argument (if optimal uses a later-finishing activity,
//     swap it with the earliest-finishing one — the solution remains valid)
//
// EXAMPLE — FRACTIONAL KNAPSACK:
//   - Candidates: items
//   - Selection criterion: highest VALUE/WEIGHT ratio
//   - Feasibility: weight fits in remaining capacity
//   - Commit: take as much as fits (fractional allowed)
//   - Proof: exchange argument (swap any lower-ratio item for a higher-ratio one)
//
// EXAMPLE — HUFFMAN CODING:
//   - Candidates: subtrees (initially single characters)
//   - Selection criterion: two SMALLEST frequencies
//   - Feasibility: always feasible to merge two subtrees
//   - Commit: merge, add to pool
//   - Proof: exchange argument (two smallest can be made siblings in some optimal tree)
//
// EXAMPLE — KRUSKAL'S MST:
//   - Candidates: edges
//   - Selection criterion: cheapest edge weight
//   - Feasibility: adding the edge does NOT create a cycle (union-find check)
//   - Commit: add edge to MST
//   - Proof: cut property / exchange argument
//
// THE TWO-STEP IMPLEMENTATION TEMPLATE:
//
//   function greedy(candidates, criterion, isFeasible) {
//     const solution = [] ;
//     const sorted = candidates.slice().sort(criterion) ;  // step 1: order
//     for (const c of sorted) {
//       if (isFeasible(c, solution)) {                    // step 2: feasibility
//         solution.push(c) ;                              // commit
//       }
//     }
//     return solution ;
//   }
//
// This template covers SORT-AND-GREED algorithms. Priority-queue greedy
// (Huffman, Dijkstra, Prim) has a different template:
//
//   function greedyPQ(candidates, priorityFn, extractBest, addCandidates) {
//     const pq = new PriorityQueue() ;
//     for (const c of candidates) pq.push(c) ;
//     while (!pq.isEmpty()) {
//       const best = pq.pop() ;
//       if (isFeasible(best)) {
//         commit(best) ;
//         addCandidates(best, pq) ;
//       }
//     }
//   }


//============= 5. ELEMENTS OF GREEDY ALGORITHMS =========================================

//---------------- 5.1 The Four Components -----------------
// EVERY greedy algorithm has FOUR essential components:
//
// 1.  CANDIDATE SET (C):  the set of elements we can choose from
//     - Example: activities, edges, items, characters
//
// 2.  SELECTION FUNCTION (choose):  picks the BEST candidate according to a
//     greedy criterion (often: sort by a key, or pop from a priority queue)
//     - Example: earliest finish time, smallest weight, highest ratio
//     - The criterion is the HEART of the algorithm — choose wrong and it fails
//
// 3.  FEASIBILITY FUNCTION (isFeasible):  checks whether adding a candidate
//     keeps the partial solution extendable to a valid solution
//     - Example: doesn't create a cycle (Kruskal), fits in capacity (knapsack),
//       starts after last finish (activity selection)
//     - Must be EFFICIENT (typically O(1) or O(log n))
//     - Note: sometimes feasibility is trivially true (all candidates are feasible)
//
// 4.  OBJECTIVE FUNCTION (goal):  the value being optimized (minimized or maximized)
//     - Example: minimize total weight (MST), maximize number of activities,
//       minimize total code length (Huffman), maximize value (knapsack)
//     - Not always explicitly coded — implicit in the greedy choice
//
// OPTIONAL COMPONENTS:
//   - SOLUTION SET (S):  accumulates the committed choices
//   - BOUND FUNCTION:    for branch and bound (not classic greedy)
//   - PROOF:             exchange argument, greedy stays ahead, matroid theory

//---------------- 5.2 Optimal Substructure -----------------
// A problem has OPTIMAL SUBSTRUCTURE if an optimal solution to the problem
// contains optimal solutions to its subproblems.
//
// For greedy to work:
//   After making the greedy choice c1, the remaining problem (with c1 fixed)
//   must have an optimal solution that is EXTENDABLE from c1.
//
// This is SHARED with dynamic programming — both paradigms require optimal substructure.
// What distinguishes them:
//   - GREEDY:  optimal substructure + GREEDY CHOICE PROPERTY (one choice, no reconsider)
//   - DP:      optimal substructure + OVERLAPPING SUBPROBLEMS (explore all choices)
//
// EXAMPLE — Activity selection:
//   If activity A (earliest finish) is chosen, the remaining problem is:
//   "select max activities from those starting after A finishes."
//   This subproblem has the same structure as the original — optimal substructure.
//   And choosing A is safe (greedy choice property) — there's an optimal solution
//   that includes A.
//
// EXAMPLE — 0/1 Knapsack (FAILS greedy):
//   The optimal substructure holds (if item i is in the optimal solution, the rest
//   must be optimal for the remaining capacity). But the GREEDY CHOICE PROPERTY
//   fails: there's NO locally optimal choice that's always safe. Taking the
//   highest-ratio item may block a better combination.

//---------------- 5.3 Greedy Choice Property -----------------
// The GREEDY CHOICE PROPERTY says:
//   A LOCALLY OPTIMAL (greedy) choice can be part of SOME GLOBALLY OPTIMAL solution.
//
// More precisely:
//   Let G be the greedy choice. If there exists an optimal solution O that does
//   NOT contain G, then there exists ANOTHER optimal solution O' that DOES contain G.
//
// This is what allows greedy to COMMIT without regret — the greedy choice is
// "safe". Once committed, we never need to reconsider.
//
// HOW TO PROVE IT — THE EXCHANGE ARGUMENT:
//   1. Assume O is an optimal solution that does NOT contain greedy choice G
//   2. Find an element x in O that can be REPLACED by G
//   3. Show that swapping x -> G keeps the solution VALID and OPTIMAL (or better)
//   4. Conclude: there's an optimal solution containing G — greedy is safe
//
// EXAMPLE — Activity selection:
//   G = activity with earliest finish time
//   O = some optimal solution (activities o1, o2, ...)
//   If O doesn't contain G, let o1 be the first activity in O.
//   Since G finishes no later than o1, replacing o1 with G keeps the solution
//   valid (G doesn't conflict with o2, ...) and doesn't reduce the count.
//   So O' = O - {o1} + {G} is also optimal and contains G. Greedy is safe.
//
// EXAMPLE — Fractional knapsack:
//   G = item with highest value/weight ratio
//   O = optimal solution (fractional)
//   If O doesn't use all of G, increase G's fraction and decrease some lower-ratio
//   item's fraction — the value increases or stays the same. Contradiction.
//   So O must use as much of G as possible. Greedy is safe.
//
// NOTE: The greedy choice property is PROBLEM-SPECIFIC — it must be PROVEN for each
// problem. A greedy algorithm without a proof is just a heuristic.

//---------------- 5.4 Matroids — The Theoretical Foundation -----------------
// A MATROID is a mathematical structure (E, I) where:
//   - E is a finite set (ground set)
//   - I is a family of "independent" subsets of E, satisfying:
//     1. HEREDITY:  if S in I and T ⊆ S, then T in I (subsets of independent sets are independent)
//     2. EXCHANGE:  if A, B in I with |A| < |B|, there exists x in B - A such that A ∪ {x} in I
//
// WHY MATROIDS MATTER FOR GREEDY:
//   THEOREM (Rado-Edmonds, 1971):  Greedy finds the MAXIMUM-WEIGHT independent set
//   in ANY matroid — for ANY weight function. Greedy is OPTIMAL on matroids.
//
// THE GREEDY ALGORITHM ON A MATROID:
//   1. Sort elements by weight (descending for maximization, ascending for minimization)
//   2. For each element, add it to the independent set if the result is still independent
//   3. Return the final set
//
// EXAMPLES OF MATROIDS:
//   - GRAPHIC MATROID:  independent sets = forests (acyclic edge sets)
//     -> Kruskal's MST is greedy on the graphic matroid! (This is WHY Kruskal works)
//   - UNIFORM MATROID:  independent sets = subsets of size <= k
//     -> Greedy picks the k largest elements (trivial)
//   - LINEAR MATROID:   independent sets = linearly independent vectors
//   - TRANSVERSAL MATROID: independent sets = matchable subsets of one side
//   - PARTITION MATROID: elements partitioned into groups; at most one per group
//     -> Greedy picks the max-weight element from each group
//   - CO-GRAPHIC MATROID: complements of spanning trees (for min-cost)
//
// NON-MATROID EXAMPLES (where greedy can fail):
//   - 0/1 KNAPSACK:  feasibility (weight <= W) does NOT form a matroid
//     -> Greedy fails (counterexample exists)
//   - SET COVER:     feasible sets do NOT form a matroid
//   - TSP:           feasible tours do NOT form a matroid
//
// MATROID INTERSECTION:  for problems that are the intersection of TWO matroids
//   (e.g., bipartite matching, matroid intersection), greedy FAILS — need more
//   sophisticated algorithms (augmenting paths, weighted matroid intersection).
//
// PRACTICAL TAKEAWAY:
//   If the feasible sets of your problem form a MATROID, GREEDY IS OPTIMAL.
//   If not, greedy MIGHT still work (e.g., activity selection, Huffman, Dijkstra
//   are not strictly matroid-greedy but have their own exchange proofs), but
//   you need a PROBLEM-SPECIFIC proof.

//---------------- 5.5 Summary — Elements of Greedy -----------------
// ELEMENT               | DESCRIPTION
// ----------------------|----------------------------------------------------------
// Candidate set         | Elements to choose from (activities, edges, items, ...)
// Selection function    | Picks best candidate (sort key / priority queue)
// Feasibility function  | Checks if adding candidate keeps solution valid
// Objective function    | What's being optimized (min weight, max count, ...)
// Optimal substructure  | Optimal solution contains optimal subproblem solutions
// Greedy choice property| Locally optimal choice is part of some global optimum
// Exchange argument     | Proof technique: swap to include greedy choice
// Matroid (optional)    | Structure guaranteeing greedy optimality for all weights


//============= 6. DOES GREEDY ALWAYS WORK? =========================================

// SHORT ANSWER: NO — greedy does NOT always work.
//
// LONG ANSWER:
//   - Greedy works when the problem has the GREEDY CHOICE PROPERTY (proven by exchange)
//   - Greedy FAILS when the "local best" choice can block a better global combination
//   - The SAME problem with a small change (fractional -> 0/1 knapsack) can flip
//     greedy from optimal to wrong
//   - A greedy algorithm without a proof is just a HEURISTIC
//
// ALWAYS TEST GREEDY ON SMALL COUNTEREXAMPLES BEFORE TRUSTING IT.

//---------------- 6.1 Classic Counterexamples -----------------

// COUNTEREXAMPLE 1 — 0/1 Knapsack vs Fractional Knapsack:
//   Items: (weight, value): (10, 60), (20, 100), (30, 120), W = 50
//   Ratios: 6, 5, 4
//
//   FRACTIONAL knapsack (greedy WORKS):
//     Take all of item 1 (60), all of item 2 (100), 20/30 of item 3 (80)
//     -> total value = 240 (OPTIMAL)
//
//   0/1 knapsack (greedy FAILS):
//     Greedy by ratio: take item 1 (60) + item 2 (100) = 160, capacity used 30
//     Can't take item 3 (needs 30 more, only 20 left) -> total 160
//     OPTIMAL: item 2 (100) + item 3 (120) = 220
//     Greedy gets 160 < 220 — SUBOPTIMAL!
//
//   The difference: 0/1 knapsack can't take fractions, so the greedy choice
//   (highest ratio) can waste capacity.

// COUNTEREXAMPLE 2 — Coin Change with Non-Canonical Coins:
//   Coins: {1, 3, 4}, Amount: 6
//
//   Greedy (largest first): take 4 (remaining 2), then 1+1 -> 3 coins
//   OPTIMAL: 3 + 3 -> 2 coins
//   Greedy gets 3 coins > optimal 2 — SUBOPTIMAL!
//
//   The US coin system {1, 5, 10, 25, 50, 100} IS canonical, so greedy works.
//   General coin systems are NOT canonical — greedy fails.

// COUNTEREXAMPLE 3 — Traveling Salesman (Nearest Neighbor):
//   Cities in a line: A(0), B(1), C(2), D(3)
//   Distances: A-B=1, B-C=1, C-D=1, A-D=3, A-C=2, B-D=2
//
//   Greedy (nearest neighbor from A): A -> B (1) -> C (1) -> D (1) -> A (3)
//   Total = 6
//   OPTIMAL: A -> B (1) -> C (1) -> D (1) -> A (3) = 6 (same here)
//
//   Better counterexample:
//   Cities: A(0), B(0), C(1), D(1) — nearest neighbor can get stuck in a long return
//   (See the TSP section for a full counterexample; nearest neighbor can be
//    arbitrarily worse than optimal — up to O(log n) factor for metric TSP)
//
//   NEAREST NEIGHBOR IS A HEURISTIC — NOT OPTIMAL.

// COUNTEREXAMPLE 4 — Graph Coloring (First-Fit Greedy):
//   Consider a bipartite graph (2-colorable) — greedy might use MORE than 2 colors
//   depending on vertex ordering.
//
//   Example (crown graph): 4 vertices, edges: (A,B), (A,C), (B,D), (C,D)
//   Greedy order A, B, C, D:
//     A -> color 1
//     B -> color 2 (adjacent to A)
//     C -> color 2 (adjacent to A; not B)
//     D -> color 1? (adjacent to B and C; both color 2) -> color 1
//   Result: 2 colors (optimal)
//
//   But a worse ordering can use more:
//   Take K_{n,n} minus a perfect matching (crown graph) — optimal is 2 colors.
//   A bad vertex ordering can make greedy use ceil(n/2) colors!
//
//   Greedy coloring is a HEURISTIC — can be far from optimal.

// COUNTEREXAMPLE 5 — Longest Increasing Subsequence (naive greedy):
//   Array: [3, 1, 2, 5, 4]
//   Greedy "take first element, then any larger": 3 -> 5 (length 2)
//   OPTIMAL: 1 -> 2 -> 5 (or 1 -> 2 -> 4), length 3
//
//   Greedy "take each smaller element" fails.
//   LIS needs DP (O(n²)) or patience sorting (O(n log n)) — NOT naive greedy.
//   (Note: patience sorting IS a greedy-like algorithm, but with a clever data structure.)

// COUNTEREXAMPLE 6 — Maximum Subarray (naive greedy):
//   Array: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
//   Greedy "take positive elements": 1 + 4 + 2 + 1 + 4 = 12 (but not contiguous!)
//   Greedy "start at each positive and extend while sum > 0": works but is O(n²)
//
//   Kadane's algorithm (O(n)) is a form of DP, not naive greedy:
//   at each position, choose max(current element, current element + running sum).
//   The "local choice" depends on the RUNNING SUM — it's adaptive.

// COUNTEREXAMPLE 7 — Shortest Path with Negative Weights:
//   Dijkstra's algorithm is GREEDY (settle the nearest unvisited node).
//   It works ONLY for NON-NEGATIVE weights.
//   With negative weights, a longer path to a node might be shorter than a
//   previously-settled node's path — but Dijkstra never revisits.
//   -> Bellman-Ford (DP) is needed for negative weights.
//
// COUNTEREXAMPLE 8 — Optimal Merge Pattern vs Huffman:
//   Both merge two smallest — but for a SINGLE merge cost, greedy is optimal.
//   For multiple-level merges, Huffman (same idea) is optimal. So this one works.
//   BUT: if the merge cost is NOT additive (e.g., cost = max(a,b) instead of a+b),
//   greedy may fail — check the problem's structure.

// DEMO — 0/1 knapsack: greedy by ratio FAILS vs DP (optimal):

function knapsackGreedyByRatio(items, W) {
  // items = [{w, v}, ...]
  const sorted = items.slice().sort((a, b) => (b.v / b.w) - (a.v / a.w)) ;
  let totalValue = 0, totalWeight = 0 ;
  for (const item of sorted) {
    if (totalWeight + item.w <= W) {
      totalWeight += item.w ;
      totalValue += item.v ;
    }
  }
  return totalValue ;
}

function knapsackDP(items, W) {
  const n = items.length ;
  const dp = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0)) ;
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= W; w++) {
      dp[i][w] = dp[i - 1][w] ;
      if (w >= items[i - 1].w) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - items[i - 1].w] + items[i - 1].v) ;
      }
    }
  }
  return dp[n][W] ;
}

const knapItems = [{ w: 10, v: 60 }, { w: 20, v: 100 }, { w: 30, v: 120 }] ;
console.log("Greedy 0/1 knapsack:", knapsackGreedyByRatio(knapItems, 50)) ;  // 160
console.log("DP optimal 0/1 knapsack:", knapsackDP(knapItems, 50)) ;         // 220
// GREEDY FAILS!

// DEMO — Coin change: greedy FAILS for non-canonical {1, 3, 4}, amount 6:
function coinChangeGreedy(coins, amount) {
  const sorted = coins.slice().sort((a, b) => b - a) ;
  let count = 0, remaining = amount ;
  for (const c of sorted) {
    while (remaining >= c) { remaining -= c ; count++ ; }
  }
  return remaining === 0 ? count : -1 ;
}
function coinChangeDP(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity) ;
  dp[0] = 0 ;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1) ;
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount] ;
}
console.log("Greedy coin change {1,3,4} for 6:", coinChangeGreedy([1, 3, 4], 6)) ;  // 3
console.log("DP optimal coin change {1,3,4} for 6:", coinChangeDP([1, 3, 4], 6)) ;   // 2
// GREEDY FAILS!

// DEMO — Naive greedy LIS FAILS:
function lisGreedyNaive(arr) {
  if (arr.length === 0) return [] ;
  const result = [arr[0]] ;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > result[result.length - 1]) result.push(arr[i]) ;
  }
  return result ;
}
console.log("Greedy LIS [3,1,2,5,4]:", lisGreedyNaive([3, 1, 2, 5, 4])) ;  // [3, 5] -> length 2
// OPTIMAL LIS: [1, 2, 5] or [1, 2, 4] -> length 3
// GREEDY FAILS!

// DEMO — Greedy works for FRACTIONAL knapsack (same items, ratio greedy is optimal):
function fractionalKnapsack(items, W) {
  const sorted = items.slice().sort((a, b) => (b.v / b.w) - (a.v / a.w)) ;
  let totalValue = 0, remaining = W ;
  for (const item of sorted) {
    if (item.w <= remaining) {
      totalValue += item.v ;
      remaining -= item.w ;
    } else {
      totalValue += item.v * (remaining / item.w) ;
      break ;
    }
  }
  return totalValue ;
}
console.log("Fractional knapsack (greedy OPTIMAL):", fractionalKnapsack(knapItems, 50)) ;  // 240
// GREEDY WORKS FOR FRACTIONAL KNAPSACK!

// DEMO — Exchange argument intuition: try all 2^n subsets for small n and check
// if greedy matches optimal.
function checkGreedyOptimal(items, W) {
  const greedy = knapsackGreedyByRatio(items, W) ;
  let best = 0 ;
  const n = items.length ;
  for (let mask = 0; mask < (1 << n); mask++) {
    let w = 0, v = 0 ;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) { w += items[i].w ; v += items[i].v ; }
    }
    if (w <= W) best = Math.max(best, v) ;
  }
  return { greedy, optimal: best, isOptimal: greedy === best } ;
}
console.log(checkGreedyOptimal(knapItems, 50)) ;  // { greedy: 160, optimal: 220, isOptimal: false }

//---------------- 6.2 When Does Greedy Work? The Checklist -----------------
// For greedy to be CORRECT, you need:
//   [ ] OPTIMAL SUBSTRUCTURE:  optimal solution contains optimal subproblems
//   [ ] GREEDY CHOICE PROPERTY:  a locally optimal choice is part of some global optimum
//   [ ] A PROOF:  exchange argument, greedy stays ahead, or matroid theory
//
// WITHOUT A PROOF, GREEDY IS A HEURISTIC — it might be optimal, or might be
// arbitrarily bad.
//
// HOW TO CHECK:
//   1.  Try to PROVE greedy via exchange argument
//   2.  TEST on small examples (n <= 5) — brute force optimal vs greedy
//   3.  If a counterexample exists, greedy FAILS — use DP / backtracking
//   4.  If you can't find a counterexample AND can't prove it, be skeptical:
//       - It might still work (proof is just hard)
//       - It might fail on larger inputs
//       - Use a DP algorithm if you can afford O(n²) and need correctness


//============= 7. ADVANTAGES AND DISADVANTAGES OF GREEDY =========================================

//---------------- 7.1 Advantages -----------------
// 1.  SIMPLE:  greedy solutions are usually 5–30 lines — easy to understand,
//     implement, debug, and maintain
// 2.  FAST:  typically O(n log n) (sorting) or O(n) — no DP table, no backtracking
// 3.  MEMORY-EFFICIENT:  O(1) or O(n) — no O(n²) DP table, no recursion explosion
// 4.  EASY TO PROVE (when it works):  exchange arguments are concise and elegant
// 5.  OPTIMAL FOR MANY CLASSIC PROBLEMS:  MST, shortest path (non-negative),
//     Huffman, activity selection, fractional knapsack, interval scheduling
// 6.  NATURAL FOR ONLINE / STREAMING:  makes decisions without future knowledge
// 7.  FOUNDATION FOR APPROXIMATION:  greedy is the basis of many approximation
//     algorithms (2-approx vertex cover, O(log n)-approx set cover)
// 8.  FIRST HEURISTIC FOR NP-HARD:  nearest neighbor TSP, greedy set cover —
//     simple, fast, often decent
// 9.  PARALLELIZABLE (often):  greedy choices are often independent
// 10. BUILDING BLOCK:  greedy appears inside other algorithms (Kruskal, Prim,
//     Dijkstra, Huffman, topological sort)
// 11. ANYTIME BEHAVIOR:  you can stop at any point and get a valid (suboptimal) solution
// 12. NO BACKTRACKING:  no need to explore alternatives — commit and move on

//---------------- 7.2 Disadvantages -----------------
// 1.  DOES NOT ALWAYS WORK:  greedy can produce suboptimal solutions
//     (0/1 knapsack, general coin change, TSP, set cover, graph coloring)
// 2.  HARD TO PROVE CORRECTNESS:  exchange arguments are problem-specific and
//     non-trivial; a small mistake in the proof can hide a bug
// 3.  DIFFICULT TO FIX:  if greedy fails, you must switch to DP or backtracking —
//     a completely different approach
// 4.  NO GENERAL FRAMEWORK:  unlike DP (which has a clear state/transition recipe),
//     greedy requires insight into the problem's structure
// 5.  WRONG GREEDY CRITERION:  choosing the wrong key (e.g., first-fit vs best-fit)
//     can make the algorithm arbitrarily bad
// 6.  NO OPTIMALITY GUARANTEE FOR NP-HARD:  approximation ratio may be poor
//     (e.g., greedy set cover is O(log n)-approx — can be much worse than optimal)
// 7.  SENSITIVE TO TIE-BREAKING:  equal-key choices can affect the outcome
// 8.  DIFFICULT TO HANDLE CONSTRAINTS:  greedy makes strong assumptions about
//     feasibility; adding a constraint can break the greedy choice property
// 9.  NO REUSE OF SUBPROBLEM RESULTS:  greedy doesn't cache — if greedy fails and
//     you need DP, you start over
// 10. SUBOPTIMAL IN PRACTICE:  for NP-hard problems, greedy heuristics can be
//     far from optimal (e.g., nearest neighbor TSP can be 50% worse)
// 11. DIFFICULT TO PARALLELIZE (sometimes):  sequential commitments can create
//     dependencies (e.g., Dijkstra is inherently sequential)
// 12. NO GUARANTEE ON INPUT ORDER:  some greedy algorithms are sensitive to
//     input order (graph coloring) — sorting can help or hurt

//---------------- 7.3 Greedy vs Dynamic Programming — Trade-off Table -----------------
// ASPECT                | GREEDY                        | DYNAMIC PROGRAMMING
// ----------------------|-------------------------------|--------------------------------
// Decision              | One choice per step           | Explore all choices
// Reconsideration       | Never                         | Implicit (via subproblems)
// Time (typical)        | O(n log n) or O(n)            | O(n²), O(n³), or worse
// Space (typical)       | O(1) or O(n)                  | O(n²) or O(n³) (DP table)
// Correctness           | Only for greedy-solvable      | Works for any optimal substructure
// Proof technique       | Exchange argument / matroid   | Induction / recurrence / optimal substructure
// When it works         | Problem has greedy choice     | Problem has overlapping subproblems
// Counterexample        | 0/1 knapsack, coin change     | (DP always works if state is right)
// Implementation        | Simple (sort + scan)          | Complex (state + transition + table)
// Input sensitivity     | Some (e.g., tie-breaking)     | None (always optimal)
// Optimality guarantee  | Conditional (needs proof)     | Guaranteed (if DP is correct)

//---------------- 7.4 Greedy vs Backtracking — Trade-off Table -----------------
// ASPECT                | GREEDY                        | BACKTRACKING
// ----------------------|-------------------------------|--------------------------------
// Exploration           | One path                      | All paths (with undo)
// Reconsideration       | Never                         | Always (undo + retry)
// Time                  | O(n log n) or O(n)            | Exponential (pruned)
// Space                 | O(1) or O(n)                  | O(n) recursion stack
// When it works         | Greedy choice property        | Constraint satisfaction / search
// Correctness           | Conditional (needs proof)     | Always finds a solution (if exists)
// Optimality            | If greedy works, optimal      | Finds optimal (exhaustive search)
// Use case              | Optimization with local choice| Search for any/optimal solution

//---------------- 7.5 Greedy vs Approximation — Trade-off Table -----------------
// ASPECT                | GREEDY (exact)                | APPROXIMATION (guaranteed)
// ----------------------|-------------------------------|--------------------------------
// Optimality            | Exact                         | Within factor k (e.g., 2× optimal)
// When it works         | Greedy choice property        | NP-hard problems
// Proof                 | Exchange argument             | Approximation ratio proof
// Time                  | Fast (O(n log n))             | Fast (O(n log n)) or poly
// Example               | Kruskal, Dijkstra, Huffman    | 2-approx vertex cover, 2-approx TSP
// Note                  | Greedy is exact when it works | Approximation is never exact (unless optimal)

//---------------- 7.6 Practical Guidance -----------------
// WHEN TO TRY GREEDY:
//   - First thing to try for OPTIMIZATION problems
//   - When a NATURAL ordering suggests itself (earliest finish, smallest weight, highest ratio)
//   - When the problem resembles a classic greedy problem (MST, Huffman, interval scheduling)
//   - When the feasible sets might form a MATROID
//   - When O(n log n) is required and DP O(n²) is too slow
//   - When you need an ONLINE / STREAMING algorithm
//
// WHEN TO AVOID GREEDY:
//   - When you've found a COUNTEREXAMPLE (greedy is wrong — use DP)
//   - When the problem is 0/1 knapsack-like (indivisible items)
//   - When choices interact in complicated ways
//   - When the problem is NP-hard and you need exact solution (use branch and bound / ILP)
//   - When optimality is CRITICAL and you can't prove greedy correctness
//   - When the problem has OVERLAPPING SUBPROBLEMS (DP is the right paradigm)
//
// ALWAYS:
//   - Test greedy on SMALL examples against brute force optimal
//   - Try to PROVE greedy via exchange argument
//   - If you can't prove it, use DP or backtracking
//   - Document the greedy criterion and feasibility check clearly


//============= 8. GREEDY APPLICATIONS =========================================

// This section provides working JavaScript implementations of CLASSIC greedy algorithms.
// Each algorithm is analyzed for correctness, complexity, and pitfalls.

//---------------- 8.1 Activity Selection (Interval Scheduling) -----------------
// PROBLEM: Given n activities with start/finish times, select the maximum number
//          of NON-OVERLAPPING activities.
// GREEDY CHOICE: pick the activity with the EARLIEST FINISH TIME.
// PROOF (exchange argument): if optimal uses activity o1, replacing o1 with the
//          earliest-finishing activity g1 keeps the solution valid (g1 finishes no
//          later than o1) and doesn't reduce the count. So greedy is safe.
// TIME: O(n log n) — sort by finish time, then scan.
// SPACE: O(n) — result array.
// OPTIMAL: YES — classic exchange-proof example.

function activitySelection(activities) {
  // activities = [[start, finish], ...]
  const sorted = activities.slice().sort((a, b) => a[1] - b[1]) ;
  const selected = [] ;
  let lastFinish = -Infinity ;
  for (const [start, finish] of sorted) {
    if (start >= lastFinish) {   // FEASIBILITY: no overlap
      selected.push([start, finish]) ;
      lastFinish = finish ;
    }
  }
  return selected ;
}
console.log(activitySelection([
  [1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]
])) ;
// [[1,4],[5,7],[8,11],[12,16]] — 4 activities (optimal)

// VARIANT — Interval scheduling with weights (weighted interval scheduling):
// Same problem but each activity has a WEIGHT. Greedy FAILS (need DP!).
// (Not shown here — see DP file for weighted interval scheduling.)

//---------------- 8.2 Interval Partitioning (Minimum Meeting Rooms) -----------------
// PROBLEM: Given n intervals (meetings), find the MINIMUM number of rooms needed
//          so no two overlapping meetings are in the same room.
// GREEDY CHOICE: sort by START time; assign each interval to the room whose
//          last meeting ENDS EARLIEST (min-heap of end times).
// PROOF: minimum rooms = maximum number of overlapping intervals at any point.
//        Greedy achieves this bound.
// TIME: O(n log n) — sort by start, min-heap operations.
// SPACE: O(n) — heap.
// OPTIMAL: YES.

function minMeetingRooms(intervals) {
  if (intervals.length === 0) return 0 ;
  const sorted = intervals.slice().sort((a, b) => a[0] - b[0]) ;   // by start time
  const endHeap = new MinHeap() ;
  endHeap.push(sorted[0][1]) ;
  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i] ;
    // If the earliest-ending room is free, reuse it
    if (endHeap.peek() <= start) endHeap.pop() ;
    endHeap.push(end) ;
  }
  return endHeap.size() ;
}

// MinHeap helper (used in several greedy algorithms below)
class MinHeap {
  constructor(compare = (a, b) => a - b) { this.heap = [] ; this.compare = compare ; }
  push(x) {
    this.heap.push(x) ;
    let i = this.heap.length - 1 ;
    while (i > 0) {
      const p = (i - 1) >> 1 ;
      if (this.compare(this.heap[p], this.heap[i]) <= 0) break ;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]] ; i = p ;
    }
  }
  pop() {
    const top = this.heap[0], last = this.heap.pop() ;
    if (this.heap.length) {
      this.heap[0] = last ;
      let i = 0, n = this.heap.length ;
      while (true) {
        let best = i, l = 2 * i + 1, r = 2 * i + 2 ;
        if (l < n && this.compare(this.heap[l], this.heap[best]) < 0) best = l ;
        if (r < n && this.compare(this.heap[r], this.heap[best]) < 0) best = r ;
        if (best === i) break ;
        [this.heap[i], this.heap[best]] = [this.heap[best], this.heap[i]] ; i = best ;
      }
    }
    return top ;
  }
  peek() { return this.heap[0] ; }
  size() { return this.heap.length ; }
  isEmpty() { return this.heap.length === 0 ; }
}

console.log(minMeetingRooms([[0, 30], [5, 10], [15, 20]])) ;  // 2
console.log(minMeetingRooms([[7, 10], [2, 4]])) ;             // 1
console.log(minMeetingRooms([[1, 5], [2, 6], [3, 7]])) ;      // 3

//---------------- 8.3 Fractional Knapsack -----------------
// PROBLEM: Given items with weights and values, maximize total value in a knapsack
//          of capacity W — FRACTIONS of items are allowed.
// GREEDY CHOICE: sort by VALUE/WEIGHT RATIO descending; take as much as fits.
// PROOF (exchange argument): if optimal doesn't take the highest-ratio item fully,
//        swap a fraction of a lower-ratio item for the higher-ratio one — value
//        increases or stays the same. Contradiction. Greedy is safe.
// TIME: O(n log n) — sort by ratio.
// SPACE: O(1) — greedy in place.
// OPTIMAL: YES — for FRACTIONAL only. 0/1 knapsack greedy FAILS (see Section 6).

function fractionalKnapsack(items, W) {
  // items = [{w, v}, ...]
  const sorted = items.slice().sort((a, b) => (b.v / b.w) - (a.v / a.w)) ;
  let totalValue = 0, remaining = W ;
  for (const item of sorted) {
    if (item.w <= remaining) {
      totalValue += item.v ;
      remaining -= item.w ;
    } else {
      totalValue += item.v * (remaining / item.w) ;   // take fraction
      break ;
    }
  }
  return totalValue ;
}
console.log(fractionalKnapsack([{w:10,v:60},{w:20,v:100},{w:30,v:120}], 50)) ;  // 240

//---------------- 8.4 Huffman Coding (Optimal Prefix Code) -----------------
// PROBLEM: Given character frequencies, build a prefix-free binary code minimizing
//          the total encoded length (sum of freq * code_length).
// GREEDY CHOICE: repeatedly merge the TWO SMALLEST frequencies (min-heap).
// PROOF (exchange argument): the two least-frequent characters can be made siblings
//        at the deepest level in some optimal tree (swap argument). Merging them
//        reduces the problem to a smaller instance — inductively optimal.
// TIME: O(n log n) — n-1 merges, each O(log n) heap operation.
// SPACE: O(n) — heap + tree.
// OPTIMAL: YES — Huffman codes are optimal prefix codes (for given frequencies).

function huffmanCoding(frequencies) {
  // frequencies = { char: freq, ... }
  const heap = new MinHeap((a, b) => a.freq - b.freq) ;
  for (const [char, freq] of Object.entries(frequencies)) {
    heap.push({ char, freq }) ;
  }
  while (heap.size() > 1) {
    const left = heap.pop() ;
    const right = heap.pop() ;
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

//---------------- 8.5 Optimal Merge Pattern -----------------
// PROBLEM: Given n files of sizes s1..sn, merge them into one file; merging two
//          files costs the SUM of their sizes. Minimize total merge cost.
// GREEDY CHOICE: repeatedly merge the TWO SMALLEST files (min-heap).
// PROOF: same as Huffman (the merge cost structure is identical).
// TIME: O(n log n).
// SPACE: O(n).
// OPTIMAL: YES.

function optimalMergePattern(sizes) {
  const heap = new MinHeap() ;
  for (const s of sizes) heap.push(s) ;
  let totalCost = 0 ;
  while (heap.size() > 1) {
    const a = heap.pop() ;
    const b = heap.pop() ;
    const merged = a + b ;
    totalCost += merged ;
    heap.push(merged) ;
  }
  return totalCost ;
}
console.log(optimalMergePattern([4, 3, 2, 6])) ;  // 29
// Merge: 2+3=5, 4+5=9, 6+9=15 -> total 5+9+15 = 29

//---------------- 8.6 Kruskal's Minimum Spanning Tree -----------------
// PROBLEM: Given a connected weighted graph, find a spanning tree with minimum
//          total edge weight.
// GREEDY CHOICE: sort edges by weight; add the CHEAPEST edge that does NOT create
//          a cycle (checked via union-find).
// PROOF: cut property / exchange argument on the graphic matroid. Greedy is optimal.
// TIME: O(E log E) — sorting edges; union-find operations are O(α(V)) amortized.
// SPACE: O(E) — sorted edges + union-find.
// OPTIMAL: YES — Kruskal's MST is optimal.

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
  // edges = [[u, v, weight], ...]
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]) ;
  const uf = new UnionFind(n) ;
  const mst = [] ;
  let totalWeight = 0 ;
  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {        // FEASIBILITY: no cycle
      mst.push([u, v, w]) ;
      totalWeight += w ;
      if (mst.length === n - 1) break ;
    }
  }
  return { mst, totalWeight } ;
}
console.log(kruskal([
  [0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]
], 4)) ;
// mst: [[2,3,4],[0,3,5],[0,1,10]] or similar; totalWeight: 19

//---------------- 8.7 Prim's Minimum Spanning Tree -----------------
// PROBLEM: Same as Kruskal — minimum spanning tree.
// GREEDY CHOICE: start at an arbitrary vertex; repeatedly add the CHEAPEST edge
//          connecting the current tree to a vertex not yet in the tree.
// PROOF: cut property — the cheapest edge crossing any cut is in some MST.
// TIME: O(E log V) — binary heap; O(E + V log V) with Fibonacci heap.
// SPACE: O(E + V).
// OPTIMAL: YES.

function prim(adj, n) {
  // adj = adjacency list: adj[u] = [[v, w], ...]
  const visited = new Array(n).fill(false) ;
  const key = new Array(n).fill(Infinity) ;
  const parent = new Array(n).fill(-1) ;
  key[0] = 0 ;
  const mst = [] ;
  let totalWeight = 0 ;
  const heap = new MinHeap((a, b) => a[1] - b[1]) ;
  heap.push([0, 0]) ;   // [vertex, key]
  while (!heap.isEmpty()) {
    const [u, w] = heap.pop() ;
    if (visited[u]) continue ;
    visited[u] = true ;
    if (parent[u] !== -1) {
      mst.push([parent[u], u, w]) ;
      totalWeight += w ;
    }
    for (const [v, weight] of adj[u] || []) {
      if (!visited[v] && weight < key[v]) {
        key[v] = weight ;
        parent[v] = u ;
        heap.push([v, weight]) ;
      }
    }
  }
  return { mst, totalWeight } ;
}
const primAdj = [
  [[1, 10], [2, 6], [3, 5]],
  [[0, 10], [3, 15]],
  [[0, 6], [3, 4]],
  [[0, 5], [1, 15], [2, 4]]
] ;
console.log(prim(primAdj, 4)) ;  // totalWeight: 19

//---------------- 8.8 Dijkstra's Shortest Path (Greedy) -----------------
// PROBLEM: Given a weighted graph with NON-NEGATIVE weights, find shortest paths
//          from a source to all vertices.
// GREEDY CHOICE: repeatedly SETTLE (finalize) the unvisited vertex with the
//          SMALLEST tentative distance; relax its outgoing edges.
// PROOF: for non-negative weights, the closest unsettled vertex's distance is final
//          — any other path to it would be longer (by non-negativity). Greedy is safe.
// TIME: O((E + V) log V) — binary heap.
// SPACE: O(E + V).
// OPTIMAL: YES for NON-NEGATIVE weights. FAILS for negative weights (use Bellman-Ford).
// NOTE: Dijkstra is a greedy algorithm! It's often taught in the greedy chapter.

function dijkstra(adj, source) {
  // adj = adjacency list: adj[u] = [[v, weight], ...], weights >= 0
  const n = adj.length ;
  const dist = new Array(n).fill(Infinity) ;
  const parent = new Array(n).fill(-1) ;
  const visited = new Array(n).fill(false) ;
  dist[source] = 0 ;
  const heap = new MinHeap((a, b) => a[1] - b[1]) ;
  heap.push([source, 0]) ;
  while (!heap.isEmpty()) {
    const [u, d] = heap.pop() ;
    if (visited[u]) continue ;
    visited[u] = true ;                       // SETTLE u
    for (const [v, w] of adj[u] || []) {
      if (!visited[v] && d + w < dist[v]) {
        dist[v] = d + w ;                     // RELAX edge
        parent[v] = u ;
        heap.push([v, dist[v]]) ;
      }
    }
  }
  return { dist, parent } ;
}
const dijkstraAdj = [
  [[1, 4], [2, 1]],
  [[3, 1]],
  [[1, 2], [3, 5]],
  []
] ;
console.log(dijkstra(dijkstraAdj, 0)) ;
// dist: [0, 3, 1, 4], parent: [-1, 2, 0, 1]

//---------------- 8.9 Job Sequencing with Deadlines -----------------
// PROBLEM: Given jobs with deadlines and profits, schedule a subset to maximize
//          total profit; each job takes 1 unit time; at most one job per time slot.
// GREEDY CHOICE: sort jobs by PROFIT descending; assign each job to the LATEST
//          free slot before its deadline (via union-find or scan).
// PROOF: exchange argument — if a higher-profit job is not scheduled while a
//        lower-profit one is, swap them; the schedule remains valid and profit
//        increases. Greedy is optimal.
// TIME: O(n log n) — sort by profit; O(n) slots with union-find.
// SPACE: O(n).
// OPTIMAL: YES.

function jobSequencing(jobs) {
  // jobs = [{id, deadline, profit}, ...]
  const sorted = jobs.slice().sort((a, b) => b.profit - a.profit) ;
  const maxDeadline = Math.max(...jobs.map(j => j.deadline)) ;
  const slots = new Array(maxDeadline + 1).fill(null) ;  // slots[1..maxDeadline]
  const scheduled = [] ;
  for (const job of sorted) {
    // Find the latest free slot before job.deadline
    for (let slot = job.deadline; slot >= 1; slot--) {
      if (slots[slot] === null) {
        slots[slot] = job ;
        scheduled.push(job) ;
        break ;
      }
    }
  }
  const totalProfit = scheduled.reduce((s, j) => s + j.profit, 0) ;
  return { scheduled, totalProfit } ;
}
console.log(jobSequencing([
  { id: 'a', deadline: 2, profit: 100 },
  { id: 'b', deadline: 1, profit: 19 },
  { id: 'c', deadline: 2, profit: 27 },
  { id: 'd', deadline: 1, profit: 25 },
  { id: 'e', deadline: 3, profit: 15 }
])) ;
// scheduled: [a, c, e] (profits 100+27+15 = 142)

//---------------- 8.10 Task Scheduler with Cooldown -----------------
// PROBLEM: Given tasks with cooldown n (same task must be separated by n intervals),
//          find the MINIMUM number of intervals to complete all tasks.
// GREEDY CHOICE: schedule the MOST FREQUENT remaining task first (max-heap);
//          use idle slots when no task is available.
// PROOF: the max-frequency task determines the minimum schedule length.
// TIME: O(n log k) — k unique tasks; n total tasks.
// SPACE: O(k) — heap.
// OPTIMAL: YES.

function taskScheduler(tasks, cooldown) {
  const freq = new Map() ;
  for (const t of tasks) freq.set(t, (freq.get(t) || 0) + 1) ;
  const heap = new MinHeap((a, b) => b - a) ;   // max-heap by frequency
  for (const count of freq.values()) heap.push(count) ;
  let time = 0 ;
  const queue = [] ;   // [count, availableAtTime]
  while (!heap.isEmpty() || queue.length > 0) {
    if (queue.length > 0 && queue[0][1] === time) {
      const [count] = queue.shift() ;
      if (count > 0) heap.push(count) ;
    }
    if (!heap.isEmpty()) {
      const count = heap.pop() ;
      if (count > 1) queue.push([count - 1, time + cooldown + 1]) ;
    }
    time++ ;
  }
  return time ;
}
console.log(taskScheduler(["A", "A", "A", "B", "B", "B"], 2)) ;  // 8

//---------------- 8.11 Gas Station (Greedy Start) -----------------
// PROBLEM: Given gas[i] and cost[i] for each station, find the starting station
//          from which you can complete a full circuit (or -1 if impossible).
// GREEDY CHOICE: if at station i the tank goes negative, restart from i+1
//          (all stations between must also fail — a valid start must be after).
// PROOF: if total gas < total cost, impossible. Otherwise, a unique start exists;
//        greedy finds it in O(n).
// TIME: O(n).
// SPACE: O(1).
// OPTIMAL: YES.

function canCompleteCircuit(gas, cost) {
  const n = gas.length ;
  let totalTank = 0, currentTank = 0, start = 0 ;
  for (let i = 0; i < n; i++) {
    totalTank += gas[i] - cost[i] ;
    currentTank += gas[i] - cost[i] ;
    if (currentTank < 0) {
      start = i + 1 ;
      currentTank = 0 ;
    }
  }
  return totalTank >= 0 ? start : -1 ;
}
console.log(canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2])) ;  // 3

//---------------- 8.12 Jump Game (Greedy Max Reach) -----------------
// PROBLEM: Given an array of jump lengths, can you reach the last index?
// GREEDY CHOICE: track the MAXIMUM REACHABLE index as you scan.
// PROOF: if you can reach index i, you can make any jump up to i + nums[i] —
//        so the furthest reachable index is a sufficient state.
// TIME: O(n).
// SPACE: O(1).
// OPTIMAL: YES.

function canJump(nums) {
  let maxReach = 0 ;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false ;
    maxReach = Math.max(maxReach, i + nums[i]) ;
  }
  return true ;
}
console.log(canJump([2, 3, 1, 1, 4])) ;  // true
console.log(canJump([3, 2, 1, 0, 4])) ;  // false

//---------------- 8.13 Minimum Number of Refueling Stops -----------------
// PROBLEM: Given stations at positions with fuel, find MINIMUM refueling stops to
//          reach the target.
// GREEDY CHOICE: use a MAX-HEAP of available fuel; when you can't reach the next
//          station, refuel from the largest available (retroactively).
// PROOF: using the largest available fuel is always at least as good as any other
//        choice — exchange argument.
// TIME: O(n log n) — heap operations.
// SPACE: O(n) — heap.
// OPTIMAL: YES.

function minRefuelStops(target, startFuel, stations) {
  const heap = new MinHeap((a, b) => b - a) ;   // max-heap of fuel
  let maxReach = startFuel ;
  let stops = 0 ;
  let i = 0 ;
  const sorted = stations.slice().sort((a, b) => a[0] - b[0]) ;
  while (maxReach < target) {
    while (i < sorted.length && sorted[i][0] <= maxReach) {
      heap.push(sorted[i][1]) ;
      i++ ;
    }
    if (heap.isEmpty()) return -1 ;
    maxReach += heap.pop() ;
    stops++ ;
  }
  return stops ;
}
console.log(minRefuelStops(100, 10, [[10, 60], [20, 30], [30, 30], [60, 40]])) ;  // 2

//---------------- 8.14 Task Scheduling with Deadlines (EDF) -----------------
// PROBLEM: Given tasks with deadlines and durations, can all be completed on time?
//          Or: maximize number of tasks completed on time.
// GREEDY CHOICE: EARLIEST DEADLINE FIRST (EDF) — sort by deadline, schedule in order.
// PROOF: EDF is optimal for feasibility (if any schedule works, EDF works).
// TIME: O(n log n) — sort by deadline.
// SPACE: O(n).
// OPTIMAL: YES — for maximizing number of on-time tasks (unit durations).
//          For varying durations, it's 2-approx (see Moore-Hodgson).

function maxOnTimeTasks(tasks) {
  // tasks = [{deadline, duration}, ...]; all must be completed by their deadline
  // Return max number of tasks completed on time (each task takes its duration)
  const sorted = tasks.slice().sort((a, b) => a.deadline - b.deadline) ;
  const durations = new MinHeap((a, b) => b - a) ;   // max-heap
  let time = 0 ;
  for (const task of sorted) {
    time += task.duration ;
    durations.push(task.duration) ;
    if (time > task.deadline) {
      time -= durations.pop() ;   // remove the longest task
    }
  }
  return durations.size() ;
}
console.log(maxOnTimeTasks([
  { deadline: 4, duration: 4 }, { deadline: 2, duration: 2 },
  { deadline: 1, duration: 1 }, { deadline: 3, duration: 3 }
])) ;  // 3 (all except the 4-duration one, or appropriate subset)

//---------------- 8.15 Approximation Algorithms (Greedy) -----------------
// Greedy is the basis of many APPROXIMATION algorithms for NP-hard problems.

// DEMO — 2-approximation for minimum VERTEX COVER:
// Greedy maximal matching: pick any edge, add both endpoints, remove incident edges.
// The resulting cover is at most 2× optimal.
function vertexCoverApprox(edges) {
  const cover = new Set() ;
  const remaining = edges.slice() ;
  while (remaining.length > 0) {
    const [u, v] = remaining[0] ;
    cover.add(u) ; cover.add(v) ;
    for (let i = remaining.length - 1; i >= 0; i--) {
      if (remaining[i][0] === u || remaining[i][1] === u ||
          remaining[i][0] === v || remaining[i][1] === v) {
        remaining.splice(i, 1) ;
      }
    }
  }
  return cover ;
}
console.log([...vertexCoverApprox([[0, 1], [1, 2], [2, 3], [3, 0]])]) ;  // cover

// DEMO — Greedy SET COVER (O(log n)-approximation):
// Repeatedly pick the set covering the most UNCOVERED elements.
function setCoverGreedy(universe, sets) {
  const uncovered = new Set(universe) ;
  const chosen = [] ;
  while (uncovered.size > 0) {
    let bestSet = -1, bestCovered = 0 ;
    for (let i = 0; i < sets.length; i++) {
      if (chosen.includes(i)) continue ;
      let covered = 0 ;
      for (const x of sets[i]) if (uncovered.has(x)) covered++ ;
      if (covered > bestCovered) { bestCovered = covered ; bestSet = i ; }
    }
    if (bestSet === -1) break ;   // no set can cover remaining
    chosen.push(bestSet) ;
    for (const x of sets[bestSet]) uncovered.delete(x) ;
  }
  return { chosen, covered: universe.length - uncovered.size } ;
}
console.log(setCoverGreedy(
  [1, 2, 3, 4, 5],
  [[1, 2, 3], [2, 4], [3, 4], [4, 5]]
)) ;
// chosen: [0, 3], covered: 5

// DEMO — 2-approximation for TSP via MST:
// Compute MST, then preorder traversal gives a 2-approx tour.
function tspApprox2(dist) {
  const n = dist.length ;
  // Build MST via Prim
  const visited = new Array(n).fill(false) ;
  const key = new Array(n).fill(Infinity) ;
  const parent = new Array(n).fill(-1) ;
  key[0] = 0 ;
  for (let i = 0; i < n; i++) {
    let u = -1 ;
    for (let j = 0; j < n; j++) {
      if (!visited[j] && (u === -1 || key[j] < key[u])) u = j ;
    }
    visited[u] = true ;
    for (let v = 0; v < n; v++) {
      if (!visited[v] && dist[u][v] < key[v]) { key[v] = dist[u][v] ; parent[v] = u ; }
    }
  }
  // Preorder traversal of MST
  const adj = Array.from({ length: n }, () => []) ;
  for (let v = 1; v < n; v++) { adj[parent[v]].push(v) ; adj[v].push(parent[v]) ; }
  const tour = [] ;
  const seen = new Set() ;
  const dfs = (u) => {
    seen.add(u) ; tour.push(u) ;
    for (const v of adj[u]) if (!seen.has(v)) dfs(v) ;
  } ;
  dfs(0) ;
  let total = 0 ;
  for (let i = 0; i < n; i++) total += dist[tour[i]][tour[(i + 1) % n]] ;
  return { tour, total } ;
}
console.log(tspApprox2([
  [0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]
])) ;


//============= 9. UNDERSTANDING GREEDY TECHNIQUES — PATTERNS AND INSIGHTS =========================================

//---------------- 9.1 The Greedy "Exchange Argument" Template -----------------
// The standard proof of greedy optimality follows this template:
//
//   THEOREM: Greedy algorithm G returns an optimal solution.
//
//   PROOF:
//     1. Let O be an optimal solution.
//     2. Let g1 be the first greedy choice (the best element by the greedy criterion).
//     3. Case 1: g1 ∈ O. Then by induction, the rest follows G. Done.
//     4. Case 2: g1 ∉ O. Then:
//        a. Find some element o1 ∈ O that can be REPLACED by g1
//        b. Show that O' = O - {o1} + {g1} is:
//           - VALID (respects all constraints)
//           - AT LEAST AS GOOD as O (same or better objective)
//        c. By exchange, there's an optimal solution containing g1.
//     5. Apply induction to the remaining subproblem after choosing g1.
//
//   Therefore, G is optimal.
//
// For a "greedy stays ahead" proof (e.g., interval scheduling):
//   Prove that after k choices, the greedy partial solution is at least as good
//   as the first k choices of any other solution (in the relevant metric).
//
// For "matroid" proofs:
//   Show the feasible sets form a matroid, then invoke the Rado-Edmonds theorem.

//---------------- 9.2 The "Can't Do Worse By Swapping" Technique -----------------
// A common exchange argument:
//   - Suppose optimal doesn't use greedy choice g1
//   - Take the FIRST element o1 in optimal that's "worse" than g1
//   - Swap: replace o1 with g1
//   - Verify: the swap preserves feasibility and optimality (or improves)
//   - Conclude: optimal with g1 exists -> greedy is safe
//
// The key is the SWAP CONDITION — you need to show the swap doesn't violate constraints.
// For interval scheduling: g1 finishes before o1, so it doesn't conflict with anything
// after o1. Safe.
// For fractional knapsack: g1 has highest ratio, so swapping any lower-ratio item
// for g1 increases value. Safe.
// For Huffman: the two smallest-frequency nodes can be made siblings at the
// deepest level. Safe.

//---------------- 9.3 The "Greedy Stays Ahead" Technique -----------------
// A different proof technique: show that at every step, the greedy algorithm's
// partial solution is at least as "advanced" as any other algorithm's.
//
// EXAMPLE — Interval scheduling:
//   Claim: after k steps, greedy's k-th chosen activity finishes no later than
//          any other solution's k-th activity.
//   Proof by induction:
//     - Base: greedy's first activity has earliest finish -> <= any other's first.
//     - Step: if greedy's k-th finishes <= other's k-th, then greedy's (k+1)-th
//       starts after greedy's k-th (which is <= other's k-th finish), so it's
//       available for greedy (with earliest finish) -> greedy's (k+1)-th <= other's (k+1)-th.
//   Consequence: greedy selects at least as many activities as any other solution
//   -> greedy is optimal.

//---------------- 9.4 Choosing the Right Greedy Criterion -----------------
// The greedy criterion (selection function) is the KEY design decision.
// A wrong criterion -> suboptimal or wrong results.
//
// EXAMPLES:
//   - Activity selection: "earliest finish" is correct.
//     "Shortest duration" or "earliest start" FAIL.
//   - Fractional knapsack: "highest value/weight ratio" is correct.
//     "Highest value" or "lowest weight" FAIL.
//   - Huffman: "two smallest frequencies" is correct.
//     "Two largest" FAILS (produces tall codes for frequent chars).
//   - MST: "cheapest edge" (Kruskal) or "cheapest edge to tree" (Prim) is correct.
//     "Heaviest edge" FAILS (produces max spanning tree, not min).
//   - Dijkstra: "smallest tentative distance" is correct.
//     "Largest tentative distance" FAILS.
//   - Coin change (canonical): "largest coin" is correct.
//     "Smallest coin" FAILS (uses too many small coins).
//   - Scheduling with deadlines: "earliest deadline" is correct.
//     "Shortest duration" is a heuristic, not optimal for all metrics.
//
// HOW TO FIND THE RIGHT CRITERION:
//   1. Identify what makes one choice "better" than another in isolation
//   2. Check if a locally better choice can ever block a better global solution
//   3. Try multiple criteria on small examples; find a counterexample if one fails
//   4. Use the exchange argument to prove the criterion
//   5. Look for known results (textbook problems have known criteria)

//---------------- 9.5 Greedy + Data Structures -----------------
// Many greedy algorithms rely on efficient data structures for the selection step:
//
// PRIORITY QUEUES (heaps):
//   - Huffman (min-heap by frequency)
//   - Dijkstra (min-heap by distance)
//   - Prim (min-heap by edge weight)
//   - Task scheduling (max-heap by frequency)
//   - Meeting rooms (min-heap by end time)
//   - Optimal merge (min-heap by size)
//
// SORTING:
//   - Activity selection (sort by finish)
//   - Fractional knapsack (sort by ratio)
//   - Kruskal (sort by weight)
//   - Job sequencing (sort by profit)
//   - Task scheduling (sort by deadline)
//
// UNION-FIND:
//   - Kruskal (check if edge creates a cycle)
//   - Job sequencing (find latest free slot)
//
// BALANCED BST / ORDERED SET:
//   - Scheduling (find free slot before deadline)
//   - Interval partitioning (find compatible interval)
//
// HASH SETS:
//   - Greedy set cover (check uncovered elements)
//   - Greedy matching (check visited vertices)
//
// BUCKET / RADIX SORT:
//   - Counting sort for integer weights (faster than O(n log n) sorting)
//
// KEY INSIGHT: the choice of data structure often determines the algorithm's
// complexity. Using a min-heap (O(log n) per operation) turns O(n²) into O(n log n).

//---------------- 9.6 Greedy + Sorting — The "Sort and Scan" Pattern -----------------
// A very common greedy pattern: sort the input by some key, then scan once
// making greedy decisions.
//
// TEMPLATE:
//   function greedySortScan(items, sortKey, shouldTake) {
//     const sorted = items.slice().sort(sortKey) ;
//     const result = [] ;
//     for (const item of sorted) {
//       if (shouldTake(item, result)) result.push(item) ;
//     }
//     return result ;
//   }
//
// EXAMPLES:
//   - Activity selection: sort by finish, take if compatible
//   - Job sequencing: sort by profit, take if slot available
//   - Task scheduling: sort by deadline, schedule in order
//   - Fractional knapsack: sort by ratio, take until full
//   - Interval partitioning: sort by start, assign to earliest free room
//   - Non-overlapping intervals: sort by end, take if compatible
//   - Meeting rooms: sort by start, use min-heap of end times
//   - Merge intervals: sort by start, merge overlapping
//   - Maximum events attended: sort by end, take if compatible

//---------------- 9.7 Greedy + Priority Queue — The "Always Pick Best" Pattern -----------------
// Another common greedy pattern: maintain a priority queue, repeatedly extract
// the best element, and possibly add new elements.
//
// TEMPLATE:
//   function greedyPQ(initialItems, extractBest, expand) {
//     const pq = new PriorityQueue(extractBest) ;
//     for (const item of initialItems) pq.push(item) ;
//     const result = [] ;
//     while (!pq.isEmpty()) {
//       const best = pq.pop() ;
//       result.push(best) ;
//       for (const newItem of expand(best)) pq.push(newItem) ;
//     }
//     return result ;
//   }
//
// EXAMPLES:
//   - Huffman coding: min-heap of frequencies; merge two smallest
//   - Dijkstra: min-heap of distances; settle smallest
//   - Prim: min-heap of edge weights; add cheapest to tree
//   - Task scheduling with cooldown: max-heap of frequencies
//   - Optimal merge: min-heap of file sizes
//   - K-way merge: min-heap of list heads

//---------------- 9.8 Greedy + Union-Find — The "Add If No Cycle" Pattern -----------------
// For graph problems where the constraint is "no cycles", union-find is the
// standard feasibility check.
//
// TEMPLATE:
//   function greedyNoCycle(edges) {
//     const uf = new UnionFind(n) ;
//     const result = [] ;
//     for (const edge of sortedEdges) {
//       if (uf.union(edge.u, edge.v)) result.push(edge) ;
//     }
//     return result ;
//   }
//
// EXAMPLES:
//   - Kruskal's MST: sort edges by weight, add if no cycle
//   - Maximum spanning tree: sort edges descending
//   - Minimum spanning forest: same, works on disconnected graphs

//---------------- 9.9 Greedy + Mathematics — The "Monotonic Property" Pattern -----------------
// Some greedy problems rely on a monotonic property of the objective:
//   - Adding an element can only increase (or not decrease) the objective
//   - Or: the objective is a function of some "bottleneck" (min/max)
//
// EXAMPLES:
//   - Jump game: maximum reachable index is monotonic
//   - Gas station: cumulative gas - cost is monotonic with a good start
//   - Min refueling stops: maximum reachable distance is monotonic
//   - Task scheduling: minimum completion time is monotonic
//
// When the objective is monotonic, a simple scan can track the "best so far" —
// no backtracking needed.

//---------------- 9.10 When Greedy Fails — Diagnostic Checklist -----------------
// If your greedy algorithm produces a wrong answer or can't be proven:
//
//   [ ] Is the greedy criterion WRONG? Try other orderings.
//   [ ] Is the problem 0/1-like (indivisible items)? Consider DP.
//   [ ] Are choices INTERACTING (constraints)? Consider DP or backtracking.
//   [ ] Is the problem NP-hard? Consider approximation or exact exponential.
//   [ ] Is there OVERLAPPING SUBSTRUCTURE? DP is the right paradigm.
//   [ ] Is the FEASIBILITY check correct? Maybe you're missing constraints.
//   [ ] Is the EXCHANGE argument possible? Try to construct a counterexample.
//   [ ] Have you TESTED on small examples (n <= 5) against brute force?
//
// If you can't find a counterexample and can't prove greedy, it's still risky.
// For correctness-critical applications, use DP if it's tractable.

//---------------- 9.11 The Greedy Design Workflow -----------------
// STEP-BY-STEP WORKFLOW FOR DESIGNING A GREEDY ALGORITHM:
//
//   1. UNDERSTAND the problem: input, output, constraints, objective
//   2. IDENTIFY the choices: what are the candidate elements?
//   3. PROPOSE a criterion: what makes one choice "better"?
//   4. DEFINE the feasibility check: when is a choice valid?
//   5. TEST on small examples: brute force vs greedy — find counterexamples
//   6. If counterexample: try a different criterion, or switch to DP/backtracking
//   7. If no counterexample: try to PROVE via exchange argument
//   8. If proof fails: be skeptical — test more, or switch to DP
//   9. ANALYZE complexity: sorting O(n log n), heap operations O(log n) each
//  10. OPTIMIZE data structures: heap vs sort, union-find, etc.
//  11. VERIFY on edge cases: empty, single element, duplicates, ties, large inputs
//
// COMMON MISTAKES IN DESIGN:
//   - Skipping step 5 (testing) — assuming greedy works without checking
//   - Skipping step 7 (proof) — using greedy without justification
//   - Wrong criterion — e.g., shortest duration instead of earliest finish
//   - Wrong feasibility — e.g., not checking all constraints
//   - Ignoring tie-breaking — equal elements may need special handling
//   - Not handling edge cases — empty input, all equal, etc.

//---------------- 9.12 Beyond Classic Greedy — Related Techniques -----------------
// GREEDY WITH LOOKAHEAD:  make a greedy choice, but check a few steps ahead
//   - Beam search: keep top-k partial solutions
//   - Lookahead greedy: check 1-2 steps ahead before committing
//
// GREEDY WITH RANDOMIZATION:  randomize the greedy choice
//   - Randomized rounding (LP-based)
//   - Randomized greedy matching
//   - Randomized incremental construction
//
// GREEDY WITH LOCAL SEARCH:  make a greedy choice, then improve via local moves
//   - 2-opt for TSP (improve a greedy tour)
//   - Local search for scheduling
//   - Hill climbing / simulated annealing
//
// GREEDY + DP HYBRID:  use greedy for some decisions, DP for others
//   - Some problems decompose: greedy for structure, DP for subproblems
//   - Example: choose which items to consider (greedy), then DP over them
//
// MATROID INTERSECTION:  when feasible sets are the intersection of two matroids,
//   simple greedy fails — use matroid intersection algorithms
//
// REGRET-BASED GREEDY:  make choices based on "regret" (opportunity cost)
//   - Used in online algorithms, adversarial settings


//============= 10. COMMON PITFALLS (ALL GREEDY ALGORITHMS) =========================================

// 1.  ASSUMING GREEDY WORKS WITHOUT PROOF: always test small examples first
// 2.  WRONG GREEDY CRITERION: e.g., "shortest duration" for activity selection
//     -> must use "earliest finish"
// 3.  APPLYING FRACTIONAL KNAPSACK GREEDY TO 0/1 KNAPSACK: 0/1 needs DP
// 4.  APPLYING GREEDY TO GENERAL COIN CHANGE: only canonical systems work
// 5.  IGNORING NEGATIVE WEIGHTS IN DIJKSTRA: Dijkstra fails with negative weights
//     -> use Bellman-Ford (DP)
// 6.  USING GREEDY FOR GRAPH COLORING: first-fit is a heuristic, can use Δ+1 colors
//     -> optimal coloring is NP-hard; greedy is not optimal
// 7.  USING NEAREST NEIGHBOR FOR TSP: heuristic — can be arbitrarily bad
// 8.  TIE-BREAKING: equal-key elements — order can affect the result
//     -> define a deterministic tie-breaker if needed
// 9.  FORGETTING THE FEASIBILITY CHECK: adding an element can violate constraints
//     -> always check feasibility before committing
// 10. INEFFICIENT FEASIBILITY CHECK: O(n) feasibility check turns O(n log n) into O(n²)
//     -> use union-find (Kruskal), heaps (Prim/Dijkstra), etc.
// 11. NOT SORTING FIRST: if the greedy criterion is "smallest first", sort the input
//     -> O(n log n) preprocessing is often the cost
// 12. USING A PRIORITY QUEUE WITHOUT LAZY DELETION: stale entries cause bugs
//     -> check visited/settled status on pop
// 13. NOT BREAKING ON EMPTY HEAP: infinite loop if the heap becomes empty
// 14. NOT HANDLING EMPTY INPUT: some greedy algorithms assume non-empty input
// 15. IGNORING DUPLICATES: greedy may need to handle duplicates (e.g., coin change)
// 16. WRONG EXCHANGE ARGUMENT: the swap must preserve feasibility — verify carefully
// 17. NOT CONSIDERING ALL CONSTRAINTS: greedy might satisfy one constraint but violate another
// 18. ASSUMING OUTPUT ORDER: greedy doesn't necessarily return elements in sorted order
// 19. MUTATING INPUT: always copy if the caller might need the original
// 20. GLOBAL STATE CORRUPTION: greedy commits — if a later step fails, you can't undo
//     -> make sure the problem guarantees feasibility
// 21. USING GREEDY FOR OVERLAPPING SUBPROBLEMS: DP is the right paradigm
// 22. USING GREEDY WHEN A MATROID INTERSECTION IS NEEDED: greedy fails — use more
//     advanced algorithms
// 23. NOT VERIFYING TOTAL FEASIBILITY: some greedy problems (gas station) need a
//     global feasibility check (total gas >= total cost) before finding a start
// 24. NOT ACCOUNTING FOR COOLDOWNS/DELAYS: task scheduling needs idle slots
// 25. MISORDERING IN DIJKSTRA: must settle in order of distance — not arbitrary order
// 26. NOT USING UNION-FIND IN KRUSKAL: O(n) cycle check makes Kruskal O(E²)
// 27. NOT USING A HEAP IN PRIM: O(V²) instead of O(E log V)
// 28. MISSING THE "CHEAPEST EDGE TO TREE" IN PRIM: must consider all edges from tree
// 29. NOT HANDLING DISCONNECTED GRAPHS IN MST: Kruskal returns a forest
// 30. FORGETTING THAT HUFFMAN NEEDS A MIN-HEAP: naive sorting gives O(n²)
// 31. NOT RECOGNIZING THAT OPTIMAL MERGE PATTERN = HUFFMAN: same algorithm
// 32. CONFUSING GREEDY WITH APPROXIMATION: greedy is EXACT when it works;
//     approximation has a GUARANTEE (ratio)
// 33. NOT STATING THE APPROXIMATION RATIO: 2-approx vs O(log n)-approx are very
//     different guarantees
// 34. USING GREEDY FOR EXACT NP-HARD SOLUTIONS: impossible in polynomial time
//     (unless P = NP) — use approximation or branch-and-bound
// 35. IGNORING INPUT SIZE: greedy O(n log n) is great, but for n = 10, even O(n²)
//     is fine — choose the simplest correct algorithm
// 36. NOT DOCUMENTING THE GREEDY CRITERION AND FEASIBILITY CHECK: makes code hard
//     to review and prove correct
// 37. NOT TESTING AGAINST BRUTE FORCE ON SMALL INPUTS: essential for validating
//     greedy correctness
// 38. ASSUMING GREEDY IS UNIQUE: there may be multiple valid greedy criteria
//     (e.g., different tie-breakers) — all may be optimal
// 39. NOT CHECKING MONOTONICITY: some greedy proofs rely on monotonic properties
//     -> verify the property holds for your problem
// 40. NOT USING DATA STRUCTURES APPROPRIATELY: the right data structure often
//     determines the complexity — heap, union-find, sorted array, etc.
// 41. OVERCOMPLICATING: greedy should be simple — if your "greedy" algorithm is
//     complex, maybe it's not really greedy (or not correct)
// 42. CONFUSING GREEDY AND HEURISTIC: greedy is exact when it works; a heuristic
//     is an educated guess with no guarantee
// 43. NOT CONSIDERING ADVERSARIAL INPUTS: greedy algorithms can be sensitive to
//     input order — sort if the criterion requires it
// 44. MISSING THE "DOESN'T RECONSIDER" PROPERTY: if your algorithm undoes choices,
//     it's backtracking, not greedy
// 45. NOT EXPLOITING MATROID STRUCTURE: if the feasible sets form a matroid,
//     greedy is guaranteed optimal — check this first
// 46. IGNORING THE PROOF REQUIREMENT: a greedy algorithm without a proof is just
//     a heuristic — don't claim optimality without justification
// 47. NOT HANDLING LARGE INPUTS: O(n log n) is fine for n = 10^6; O(n²) is not
// 48. NOT TESTING EDGE CASES: empty, single element, all equal, ties, reverse-sorted
// 49. NOT COMPARING WITH ALTERNATIVES: always check if DP or another paradigm is
//     more appropriate
// 50. FORGETTING THAT GREEDY IS A PARADIGM, NOT AN ALGORITHM: the same greedy
//     template applies to many problems with different criteria and feasibility checks


//============= 11. QUICK REFERENCE: GREEDY ALGORITHMS =========================================

// PROBLEM                     | GREEDY CHOICE                 | TIME        | OPTIMAL?
// ----------------------------|-------------------------------|-------------|----------
// Activity selection          | Earliest finish               | O(n log n)  | YES
// Interval partitioning       | Earliest start + min-heap     | O(n log n)  | YES
// Fractional knapsack         | Value/weight ratio            | O(n log n)  | YES
// 0/1 knapsack                | (any greedy criterion)        | —           | NO (DP)
// Huffman coding              | Merge two smallest            | O(n log n)  | YES
// Optimal merge pattern       | Merge two smallest            | O(n log n)  | YES
// Kruskal's MST               | Cheapest non-cycle edge       | O(E log E)  | YES
// Prim's MST                  | Cheapest edge to tree         | O(E log V)  | YES
// Dijkstra's shortest path    | Nearest unsettled node        | O(E log V)  | YES (non-neg)
// Bellman-Ford                | (not greedy — DP)             | O(VE)       | YES (neg ok)
// Job sequencing              | Highest profit + deadline     | O(n log n)  | YES
// Task scheduling (deadlines) | Earliest deadline             | O(n log n)  | YES
// Task scheduling (cooldown)  | Highest frequency             | O(n log n)  | YES
// Coin change (canonical)     | Largest coin                  | O(n)        | YES
// Coin change (general)       | Largest coin                  | O(n)        | NO (DP)
// Gas station                 | Greedy start + tank           | O(n)        | YES
// Jump game                   | Max reach                     | O(n)        | YES
// Min refueling stops         | Max-heap of fuel              | O(n log n)  | YES
// Meeting rooms               | Min-heap by end time          | O(n log n)  | YES
// Min platforms               | Sort + min-heap               | O(n log n)  | YES
// Vertex cover (approx)       | Maximal matching              | O(E)        | NO (2-approx)
// Set cover (approx)          | Max uncovered coverage        | O(n·m)      | NO (log n)
// TSP (nearest neighbor)      | Nearest unvisited city        | O(n²)       | NO (heuristic)
// TSP (MST 2-approx)          | MST preorder                  | O(n²)       | NO (2-approx)
// Graph coloring (first-fit)  | Smallest available color      | O(V+E)      | NO (Δ+1)
// Bin packing (first-fit)     | First bin that fits           | O(n²)       | NO (11/9)
// Load balancing (LPT)        | Longest processing time       | O(n log n)  | NO (4/3)
// Online caching (LRU)        | Evict least recently used     | O(1)/op     | NO (k-comp)
// Ski rental                  | Rent until cost > buy         | O(1)        | NO (2-comp)
// LIS                         | (naive greedy fails)          | —           | NO (DP)
// Maximum subarray            | (naive greedy fails)          | —           | NO (DP/Kadane)
// Regex matching              | (backtracking/DP)             | —           | NO (greedy)
// Optimal BST                 | (greedy fails)                | —           | NO (DP)
// Matrix chain multiplication | (greedy fails)                | —           | NO (DP)
// Edit distance               | (greedy fails)                | —           | NO (DP)
//
// GREEDY CHOICE CRITERIA BY PROBLEM:
//   - Activity selection:       earliest finish time
//   - Fractional knapsack:      highest value/weight ratio
//   - Huffman:                  two smallest frequencies
//   - Kruskal:                  cheapest edge (no cycle)
//   - Prim:                     cheapest edge to tree
//   - Dijkstra:                 smallest tentative distance
//   - Job sequencing:           highest profit (latest free slot)
//   - Task scheduling:          earliest deadline (or highest frequency)
//   - Coin change (canonical):  largest coin first
//   - Gas station:              restart after negative tank
//   - Jump game:                maximum reachable index
//   - Meeting rooms:            earliest ending room
//   - Vertex cover (2-approx):  maximal matching (any edge)
//   - Set cover (log n-approx): max uncovered elements
//   - TSP (2-approx):           MST preorder
//   - Graph coloring:           smallest available color
//   - Bin packing:              first/best fitting bin
//   - Load balancing:           least loaded machine
//
// WHEN GREEDY WORKS:
//   - Optimal substructure + greedy choice property
//   - Feasible sets form a matroid (Rado-Edmonds)
//   - Exchange argument succeeds
//   - "Greedy stays ahead" proof succeeds
//
// WHEN GREEDY FAILS:
//   - 0/1-like problems (indivisible items)
//   - Choices interact non-trivially
//   - Overlapping subproblems (need DP)
//   - NP-hard exact optimization (need approximation/exponential)
//   - Counterexample exists (test small examples!)
//
// DESIGN CHECKLIST:
//   [ ] Identify candidates (what can we choose?)
//   [ ] Choose a greedy criterion (what is "best"?)
//   [ ] Define feasibility check (when is a choice valid?)
//   [ ] Test on small examples vs brute force
//   [ ] Prove via exchange argument (or matroid)
//   [ ] Analyze time/space complexity
//   [ ] Optimize data structures (heap, union-find, sorting)
//   [ ] Handle edge cases (empty, ties, duplicates)
//   [ ] Verify on larger random inputs
//   [ ] Compare with DP/backtracking if greedy fails
//
// GREEDY vs OTHER PARADIGMS:
//   - Greedy vs DP:       greedy is faster but works on fewer problems
//   - Greedy vs Backtrack: greedy commits, backtracking explores
//   - Greedy vs D&C:      greedy picks one path, D&C splits into many
//   - Greedy vs Approx:   greedy is exact when it works; approximation has ratio
//   - Greedy vs Heuristic: greedy is proven optimal; heuristic has no guarantee
//
// FAMOUS GREEDY ALGORITHMS:
//   - Huffman coding (1952)
//   - Dijkstra's shortest path (1956)
//   - Kruskal's MST (1956)
//   - Prim's MST (1957)
//   - Activity selection / interval scheduling (1960s)
//   - Fractional knapsack (classic)
//   - Job sequencing (1960s)
//   - Greedy set cover (1970s, O(log n)-approx)
//   - Greedy vertex cover (2-approx)
//   - Greedy TSP (2-approx via MST, Christofides 3/2)
//   - Greedy graph coloring (Welsh-Powell, DSATUR — heuristics)
//   - Greedy bin packing (first-fit, best-fit, next-fit)
//   - Greedy scheduling (EDF, LPT, SPT)
//   - Greedy caching (LRU, LFU)
//   - Online algorithms (ski rental, online matching)
//
// MATROID STRUCTURES (greedy is ALWAYS optimal):
//   - Graphic matroid (forests) -> Kruskal's MST
//   - Uniform matroid (subsets of size <= k) -> top-k selection
//   - Partition matroid (at most one per group) -> group selection
//   - Linear matroid (linearly independent vectors)
//   - Transversal matroid (matchable sets)
//   - Co-graphic matroid (complements of spanning trees)
//
// GREEDY IN JAVASCRIPT:
//   - No built-in priority queue — implement MinHeap/MaxHeap (see Section 8)
//   - No built-in union-find — implement UnionFind (see Section 8.6)
//   - Array.prototype.sort for sorting (O(n log n))
//   - Map/Set for visited/uncovered tracking
//   - Math.max/Math.min for running bests
//   - Spread/rest for array operations