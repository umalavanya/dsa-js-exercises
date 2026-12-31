//----------------------------------------------------------------------------------------------
//-------------------------- Omega and Theta Notation in JavaScript ----------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// BIG O is only ONE of the asymptotic notations. The FULL family includes:
//   - O (Big O)          — UPPER bound      — "grows no faster than"
//   - Ω (Big Omega)      — LOWER bound      — "grows at least as fast as"
//   - Θ (Big Theta)      — TIGHT bound      — "grows at the same rate as"
//   - o (Little O)       — STRICT upper     — "grows strictly slower than"
//   - ω (Little Omega)   — STRICT lower     — "grows strictly faster than"
//
// This file focuses on Ω (Omega) and Θ (Theta), the COMPANION notations to Big O.
//
// WHY LEARN Ω AND Θ?
//   1.  O IS ONLY AN UPPER BOUND — it doesn't tell you if the bound is tight.
//   2.  Θ IS THE MOST INFORMATIVE — it pins down the exact growth rate.
//   3.  Ω IS ESSENTIAL FOR LOWER BOUNDS — "no algorithm can do better than Ω(n log n)".
//   4.  INTERVIEWS — expect you to distinguish O, Ω, Θ.
//   5.  RESEARCH — lower bounds (Ω) prove impossibility of faster algorithms.
//   6.  DESIGN — knowing both lower and upper bounds gives the FULL picture.
//
// HISTORICAL NOTE:
//   - 1894: Paul Bachmann introduces O (Big O)
//   - 1909: Edmund Landau adds o (little O)
//   - 1914: Hardy and Littlewood introduce Ω (Big Omega) and Θ (Big Theta)
//   - 1950s–70s: Computer scientists adopt the notation
//   - Today: O, Ω, Θ are universal in CS
//
// THE THREE NOTATIONS TOGETHER:
//   Given f(n) and g(n), with n → ∞:
//     O(g)  means  f(n) ≤ c · g(n)   for large n, some constant c > 0
//     Ω(g)  means  f(n) ≥ c · g(n)   for large n, some constant c > 0
//     Θ(g)  means  c₁ · g(n) ≤ f(n) ≤ c₂ · g(n)  for large n, constants c₁, c₂ > 0
//
// IN ONE PICTURE (f(n) = 3n² + 5n + 2, g(n) = n²):
//   Upper bound (O):  f(n) ≤ c · n²  for large n, c = 10  → O(n²)  ✓
//   Lower bound (Ω):  f(n) ≥ c · n²  for large n, c = 3   → Ω(n²)  ✓
//   Tight bound (Θ):  both hold                            → Θ(n²)  ✓
//
// NOTE: "f = O(g)" is technically WRONG notation (abuse of language) — O(g) is a
// CLASS (set of functions), so the correct form is "f ∈ O(g)". But in practice,
// everyone writes "f = O(g)" — accept this as convention.
//
// This file covers:
//   - Section 2: Ω (Big Omega) — lower bound notation
//   - Section 3: Θ (Big Theta) — tight bound notation
//   - Section 4: Formal definitions and proofs
//   - Section 5: Relationship between O, Ω, Θ
//   - Section 6: Computing Ω and Θ from code
//   - Section 7: Lower bounds in algorithm analysis (the primary use of Ω)
//   - Section 8: Common pitfalls
//   - Section 9: Quick reference


//============= 2. BIG OMEGA (Ω) — LOWER BOUND =========================================

// FORMAL DEFINITION:
//   f(n) = Ω(g(n))  iff  ∃ constants c > 0 and n₀ ≥ 0 such that
//     f(n) ≥ c · g(n)   for all n ≥ n₀
//
// IN PLAIN ENGLISH:
//   "f(n) grows AT LEAST AS FAST as g(n), up to a constant factor, for large n."
//   "f(n) is BOUNDED BELOW by g(n)."
//   "f(n) is Ω(g(n)) — the algorithm takes AT LEAST this much work."
//
// INTUITION:
//   Ω says "this is a LOWER BOUND on the complexity."
//   If an algorithm is Ω(n²), it takes at LEAST quadratic time — could be more.
//   If you can't do better than Ω(n log n), that's a LOWER BOUND on the problem.
//
// EXAMPLES:
//   3n² + 5n + 2 = Ω(n²)    (pick c = 3, n₀ = 1)
//   3n² + 5n + 2 = Ω(n)     (pick c = 1, n₀ = 1)
//   3n² + 5n + 2 = Ω(log n) (also true — but loose)
//   3n² + 5n + 2 ≠ Ω(n³)    (no c works — n³ outgrows n²)
//
// THE TIGHTEST Ω IS THE MOST INFORMATIVE:
//   Among all valid Ω bounds, the LARGEST g(n) is the tightest lower bound.
//   For 3n² + 5n + 2, the tightest Ω is Ω(n²) (not Ω(n³) — that's false).
//
// LOWER BOUNDS ARE ABOUT PROBLEMS, NOT JUST ALGORITHMS:
//   - "Any comparison sort must take Ω(n log n) comparisons" — PROBLEM lower bound
//   - "This specific algorithm is Ω(n log n)" — ALGORITHM lower bound
//   - Ω is used to prove IMPOSSIBILITY — "no algorithm can be faster than Ω(n log n)"
//
// COMMON USES OF Ω:
//   1.  LOWER BOUND PROOFS: "sorting requires Ω(n log n) comparisons"
//   2.  OPTIMALITY CLAIMS: "this algorithm is optimal because it achieves the Ω lower bound"
//   3.  WORST-CASE ANALYSIS: "in the worst case, quick sort takes Ω(n²)"
//   4.  BEST-CASE ANALYSIS: "in the best case, bubble sort takes Ω(n)"
//   5.  AVERAGE-CASE ANALYSIS: "hash table average lookup is Ω(1)"
//   6.  PROBLEM CLASSIFICATION: "3-SAT is Ω(2^n)" (under ETH — not just NP-hard)
//   7.  SPEEDUP LIMITS: "matrix multiplication is Ω(n²)" (trivial lower bound)
//   8.  DECISION TREE LOWER BOUNDS: information-theoretic arguments
//
// HOW TO PROVE f(n) = Ω(g(n)):
//   1.  Find constants c > 0 and n₀ ≥ 0
//   2.  Show: for all n ≥ n₀, f(n) ≥ c · g(n)
//   3.  Done
//
// EXAMPLES:
//
// EXAMPLE 1 — 3n² + 5n + 2 = Ω(n²):
//   Choose c = 3, n₀ = 1.
//   For n ≥ 1:  3n² + 5n + 2 ≥ 3n²  ✓
//   So f = Ω(n²).
//
// EXAMPLE 2 — 3n² + 5n + 2 = Ω(n):
//   Choose c = 3, n₀ = 1.
//   For n ≥ 1:  3n² + 5n + 2 ≥ 3n² ≥ 3n  ✓ (since n ≥ 1 implies n² ≥ n)
//   So f = Ω(n). (But Ω(n²) is tighter.)
//
// EXAMPLE 3 — 3n² + 5n + 2 ≠ Ω(n³):
//   Suppose there exist c > 0, n₀ such that 3n² + 5n + 2 ≥ c·n³ for all n ≥ n₀.
//   Divide by n²: 3 + 5/n + 2/n² ≥ c·n.
//   As n → ∞, LHS → 3, RHS → ∞. Contradiction for large n.
//   So no such c, n₀ exist. Therefore 3n² + 5n + 2 ≠ Ω(n³).
//
// EXAMPLE 4 — log(n!) = Ω(n log n):
//   By Stirling's approximation: n! ≈ √(2πn) · (n/e)^n
//   So log(n!) ≈ (1/2)log(2πn) + n·log(n) - n·log(e)
//   = n·log n - n·log e + (1/2)log(2πn)
//   ≈ n·log n   for large n.
//   So log(n!) = Ω(n log n).
//   This is used to PROVE comparison sort lower bound Ω(n log n)!
//
// EXAMPLE 5 — binary search is Ω(1), O(log n):
//   Best case: target is at middle → 1 comparison → Ω(1).
//   Worst case: target at end or not present → log n comparisons → O(log n).
//   Both bounds differ — binary search is NOT Θ(log n) in worst case? Actually
//   it IS Θ(log n) — because best case is a SPECIAL input, not general.
//   Wait — best case Ω(1) applies to "at least 1 comparison for the best input".
//   Ω(1) is the lower bound for the BEST CASE. Ω(log n) is the lower bound for
//   the WORST CASE (actually Θ(log n) for worst case).
//   Important to distinguish WHICH CASE you're analyzing.
//
// EXAMPLE 6 — hash table lookup is Ω(1):
//   For any lookup, at least 1 operation (the hash computation) is done.
//   So hash table lookup is Ω(1). (Also O(1) average — so Θ(1) average.)

//---------------- 2.1 Ω in Practice — Common Uses -----------------
//
// LOWER BOUND ON A PROBLEM (important!):
//   "Sorting requires Ω(n log n) comparisons" — means NO algorithm can sort
//   (using only comparisons) in less than n log n comparisons.
//   This is an ADVERSARY ARGUMENT / INFORMATION-THEORETIC proof.
//
// LOWER BOUND ON AN ALGORITHM (for a specific case):
//   - Bubble sort worst case: Ω(n²) — the algorithm takes at least n² work
//   - Quick sort worst case: Ω(n²)
//   - Binary search worst case: Ω(log n)
//   - Linear search worst case: Ω(n)
//   - Linear search best case: Ω(1) (target at position 0)
//
// USE OF Ω IN OPTIMALITY PROOFS:
//   "We have an algorithm for sorting in O(n log n) (merge sort),
//    AND we have a lower bound Ω(n log n) for the sorting problem,
//    THEREFORE merge sort is ASYMPTOTICALLY OPTIMAL."
//
// THE KEY INSIGHT:
//   - O gives the UPPER bound (algorithm's runtime)
//   - Ω gives the LOWER bound (problem's difficulty)
//   - When they MATCH, you have the OPTIMAL algorithm (Θ bound)
//
// EXAMPLES OF Ω LOWER BOUNDS (problem difficulty):
//   - Sorting (comparison): Ω(n log n) — provable via decision tree
//   - Element uniqueness: Ω(n log n) — same reason
//   - Closest pair: Ω(n log n) — in the algebraic decision tree model
//   - Convex hull: Ω(n log n) — same
//   - Matrix multiplication: Ω(n²) — trivial (output size n²); best known is ω < 2.373
//   - Searching (unsorted): Ω(n) — must examine all elements
//   - Searching (sorted): Ω(log n) — decision tree argument
//   - Selection (median): Ω(n) — adversary argument
//   - Primality: Ω(log n) — must read the input
//   - Regex match: Ω(n) — must read the input
//   - Graph connectivity: Ω(V + E) — must examine all vertices/edges
//   - 3-SAT: Ω(2^n) (under ETH, Exponential Time Hypothesis)
//   - TSP: Ω(n!) for brute force; but better algorithms exist (Held-Karp O(n²2^n))


//============= 3. BIG THETA (Θ) — TIGHT BOUND =========================================

// FORMAL DEFINITION:
//   f(n) = Θ(g(n))  iff  ∃ constants c₁ > 0, c₂ > 0, and n₀ ≥ 0 such that
//     c₁ · g(n) ≤ f(n) ≤ c₂ · g(n)   for all n ≥ n₀
//
// EQUIVALENTLY:
//   f(n) = Θ(g(n))  iff  f(n) = O(g(n)) AND f(n) = Ω(g(n))
//
// IN PLAIN ENGLISH:
//   "f(n) and g(n) grow AT THE SAME RATE, up to constant factors, for large n."
//   "f(n) is BOUNDED BELOW AND ABOVE by g(n) (up to constants)."
//   "g(n) is a TIGHT BOUND for f(n)."
//
// INTUITION:
//   Θ says "this is THE complexity of the algorithm — it's exactly this."
//   If an algorithm is Θ(n log n), it takes about n log n work (up to constants).
//   NOT O(n²) (too loose), NOT Ω(n) (too weak) — Θ(n log n) is the exact class.
//
// EXAMPLES:
//   3n² + 5n + 2 = Θ(n²)    — tight bound (both O and Ω)
//   3n² + 5n + 2 ≠ Θ(n³)    — n³ is too loose (not a lower bound)
//   3n² + 5n + 2 ≠ Θ(n)     — n is too weak (not an upper bound)
//   3n² + 5n + 2 = Θ(n²)    — THE tight bound
//
// EXAMPLES WITH O AND Ω TOGETHER:
//   2n + 3 = Θ(n)      because 2n ≤ 2n+3 ≤ 3n for large n (c₁=2, c₂=3)
//   n² + n = Θ(n²)     because n² ≤ n²+n ≤ 2n² for n ≥ 1 (c₁=1, c₂=2)
//   n log n + n = Θ(n log n)  because n log n ≤ ... ≤ 2n log n for n ≥ 2
//   log₂ n = Θ(log₁₀ n)  because log₂ n = log₁₀ n / log₁₀ 2 — change of base is constant
//
// WHY Θ IS THE MOST USEFUL NOTATION:
//   1.  It's the MOST INFORMATIVE — tells you the exact growth class
//   2.  When people say "this algorithm is O(n log n)" informally, they often MEAN Θ
//   3.  Sorting algorithms are usually stated as Θ(n log n) — merge sort is Θ(n log n)
//   4.  Lower and upper bounds together — no ambiguity
//   5.  Optimality claims are Θ claims: "merge sort is Θ(n log n) — optimal for comparison sort"
//
// WHEN Θ DOES NOT EXIST:
//   - Algorithm has different O and Ω (e.g., quick sort: O(n²) worst, Ω(n log n) avg)
//     → not a SINGLE Θ class; state BOTH O and Ω
//   - Best/worst/average cases differ widely → state per case
//   - When O and Ω are different, no Θ exists for that case
//
// HOW TO PROVE f(n) = Θ(g(n)):
//   METHOD 1 (direct):
//     Find c₁, c₂ > 0 and n₀ such that c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀.
//   METHOD 2 (via O and Ω):
//     Prove f(n) = O(g(n)) AND f(n) = Ω(g(n)).
//     Then conclude f(n) = Θ(g(n)).
//
// EXAMPLES:
//
// EXAMPLE 1 — 3n² + 5n + 2 = Θ(n²):
//   Upper: 3n² + 5n + 2 ≤ 3n² + 5n² + 2n² = 10n² for n ≥ 1 (c₂ = 10)
//   Lower: 3n² + 5n + 2 ≥ 3n² for n ≥ 0 (c₁ = 3)
//   Therefore Θ(n²). ✓
//
// EXAMPLE 2 — n² - n = Θ(n²):
//   Upper: n² - n ≤ n² for n ≥ 1 (c₂ = 1)
//   Lower: n² - n ≥ n²/2 for n ≥ 2 (c₁ = 1/2)
//   Therefore Θ(n²). ✓
//
// EXAMPLE 3 — 2^n = Θ(2^n):
//   Trivially, c₁ = c₂ = 1. Θ(2^n). ✓
//
// EXAMPLE 4 — 2^n ≠ Θ(3^n):
//   Suppose 2^n = Θ(3^n). Then 2^n / 3^n = (2/3)^n = c for all large n — but
//   (2/3)^n → 0, not a constant. Contradiction. So 2^n ≠ Θ(3^n).
//   (Exponential bases MATTER — they're not equivalent! Unlike log bases.)
//
// EXAMPLE 5 — log₂ n = Θ(log₁₀ n):
//   log₂ n = log₁₀ n / log₁₀ 2 ≈ 3.32 · log₁₀ n.
//   So log₂ n = 3.32 · log₁₀ n — both Θ(log n).
//   (Log bases don't matter — they're constant factors.)
//
// EXAMPLE 6 — n! = Θ(n!):
//   Trivially. But n! = O(n^n) and n! = Ω((n/e)^n) — these are useful bounds.
//
// EXAMPLE 7 — log(n!) = Θ(n log n):
//   By Stirling's approximation: log(n!) = n log n - n log e + O(log n)
//   Upper: log(n!) ≤ n log n (since log(n!) = log(n·(n-1)·...·1) ≤ log(n^n) = n log n)
//   Lower: log(n!) ≥ n log n - n log e (via Stirling) = n log n - O(n) = Ω(n log n)
//   Therefore Θ(n log n). ✓
//
// EXAMPLE 8 — Polynomial vs Polynomial: 3n² + 5n + 2 = Θ(n²), NOT Θ(n³):
//   For Θ(n³): need c₁·n³ ≤ 3n² + 5n + 2 — fails for large n (n³ grows faster)
//   So 3n²+5n+2 ≠ Θ(n³). Θ(n²) is the tight bound. ✓
//
// EXAMPLE 9 — Constant: 42 = Θ(1):
//   c₁ = c₂ = 42, g(n) = 1. Then c₁·1 ≤ 42 ≤ c₂·1 → 42 ≤ 42 ≤ 42. ✓
//   Any constant function is Θ(1).
//
// EXAMPLE 10 — Same algorithm, different cases:
//   Insertion sort:
//   - Best case (already sorted): Ω(n) AND O(n) → Θ(n)
//   - Worst case (reverse sorted): Ω(n²) AND O(n²) → Θ(n²)
//   - Average case: Θ(n²)
//   So insertion sort is NOT a single Θ class — state per case.
//   Typically: "insertion sort is O(n²) worst, Ω(n) best"
//
// EXAMPLE 11 — Recursive:
//   Merge sort: T(n) = 2T(n/2) + Θ(n)
//   Master Theorem Case 2: T(n) = Θ(n log n). ✓
//
// EXAMPLE 12 — Hash table:
//   Average lookup: Θ(1) — both O(1) and Ω(1) average case.
//   Worst lookup: Θ(n) — all keys collide.
//   State the case!

//---------------- 3.1 When People Say "O" but Mean "Θ" -----------------
// In practice, people often say "O(n log n)" when they mean "Θ(n log n)".
// This is technically imprecise but extremely common.
//
// FORMAL vs INFORMAL:
//   Informal: "Merge sort is O(n log n)" — often meaning Θ(n log n)
//   Formal:   "Merge sort is Θ(n log n)" — accurate
//   Formal:   "Merge sort is O(n log n) AND Ω(n log n)" — very precise
//
// WHEN TO BE PRECISE:
//   - In interviews: distinguish O (upper), Ω (lower), Θ (tight)
//   - In academic writing: use the tightest valid bound
//   - In optimization claims: "this is optimal" requires Θ (both bounds match)
//   - In lower bound discussions: Ω is essential
//
// WHEN TO BE INFORMAL:
//   - Casual conversation
//   - When the tight bound is obvious (e.g., "loop is O(n)")
//   - When talking about upper bound is the intent (e.g., "sorting is at most O(n log n)")
//
// BEST PRACTICE: use Θ for the tight bound when known; use O when discussing
// the upper bound (algorithm's actual complexity); use Ω for lower bounds.
//
// DEMO — Comparing O, Ω, Θ for the same function:
function illustrateNotations() {
  const f = (n) => 3 * n * n + 5 * n + 2 ;
  const g = (n) => n * n ;
  // Check O: f(n) ≤ c · g(n) for large n
  const isO = (() => {
    const c = 10, n0 = 1 ;
    for (let n = n0; n <= 1000; n++) {
      if (f(n) > c * g(n)) return false ;
    }
    return true ;
  })() ;
  // Check Ω: f(n) ≥ c · g(n) for large n
  const isOmega = (() => {
    const c = 3, n0 = 1 ;
    for (let n = n0; n <= 1000; n++) {
      if (f(n) < c * g(n)) return false ;
    }
    return true ;
  })() ;
  // Check Θ: both O and Ω hold
  const isTheta = isO && isOmega ;
  return { O: isO, Omega: isOmega, Theta: isTheta } ;
}
console.log(illustrateNotations()) ;   // { O: true, Omega: true, Theta: true }


//============= 4. FORMAL DEFINITIONS AND PROOFS =========================================

//---------------- 4.1 Formal Definitions -----------------
// O — Big O (upper bound):
//   f(n) = O(g(n))  iff  ∃ c > 0, n₀ ≥ 0:  ∀ n ≥ n₀, 0 ≤ f(n) ≤ c · g(n)
//
// Ω — Big Omega (lower bound):
//   f(n) = Ω(g(n))  iff  ∃ c > 0, n₀ ≥ 0:  ∀ n ≥ n₀, 0 ≤ c · g(n) ≤ f(n)
//
// Θ — Big Theta (tight bound):
//   f(n) = Θ(g(n))  iff  ∃ c₁, c₂ > 0, n₀ ≥ 0:  ∀ n ≥ n₀,
//                            c₁ · g(n) ≤ f(n) ≤ c₂ · g(n)
//
// o — Little O (strict upper bound):
//   f(n) = o(g(n))  iff  ∀ c > 0, ∃ n₀ ≥ 0:  ∀ n ≥ n₀, 0 ≤ f(n) < c · g(n)
//   (Equivalently: lim_{n→∞} f(n)/g(n) = 0)
//
// ω — Little Omega (strict lower bound):
//   f(n) = ω(g(n))  iff  ∀ c > 0, ∃ n₀ ≥ 0:  ∀ n ≥ n₀, 0 ≤ c · g(n) < f(n)
//   (Equivalently: lim_{n→∞} f(n)/g(n) = ∞)
//
// NOTE: "≤" vs "<" distinguishes O from o, and Ω from ω:
//   O(g): f(n) ≤ c·g(n)  (may equal)
//   o(g): f(n) < c·g(n)  (strictly less, for ALL c > 0)
//   Ω(g): f(n) ≥ c·g(n)  (may equal)
//   ω(g): f(n) > c·g(n)  (strictly greater, for ALL c > 0)
//
// NOTE: The "0 ≤" ensures non-negative functions — standard in complexity analysis.
//
// LIMIT-BASED EQUIVALENCES (for positive functions):
//   lim f(n)/g(n) = L (finite, L > 0)  →  f = Θ(g)
//   lim f(n)/g(n) = 0                  →  f = o(g) (also f = O(g), not Ω(g))
//   lim f(n)/g(n) = ∞                  →  f = ω(g) (also f = Ω(g), not O(g))
//   lim f(n)/g(n) = L (finite, L ≥ 0)  →  f = O(g)
//   lim f(n)/g(n) = L (finite or ∞, L > 0) → f = Ω(g)

//---------------- 4.2 Proof Techniques -----------------
//
// PROVING O (upper bound):
//   1.  Find c > 0 and n₀ ≥ 0
//   2.  Show: for all n ≥ n₀, f(n) ≤ c · g(n)
//   3.  Done
//
// PROVING Ω (lower bound):
//   1.  Find c > 0 and n₀ ≥ 0
//   2.  Show: for all n ≥ n₀, f(n) ≥ c · g(n)
//   3.  Done
//
// PROVING Θ (tight bound):
//   Option 1: find c₁, c₂, n₀ and show c₁·g(n) ≤ f(n) ≤ c₂·g(n) for n ≥ n₀
//   Option 2: prove O and Ω separately → conclude Θ
//
// PROVING NOT O (not an upper bound):
//   1.  Assume f(n) = O(g(n)) — there exist c, n₀
//   2.  Derive contradiction: for large n, f(n) > c·g(n) regardless of c
//   3.  Common technique: take the LIMIT — if lim f(n)/g(n) = ∞, then not O(g)
//
// PROVING NOT Ω (not a lower bound):
//   1.  Assume f(n) = Ω(g(n))
//   2.  Derive contradiction: lim f(n)/g(n) = 0 → not Ω(g)
//
// PROVING NOT Θ:
//   Show either f ≠ O(g) or f ≠ Ω(g). Then f ≠ Θ(g).
//
// EXAMPLE PROOFS:
//
// PROOF — 3n² + 5n + 2 = O(n²):
//   Need c, n₀ with 3n² + 5n + 2 ≤ c·n² for n ≥ n₀.
//   Choose c = 10, n₀ = 1.
//   For n ≥ 1: 3n² + 5n + 2 ≤ 3n² + 5n² + 2n² = 10n²  (since n ≤ n², 1 ≤ n² for n≥1)
//   ✓ Done.
//
// PROOF — 3n² + 5n + 2 = Ω(n²):
//   Need c, n₀ with 3n² + 5n + 2 ≥ c·n² for n ≥ n₀.
//   Choose c = 3, n₀ = 1.
//   For n ≥ 1: 3n² + 5n + 2 ≥ 3n²  (since 5n + 2 > 0 for n ≥ 0)
//   ✓ Done.
//
// PROOF — 3n² + 5n + 2 = Θ(n²):
//   From above: O(n²) AND Ω(n²) → Θ(n²).  ✓
//
// PROOF — 3n² + 5n + 2 ≠ Ω(n³):
//   Suppose Ω(n³): ∃ c > 0, n₀ such that 3n² + 5n + 2 ≥ c·n³ for n ≥ n₀.
//   Divide by n²: 3 + 5/n + 2/n² ≥ c·n.
//   As n → ∞, LHS → 3, RHS → ∞. Contradiction for large n.
//   So no such c, n₀ exist. Therefore not Ω(n³).  ✓
//
// PROOF — lim technique:
//   For f(n) = 3n² + 5n + 2, g(n) = n²:
//     lim f(n)/g(n) = lim (3 + 5/n + 2/n²) = 3 (finite, positive)
//     → f = Θ(g) — confirms Θ(n²). ✓
//   For f(n) = 3n² + 5n + 2, g(n) = n³:
//     lim f(n)/g(n) = lim (3/n + 5/n² + 2/n³) = 0
//     → f = o(g) — f is STRICTLY SLOWER than n³. ✓
//   For f(n) = 3n² + 5n + 2, g(n) = n:
//     lim f(n)/g(n) = lim (3n + 5 + 2/n) = ∞
//     → f = ω(g) — f is STRICTLY FASTER than n. ✓
//
// PROOF — TRANSCENDENTAL FUNCTION COMPARISON:
//   log n vs n:
//     lim log n / n = 0 → log n = o(n) → log n = O(n) but NOT Ω(n)
//   n vs n log n:
//     lim n / (n log n) = lim 1 / log n = 0 → n = o(n log n)
//   n log n vs n²:
//     lim (n log n) / n² = lim log n / n = 0 → n log n = o(n²)
//   2^n vs n!:
//     n! grows FASTER than 2^n — n! = ω(2^n)
//     For n ≥ 4, n! ≥ 2^n.
//   2^n vs 2^(n/2):
//     2^(n/2) = (√2)^n, 2^n = 2^n → 2^n = ω(2^(n/2))
//   2^n vs n^100:
//     lim n^100 / 2^n = 0 → n^100 = o(2^n) — exponential dominates polynomial
//   2^(2n) vs 2^n:
//     2^(2n) = (2^n)² — 2^(2n) = ω(2^n)
//   n! vs n^n:
//     lim n! / n^n = lim (n/n)·((n-1)/n)·...·(1/n) = 0 → n! = o(n^n)

//---------------- 4.3 The "Limit" Rule — Most Practical Technique -----------------
// For positive functions f, g:
//   L = lim_{n→∞} f(n)/g(n)  (may be 0, ∞, or a positive finite number)
//
//   L = 0:      f = o(g)  →  f = O(g), NOT Ω(g)
//   0 < L < ∞:  f = Θ(g)  →  f = O(g) AND f = Ω(g)
//   L = ∞:      f = ω(g)  →  f = Ω(g), NOT O(g)
//
// This is the EASIEST way to establish the relationship — just take the limit
// using L'Hôpital's rule or algebraic simplification.
//
// DEMO — Limit-based classification:
function classifyByLimit(f, g, nValues = [10, 100, 1000, 10000, 100000]) {
  const ratios = nValues.map(n => f(n) / g(n)) ;
  const last = ratios[ratios.length - 1] ;
  const first = ratios[0] ;
  // If ratio is growing → f = ω(g) (or ≥ Ω)
  // If ratio is shrinking → f = o(g) (or ≤ O)
  // If ratio is stable → f = Θ(g)
  if (Math.abs(last - first) / Math.abs(first) < 0.01) {
    return { relation: "Θ", note: "ratio is constant" } ;
  }
  if (last > first * 10) {
    return { relation: "ω (Ω)", note: "ratio grows — f is faster" } ;
  }
  if (last < first / 10) {
    return { relation: "o (O)", note: "ratio shrinks — f is slower" } ;
  }
  return { relation: "unclear from samples", note: "need exact analysis" } ;
}
console.log(classifyByLimit(n => n * n, n => n * n)) ;         // Θ
console.log(classifyByLimit(n => n * n * n, n => n * n)) ;     // ω
console.log(classifyByLimit(n => n, n => n * n)) ;             // o
console.log(classifyByLimit(n => n * Math.log2(n), n => n * n)) ; // o
console.log(classifyByLimit(n => 2 * n, n => n)) ;             // Θ (constant ratio)


//============= 5. RELATIONSHIP BETWEEN O, Ω, Θ =========================================

// THE FUNDAMENTAL RELATIONSHIPS:
//
//   f = Θ(g)  ⟺  f = O(g) AND f = Ω(g)
//   f = O(g)  ⟺  f = Θ(g) OR f = o(g)
//   f = Ω(g)  ⟺  f = Θ(g) OR f = ω(g)
//
// VISUALIZATION:
//
//              f(n)
//               ↑
//               |          /   f(n) = Θ(g(n))
//               |         /   (bounded above and below by c₁g, c₂g)
//               |  ┌─────┐
//               |  │     │   ← Θ(g): f is between these curves
//               |  │  f  │
//               |  └─────┘
//               |         \
//               |          \  g(n) × c₂
//               |           \
//               +—————→ n
//
//       f(n)
//        ↑        /   f(n) = O(g(n)) — f stays BELOW c·g(n)
//        |       /
//        |      /  ← f(n)
//        |     /
//        |    /      ← c·g(n) (upper bound — may be loose)
//        |   /
//        +—————→ n
//
//       f(n)
//        ↑        /   f(n) = Ω(g(n)) — f stays ABOVE c·g(n)
//        |       /  ← f(n)
//        |      /
//        |     /      ← c·g(n) (lower bound — may be loose)
//        |    /
//        |   /
//        +—————→ n
//
// TRUTH TABLE:
//   f = O(g)  AND  f = Ω(g)   →   f = Θ(g)
//   f = O(g)  AND  f ≠ Ω(g)   →   f = o(g)  (strictly slower)
//   f ≠ O(g)  AND  f = Ω(g)   →   f = ω(g)  (strictly faster)
//   f ≠ O(g)  AND  f ≠ Ω(g)   →   f and g are INCOMPARABLE (e.g., f(n) = n,
//                                 g(n) = n² for odd n, n for even n — rare)
//
// EXAMPLES:
//   f(n) = 3n² + 5n + 2, g(n) = n²:
//     f = O(g) ✓, f = Ω(g) ✓ → f = Θ(g)
//
//   f(n) = 3n² + 5n + 2, g(n) = n³:
//     f = O(g) ✓ (n² ≤ n³ for n≥1), f = Ω(g) ✗ → f = o(g)
//     (f is STRICTLY SLOWER than g — so O(g) holds but is LOOSE)
//
//   f(n) = 3n² + 5n + 2, g(n) = n:
//     f = O(g) ✗ (n² > c·n for large n), f = Ω(g) ✓ → f = ω(g)
//     (f is STRICTLY FASTER than g — so Ω(g) holds but is LOOSE)
//
//   f(n) = 3n² + 5n + 2, g(n) = n² log n:
//     f = O(g) ✓ (n² ≤ n² log n for large n), f = Ω(g) ✗ → f = o(g)
//
//   f(n) = 3n² + 5n + 2, g(n) = √n:
//     f = O(g) ✗, f = Ω(g) ✓ → f = ω(g)

//---------------- 5.1 O vs Ω vs Θ — The Same Function, Different Bounds -----------------
// DEMO — The SAME function f(n) = 3n² + 5n + 2 has MANY valid bounds:
//
//   BOUND     | VALID?  | NOTES
//   ----------|---------|----------------------------------------------
//   O(n³)     | YES     | Loose upper bound (n³ grows faster)
//   O(n²)     | YES     | TIGHT upper bound  ← "the O bound" (loose)
//   O(n)      | NO      | Lower than f
//   O(log n)  | NO      | Way too low
//   Ω(n)      | YES     | Loose lower bound (n grows slower)
//   Ω(n²)     | YES     | TIGHT lower bound  ← "the Ω bound" (loose)
//   Ω(n³)     | NO      | Upper than f
//   Ω(log n)  | YES     | Way too low (trivially true)
//   Θ(n²)     | YES     | TIGHT both ways — THE exact class
//   Θ(n³)     | NO      | n³ is not a lower bound
//   Θ(n)      | NO      | n is not an upper bound
//   o(n³)     | YES     | Strictly below n³
//   o(n²)     | NO      | Not strictly below n² (they're same class)
//   ω(n)      | YES     | Strictly above n
//   ω(n²)     | NO      | Not strictly above n²
//
// KEY INSIGHT:
//   - O and Ω are LOOSE (there are many valid bounds)
//   - Θ is TIGHT (unique up to constants)
//   - The "right" O is the TIGHTEST O (which equals Θ)
//   - The "right" Ω is the TIGHTEST Ω (which equals Θ)
//   - When O and Ω match, you have Θ — no ambiguity

//---------------- 5.2 The "Optimality Sandwich" -----------------
// To prove an algorithm is OPTIMAL for a problem:
//   1.  Prove the algorithm's complexity:  T_alg(n) = O(f(n))
//   2.  Prove the problem's lower bound:   T_problem(n) = Ω(f(n))
//   3.  Since T_alg ≥ T_problem:  T_alg(n) = Θ(f(n))
//   4.  Conclude: the algorithm is asymptotically optimal.
//
// EXAMPLE — Comparison sort:
//   1.  Merge sort runs in O(n log n) — UPPER bound
//   2.  Any comparison sort requires Ω(n log n) comparisons — LOWER bound
//   3.  So merge sort is Θ(n log n) — OPTIMAL
//   4.  No comparison sort can beat O(n log n)
//
// EXAMPLE — Selection (find median):
//   1.  Median-of-medians runs in O(n) — UPPER bound
//   2.  Any algorithm that finds the median requires Ω(n) comparisons — LOWER bound
//       (adversary argument: adversary must be asked about all elements)
//   3.  So median-of-medians is Θ(n) — OPTIMAL
//
// EXAMPLE — Searching in a sorted array:
//   1.  Binary search is O(log n) — UPPER bound
//   2.  Any comparison-based search in sorted array requires Ω(log n) — LOWER bound
//       (decision tree: 2^k leaves for n possibilities → k ≥ log n)
//   3.  So binary search is Θ(log n) — OPTIMAL
//
// EXAMPLE — Matrix multiplication:
//   1.  Naive matrix multiply is O(n³)
//   2.  Strassen is O(n^2.807)
//   3.  Best known is O(n^2.373) (Coppersmith-Winograd + improvements)
//   4.  Trivial lower bound is Ω(n²) (output size)
//   5.  No tight Θ bound known — big open problem!
//   6.  Improvement is still possible (not optimal)

//---------------- 5.3 Case-Specific Analysis (Worst / Best / Average) -----------------
// For ONE algorithm, O, Ω, and Θ can differ per CASE:
//
// QUICK SORT:
//   - Worst case:  Θ(n²) — sorted input with bad pivot
//   - Average case: Θ(n log n) — random input or randomized pivot
//   - Best case:    Θ(n log n) — balanced partition at every level (or Ω(n log n))
//
// BUBBLE SORT:
//   - Worst case:  Θ(n²)
//   - Average case: Θ(n²)
//   - Best case:    Θ(n) — already sorted (with early-exit variant)
//
// LINEAR SEARCH:
//   - Worst case:  Θ(n) — target not found / last element
//   - Average case: Θ(n) — average position n/2
//   - Best case:    Θ(1) — target is first element
//
// HASH TABLE LOOKUP (expected):
//   - Average:    Θ(1)
//   - Worst:      Θ(n) — all keys collide
//   - Best:       Θ(1)
//
// WHEN SPECIFYING COMPLEXITY OF AN ALGORITHM:
//   ALWAYS state which case — and use the appropriate notation.
//   Common conventions:
//     - "Algorithm X is O(f(n))" — usually means WORST CASE upper bound
//     - "Algorithm X is Θ(f(n))" — usually means tight bound for a specific case
//     - "Algorithm X is Ω(f(n))" — usually means worst-case lower bound, or
//       a specific case's lower bound
//
// Be explicit: "quicksort is Θ(n log n) average, Θ(n²) worst case".


//============= 6. COMPUTING Ω AND Θ FROM CODE =========================================

// The same loop/recursion patterns from Big O apply. The KEY DIFFERENCES:
//
// For Ω (lower bound):
//   - Find a path through the algorithm that does the LEAST work
//   - Or prove the algorithm always does AT LEAST f(n) work
//   - Focus on BEST CASE for the algorithm
//   - Or prove a PROBLEM lower bound (adversary, information theory)
//
// For Θ (tight bound):
//   - Prove BOTH O and Ω
//   - Often easier: count exact operations, then express as Θ
//   - For non-worst cases, determine per case
//
// TYPICAL ANALYSIS:
//   - Count exact T(n) (e.g., T(n) = 3n² + 5n + 2)
//   - The Θ class is the DOMINANT term (e.g., Θ(n²))
//   - O and Ω follow from Θ (Θ ⊆ O ∩ Ω)
//   - If exact count is hard, use loop structure:
//     - Nested loops → count iterations exactly (sum series)
//     - Recursion → solve recurrence (Master Theorem or tree)

//---------------- 6.1 Loop Analysis — Exact Counts -----------------
// DEMO — Analyze loops exactly:

// LOOP 1 — Simple for loop:
function loop1(n) {
  for (let i = 0; i < n; i++) { /* O(1) */ }
}
// Iterations: n. Total: n · O(1) = Θ(n).

// LOOP 2 — Nested for loops:
function loop2(n) {
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) { /* O(1) */ }
  }
}
// Iterations: n × n = n². Total: Θ(n²).

// LOOP 3 — Triangular nested:
function loop3(n) {
  for (let i = 0; i < n; i++) {
    for (let j = i; j < n; j++) { /* O(1) */ }
  }
}
// Iterations: n + (n-1) + ... + 1 = n(n+1)/2.
// T(n) = n(n+1)/2 = (1/2)n² + (1/2)n.
// Θ: dominant term is n² → Θ(n²).
// O(n²) and Ω(n²) both hold.

// LOOP 4 — Halving:
function loop4(n) {
  let i = n ;
  while (i > 1) { i = Math.floor(i / 2) ; }
}
// Iterations: log₂ n. Total: Θ(log n).

// LOOP 5 — Two sequential loops:
function loop5(n) {
  for (let i = 0; i < n; i++) { /* O(1) */ }     // Θ(n)
  for (let j = 0; j < n; j++) { /* O(1) */ }     // Θ(n)
}
// Total: Θ(n) + Θ(n) = Θ(n) — the sum of two Θ(n) is Θ(n) (not Θ(2n) —
// 2 is a constant, and Θ ignores constants: Θ(2n) = Θ(n)).
// BUT careful: O(n) + O(n) = O(n), Ω(n) + Ω(n) = Ω(n) — these are fine.
// What you CANNOT do:  Θ(n) + Θ(n) = Θ(2n) is TRUE but Θ(2n) = Θ(n) — same class.

// LOOP 6 — Conditional inside loop (constant branches):
function loop6(n) {
  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) { /* O(1) */ }
    else { /* O(1) */ }
  }
}
// Each iteration does Θ(1) work (regardless of branch — both branches are O(1)).
// Total: Θ(n).

// LOOP 7 — Conditional with different complexities:
function loop7(n) {
  for (let i = 0; i < n; i++) {
    if (i < n / 2) {
      // O(1)
    } else {
      for (let j = 0; j < n; j++) { /* O(1) */ }   // O(n) on half the iterations
    }
  }
}
// Half iterations do O(1), half do O(n).
// Worst-case T(n) = (n/2)·1 + (n/2)·n = n/2 + n²/2 = Θ(n²).
// (Worst case dominates; best case is Θ(n).)
// For WORST CASE: Θ(n²).
// For AVERAGE CASE (if random input): still Θ(n²).
// This is why worst-case is often quoted: the worst branch dominates.

//---------------- 6.2 Recursion — Solving Recurrences -----------------
// For a recursive function, write T(n) = a·T(n/b) + f(n), then:
//   - Solve via Master Theorem (for standard form)
//   - Solve via recursion tree (any form)
//   - Solve via substitution (guess + prove)
//
// The solution gives T(n) — then identify the Θ class.

// EXAMPLE — Factorial:
function factorial(n) {
  if (n <= 1) return 1 ;
  return n * factorial(n - 1) ;
}
// T(n) = T(n-1) + O(1). Iterating: T(n) = Θ(n).
// Also O(n) and Ω(n). Tight bound: Θ(n).

// EXAMPLE — Binary search (recursive):
function bsearch(arr, target, lo = 0, hi = arr.length - 1) {
  if (lo > hi) return -1 ;
  const mid = (lo + hi) >> 1 ;
  if (arr[mid] === target) return mid ;
  if (arr[mid] < target) return bsearch(arr, target, mid + 1, hi) ;
  return bsearch(arr, target, lo, mid - 1) ;
}
// T(n) = T(n/2) + Θ(1) → Θ(log n). (Master Theorem Case 2.)

// EXAMPLE — Merge sort:
function mergeSort(arr) {
  if (arr.length <= 1) return arr ;
  const mid = arr.length >> 1 ;
  const left = mergeSort(arr.slice(0, mid)) ;
  const right = mergeSort(arr.slice(mid)) ;
  return merge(left, right) ;
}
// T(n) = 2T(n/2) + Θ(n) → Θ(n log n). (Master Theorem Case 2.)

// EXAMPLE — Quick sort (ideal case):
// T(n) = 2T(n/2) + Θ(n) → Θ(n log n) — when pivot splits evenly.
// Worst case: T(n) = T(n-1) + Θ(n) → Θ(n²) — unbalanced.
// So quick sort is:
//   - Θ(n log n) AVERAGE (random input)
//   - Θ(n²) WORST (adversarial)
//   - Θ(n log n) BEST (perfect splits)
// Not a single Θ — must state the case.

//---------------- 6.3 Ω from the Loop Structure — Best Case -----------------
// For Ω, find the MINIMUM work over ALL inputs — this is the BEST CASE.
// (Or specify Ω for a particular case.)

// DEMO — Linear search best case:
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i ;
  }
  return -1 ;
}
// Best case: target at index 0 → 1 comparison → Θ(1).
// Worst case: target not in array → n comparisons → Θ(n).
// Average case: target at random position → Θ(n) (average n/2 comparisons).
// So linear search is:
//   - Θ(1) best case
//   - Θ(n) average case
//   - Θ(n) worst case
// If we say "linear search is O(n)" — upper bound for all cases.
// If we say "linear search is Ω(1)" — lower bound for best case.
// For "the complexity of linear search in worst case": Θ(n).

// DEMO — Bubble sort best case (with early exit):
function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false ;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]] ;
        swapped = true ;
      }
    }
    if (!swapped) break ;
  }
  return arr ;
}
// Best case (sorted): n-1 comparisons, no swaps, single pass → Θ(n).
// Worst case (reverse sorted): n(n-1)/2 comparisons → Θ(n²).
// Average case: Θ(n²).
// Stated: O(n²) worst, Ω(n) best.

//---------------- 6.4 Θ — When BOTH Bounds Match -----------------
// The tightest bound is Θ. Prove by counting exact operations and identifying
// the dominant term.

// DEMO — Exact operation count:
function exactCount(n) {
  let operations = 0 ;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      for (let k = 0; k < n; k++) {
        operations++ ;   // O(1) per iteration
      }
    }
  }
  return operations ;
}
// operations(n) = n³ — exactly.
// Θ(n³) — tight bound. Also O(n³), Ω(n³), o(n^4), ω(n²).

// DEMO — Counting inversions (merge sort based):
// Recursively count:
//   T(n) = 2·T(n/2) + Θ(n)  →  Θ(n log n)
// Every level does Θ(n) work, log n levels → Θ(n log n).
// Lower bound: any comparison-based inversion counter is Ω(n log n) (reduces
// from sorting? actually element-uniqueness/inversion counting has Ω(n log n) LB).
// So Θ(n log n) is TIGHT.

//---------------- 6.5 The Rule for Combining Complexities -----------------
// For expressing analysis results:
//
// If you know exact T(n):
//   Θ: dominant term, drop constants
//   O: any valid upper bound (usually state the same as Θ if tight)
//   Ω: any valid lower bound (usually state the same as Θ if tight)
//
// For algorithms, standard practice is:
//   - State the TIGHTEST bound as Θ (or as O when informally claiming complexity)
//   - State Ω lower bounds for PROBLEMS (not just algorithms)
//   - Use O for "at most" (upper bound on runtime)
//   - Use Ω for "at least" (lower bound, or best case)
//
// COMBINING COMPLEXITY:
//   O(a) + O(b) = O(a + b) = O(max(a, b))
//   O(a) × O(b) = O(a × b)
//   Θ(a) + Θ(b) = Θ(max(a, b))  (for same-case analysis)
//   Θ(a) × Θ(b) = Θ(a × b)
//   Ω(a) + Ω(b) = Ω(max(a, b)) — actually careful:
//     Ω(a) + Ω(b) = Ω(a + b) — the sum is at least (c₁a + c₂b) ~ Ω(max(a,b))
//     If a and b are the same function, Ω(a) + Ω(a) = Ω(a) (constant factor 2)
//   In general: O + O = O(max), Ω + Ω = Ω(max) or Ω(min)? — depends.
//     For worst-case bounds: sum of worst cases = worst of cases.
//     For lower bounds: sum of lower bounds is the sum (both must be lower).
//
// SIMPLIFICATION RULES:
//   Θ(n² + n + 1) = Θ(n²)
//   Θ(3n) = Θ(n)
//   Θ(n² / 2) = Θ(n²)
//   Θ(n log n + n) = Θ(n log n)
//   Θ(log₂ n) = Θ(log₁₀ n) = Θ(log n)  (change of base is constant)
//   Θ(2^n) ≠ Θ(3^n)  (exponential bases differ)
//   Θ(2n) = Θ(n) — constants drop
//   Θ(n²) + Θ(n) = Θ(n²) — lower-order drops
//   Θ(n!) ≠ Θ(2^n) — factorial dominates exponential
//   Θ(n log n) ≠ Θ(n) — log factor matters
//   Θ(n + m) — when n and m are independent input sizes, keep both


//============= 7. LOWER BOUNDS IN ALGORITHM ANALYSIS (THE MAIN USE OF Ω) =========================================

// The MOST IMPORTANT use of Ω is to prove LOWER BOUNDS ON PROBLEMS —
// "no algorithm for this problem can be faster than Ω(f(n))".

//---------------- 7.1 What Is a Problem Lower Bound? -----------------
// A LOWER BOUND for a problem P says:
//   "ANY correct algorithm for P requires at least Ω(f(n)) operations
//    in the worst case."
//
// This is a statement about the PROBLEM, not any specific algorithm.
// No matter how clever you are, you cannot beat the lower bound.
//
// HOW TO PROVE LOWER BOUNDS:
//   1.  INFORMATION-THEORETIC ARGUMENT (decision trees, adversary)
//   2.  ADVERSARY ARGUMENT (adversary answers queries to force a path)
//   3.  REDUCTION (reduce a known-hard problem to P)
//   4.  DOMINANCE (P contains a known-hard problem)
//   5.  CIRCUIT COMPLEXITY (for circuit-based bounds)
//   6.  COMMUNICATION COMPLEXITY (for distributed problems)

//---------------- 7.2 Decision Tree Argument -----------------
// For comparison-based algorithms, the decision tree has:
//   - Internal nodes: comparisons
//   - Leaves: possible outcomes (or outputs)
//   - Height: worst-case number of comparisons
//
// LOWER BOUND:  if the tree must have ≥ L leaves, then height ≥ log₂ L.
//
// APPLYING TO SORTING:
//   - There are n! possible permutations of n distinct elements
//   - Each leaf corresponds to one permutation (the correct sorted order)
//   - Must have ≥ n! leaves (one for each possible input)
//   - Height ≥ log₂(n!)
//   - By Stirling's approximation: log₂(n!) = Ω(n log n)
//   - Therefore: ANY comparison-based sorting algorithm requires Ω(n log n) comparisons
//   - Since merge sort achieves O(n log n), it is OPTIMAL
//
// APPLYING TO SEARCHING (sorted array of n elements):
//   - There are n+1 possible outcomes (target is at position 0, 1, ..., n-1, or absent)
//   - ≥ n+1 leaves
//   - Height ≥ log₂(n+1) = Ω(log n)
//   - Binary search achieves O(log n) — OPTIMAL
//
// APPLYING TO FINDING THE MINIMUM (n elements):
//   - Must compare at least n-1 times to determine the minimum
//   - Every element except the minimum must "lose" at least once
//   - n-1 comparisons required
//   - Lower bound: Ω(n)
//   - Linear scan achieves O(n) — OPTIMAL
//
// APPLYING TO FINDING THE MEDIAN:
//   - Adversary argument (see Section 7.3) shows Ω(n) comparisons required
//   - Quickselect / median of medians achieves O(n) average / worst — OPTIMAL
//
// KEY INSIGHT: The decision tree argument gives Ω bounds by counting
// how many distinct outputs/outcomes are possible. Every algorithm must
// distinguish them, requiring at least log₂(#outcomes) comparisons.

// DEMO — Decision tree argument for sorting n small values:
function sortingDecisionTreeLeaves(n) {
  // There are n! permutations of n distinct elements.
  // Each leaf = one possible permutation that could be the sorted order.
  // (Actually the sorted order is UNIQUE — but the ALGORITHM must produce
  //  enough decision paths to reach different leaves for different inputs.)
  // Information-theoretic bound: log₂(n!) comparisons needed.
  const leaves = factorial(n) ;
  const minComparisons = Math.ceil(Math.log2(leaves)) ;
  return { n, nFactorial: leaves, minComparisons } ;
}
function factorial(n) { let f = 1 ; for (let i = 2; i <= n; i++) f *= i ; return f ; }
console.log(sortingDecisionTreeLeaves(5)) ;   // 5! = 120, log₂ 120 ≈ 7 → need ≥ 7 comparisons
console.log(sortingDecisionTreeLeaves(10)) ;  // 10! = 3628800, log₂ ≈ 22
console.log(sortingDecisionTreeLeaves(20)) ;  // 20! ≈ 2.4×10^18, log₂ ≈ 62

//---------------- 7.3 Adversary Argument -----------------
// The ADVERSARY ARGUMENT: an imaginary adversary answers comparison queries
// in a way that FORCES any algorithm to do at least Ω(f(n)) work.
//
// APPLYING TO FINDING THE MEDIAN (selection):
//   - Any element could be the median
//   - Adversary answers comparisons to keep many elements "possible medians"
//   - At least n elements must be examined → Ω(n) comparisons
//   - (Rigorous proof: any algorithm must distinguish which of n elements is
//     the median, requiring Ω(n) comparisons.)
//   - Quickselect achieves O(n) average; median of medians O(n) worst — OPTIMAL
//
// APPLYING TO ELEMENT UNIQUENESS:
//   - Given n elements, are all distinct?
//   - Adversary: answer comparisons consistently with all-distinct so far
//   - Algorithm must compare every pair? No — must build enough info.
//   - Known result: Ω(n log n) comparisons required
//   - (Reduction from sorting: sort-based uniqueness checker, so LB transfers)
//
// APPLYING TO MAXIMUM AND MINIMUM (both):
//   - Find both min and max of n elements
//   - Naive: 2n - 2 comparisons (find min separately, max separately)
//   - Better: 3n/2 - 2 comparisons (pair up, compare pairs)
//   - Lower bound: ceil(3n/2) - 2 comparisons (adversary: each element must
//     lose at least once (not max) or win at least once (not min) —
//     for n elements, need at least ⌈3n/2⌉ - 2 comparisons)
//   - Adversary argument is tight here!

//---------------- 7.4 Problem Lower Bounds — The Famous Ones -----------------
// SORTING (comparison):         Ω(n log n)   — decision tree (n! permutations)
// SELECTION (median):           Ω(n)         — adversary argument
// ELEMENT UNIQUENESS:           Ω(n log n)   — reduction from sorting
// CLOSEST PAIR (algebraic):     Ω(n log n)   — algebraic decision tree
// CONVEX HULL (algebraic):      Ω(n log n)   — algebraic decision tree
// SEARCHING (sorted):           Ω(log n)     — decision tree (n+1 outcomes)
// SEARCHING (unsorted):         Ω(n)         — must check all
// MATRIX MULTIPLICATION:        Ω(n²)        — output size (trivial)
//                               Best known: ω < 2.373 (still improving)
// MINIMUM (single):             Ω(n)         — n-1 comparisons
// MAXIMUM (single):             Ω(n)         — n-1 comparisons
// MIN AND MAX:                  Ω(3n/2 - 2)  — adversary argument
// SECOND SMALLEST:              Ω(n + log n - 2) — n-1 to find min, then log n
//                                                for min's loss list
// TSP (general):                Ω(n!)        — brute force lower bound? Actually
//                               No known strong lower bound better than Ω(n²) —
//                               but problem is NP-hard (not a complexity lower bound)
// 3-SAT:                        Ω(2^n)       — under ETH (not proven without ETH)
//                               NP-hard (no poly algorithm believed)
//
// NOTE: "Lower bound" from complexity theory (NP-hard, Ω(2^n) under ETH) is
//       different from "algorithmic lower bound" (Ω(n log n) for sorting).
//       Both are valid — different frameworks.
//
// IMPORTANT DISTINCTIONS:
//   - ALGORITHM LOWER BOUND: "this specific algorithm takes ≥ ..." — less useful
//   - PROBLEM LOWER BOUND: "any algorithm for this problem takes ≥ ..." — the useful one
//   - In this section: "lower bound" = PROBLEM lower bound (the Ω of the problem)
//   - Algorithm analysis: "algorithm X is Ω(...)" = lower bound for that algorithm

//---------------- 7.5 Lower Bounds and Optimality -----------------
// An algorithm is OPTIMAL (asymptotically) if:
//   - Algorithm upper bound O(f) matches problem lower bound Ω(f)
//   - Equivalently: algorithm achieves Θ(f), and problem is Ω(f)
//
// EXAMPLES OF OPTIMAL ALGORITHMS:
//   - Merge sort: O(n log n) algorithm, Ω(n log n) problem LB → OPTIMAL
//   - Binary search: O(log n) algorithm, Ω(log n) problem LB → OPTIMAL
//   - Linear search (unsorted): O(n) algorithm, Ω(n) problem LB → OPTIMAL
//   - Median of medians: O(n) algorithm, Ω(n) problem LB → OPTIMAL
//   - Min/max: O(n) algorithm, Ω(n) problem LB → OPTIMAL
//   - Closest pair (D&C): O(n log n) algorithm, Ω(n log n) problem LB → OPTIMAL
//   - Convex hull (Graham): O(n log n) algorithm, Ω(n log n) problem LB → OPTIMAL
//   - Dijkstra: O((V+E) log V) algorithm, Ω(V+E) problem LB (trivial) →
//     OPTIMAL for sparse graphs if Ω(V+E) is the best-known LB; but for dense
//     graphs, better lower bounds may exist
//   - BFS/DFS: O(V+E) algorithm, Ω(V+E) problem LB → OPTIMAL
//
// NON-OPTIMAL ALGORITHMS (still may be best known):
//   - Matrix multiplication: O(n^2.373), LB is Ω(n²) — gap remains
//   - 3-SUM: O(n²) best known, LB is Ω(n) — gap
//   - APSP: O(n³) (Floyd), better O(n^2.373·polylog) — no tight LB
//
// KEY INSIGHT: Proving an algorithm is OPTIMAL requires BOTH:
//   - Upper bound proof (O)
//   - Lower bound proof for the PROBLEM (Ω)
//   - Only then is Θ meaningful for optimality

//---------------- 7.6 Ω Outside Comparison Models -----------------
// The Ω bounds above assume COMPARISON-BASED algorithms (compare elements).
// Other computational models have DIFFERENT lower bounds.
//
// NON-COMPARISON MODELS:
//   - COUNTING SORT: O(n + k) for integers in [0, k]
//   - RADIX SORT: O(d(n + k)) for d-digit numbers
//   - BUCKET SORT: O(n) average for uniform distribution
//   These BEAT the Ω(n log n) sorting lower bound because they don't compare —
//   they USE THE KEY STRUCTURE (integer values, digit positions).
//
// IMPLICATIONS:
//   - The Ω(n log n) lower bound applies ONLY to COMPARISON-BASED algorithms
//   - For bounded integers, O(n) sorting is possible
//   - For arbitrary reals, comparison model is the natural model
//   - For arbitrary strings, comparison model + Ω(n log n) applies
//
// LOWER BOUNDS UNDER OTHER MODELS:
//   - RAM MODEL (word operations): many lower bounds remain
//   - CIRCUIT MODEL: many problems require Ω(n log n) gates
//   - QUANTUM MODEL: different lower bounds (e.g., sorting is Ω(n log n) in quantum too)
//   - PARALLEL MODELS: work-depth tradeoffs
//
// WHEN STATING A LOWER BOUND:
//   ALWAYS specify the MODEL — "comparison-based sorting is Ω(n log n)" (not just
//   "sorting is Ω(n log n)").
//
//---------------- 7.7 Tightness of Lower Bounds — Open Problems -----------------
// Some lower bounds are TIGHT (matched by algorithms), some are LOOSE
// (gap between LB and UB).
//
// TIGHT (optimal algorithms exist):
//   - Comparison sorting: Ω(n log n) LB, merge sort O(n log n) — TIGHT
//   - Searching (sorted): Ω(log n) LB, binary search O(log n) — TIGHT
//   - Selection (median): Ω(n) LB, median of medians O(n) — TIGHT
//   - Element uniqueness: Ω(n log n) LB, sort O(n log n) — TIGHT
//   - Closest pair: Ω(n log n) LB, D&C O(n log n) — TIGHT
//   - Convex hull: Ω(n log n) LB, Graham scan O(n log n) — TIGHT
//   - Min and max: Ω(3n/2-2) LB, tournament O(3n/2-2) — TIGHT
//
// LOOSE (gap between LB and UB):
//   - Matrix multiplication: LB Ω(n²), UB O(n^2.373) — GAP
//   - APSP: LB Ω(n²), UB O(n^2.373·polylog) — GAP
//   - 3-SUM: LB Ω(n), UB O(n²) — GAP
//   - Boolean matrix multiplication: LB ~Ω(n²), UB ~O(n^2.373) — GAP
//   - Pattern matching: LB Ω(n + m), UB O(n + m) — TIGHT for many variants
//
// OPEN PROBLEMS (famous gaps):
//   - Matrix multiplication: can we do better than n^2.373?
//   - APSP: can we do better than n^2.373?
//   - 3-SUM: can we do better than n²?
//   - Maximum clique: LP-based lower bounds vs UB
//   - SAT: under ETH, 2^(o(n)) is impossible; gap to best algorithms
//
// THE "CONJECTURE" APPROACH:
//   For open problems, CONJECTURES (ETH, SETH, 3-SUM conjecture) assume lower
//   bounds, then derive consequences. Not proven, but widely believed.
//
// For practical algorithm design:
//   - TIGHT bounds: you're DONE (proven optimal)
//   - LOOSE bounds: still work to do — improve algorithm or strengthen LB


//============= 8. COMMON PITFALLS (OMEGA & THETA) =========================================

// 1.  CONFUSING O WITH Θ: "O(n log n)" is UPPER bound; "Θ(n log n)" is TIGHT.
//     Often people say O when they mean Θ — be precise in interviews.
//
// 2.  THINKING O IS TIGHT: O only says "≤ c·g(n)" — could be much smaller.
//     Only Θ says "the exact class".
//
// 3.  USING Ω FOR ALGORITHM COMPLEXITY WITHOUT CONTEXT: "this algorithm is Ω(n²)"
//     means "runs at least Ω(n²)" — could be O(n³) — never enough for full info.
//
// 4.  FORGETTING Ω IS FOR LOWER BOUNDS: "algorithm is Ω(n)" is a lower bound,
//     not the complexity — you're saying "it's at least n" (could be n²).
//
// 5.  PROVING Ω WITHOUT SPECIFYING THE CASE: "algorithm is Ω(n)" — best case?
//     worst case? average? — state the case.
//
// 6.  CONFUSING BEST-CASE Ω WITH WORST-CASE Ω: linear search is Ω(1) best
//     case, Ω(n) worst case — both are Ω bounds but for different cases.
//
// 7.  MISUSING Ω FOR PROBLEMS: "sorting is Ω(n log n)" — must specify
//     COMPARISON-BASED. Counting sort is O(n + k) — beats the "lower bound"
//     because it's not comparison-based.
//
// 8.  THINKING LOWER BOUND IS "IMPOSSIBLE": Ω(n log n) doesn't mean you can't
//     sort faster — it means you can't sort faster THAN n log n IN THE
//     COMPARISON MODEL. Other models beat it.
//
// 9.  CONFUSING Ω WITH o: Ω is "at least as fast"; o is "strictly slower".
//     f = o(g) → f is strictly bounded above by g (f ≤ c·g for ALL c) — no Ω.
//     f = O(g) → f is at most c·g (some c) — could be Ω or o.
//
// 10. FORGETTING Θ = O ∩ Ω: to prove Θ, prove both O and Ω — or both
//     c₁·g ≤ f ≤ c₂·g.
//
// 11. PROVING Θ WITH ONLY ONE BOUND: "algorithm is O(n) and we know n is a lower
//     bound" — doesn't follow. Prove BOTH in code.
//
// 12. WRONG MASTER THEOREM APPLICATION: apply only for T(n) = a·T(n/b) + f(n)
//     with constant a, b and regular f. Not for arbitrary recurrences.
//
// 13. FORGETTING CONSTANTS ARE IRRELEVANT: Θ(n) = Θ(5n) = Θ(n/2) — constants
//     don't matter (except in practical benchmarks).
//
// 14. WRONG ASSUMPTION ABOUT EXPONENTIAL BASES: Θ(2^n) ≠ Θ(3^n) — exponential
//     bases ARE important (unlike log bases). 2^n and 3^n are DIFFERENT classes.
//
// 15. WRONG ASSUMPTION ABOUT LOG BASES: Θ(log₂ n) = Θ(log₁₀ n) = Θ(log n) —
//     base doesn't matter (change of base is constant factor).
//
// 16. FORGETTING POLYNOMIAL VS EXPONENTIAL: n^100 is polynomial (tractable);
//     2^n is exponential (intractable). Difference is fundamental.
//
// 17. MISREADING Ω(n) AS "AT LEAST n, USUALLY MORE": Ω(n) literally means
//     "at least n" — could be n, n log n, n². All are Ω(n).
//
// 18. CONFUSING WORST-CASE WITH AVERAGE-CASE: state explicitly which case
//     you're analyzing — usually different bounds.
//
// 19. USING O IN PLACE OF Θ FOR "OPTIMAL": optimality requires MATCHING
//     upper (O) and lower (Ω) bounds. Just having O is not enough.
//
// 20. FORGETTING LOWER BOUND FOR PROBLEMS IS MODEL-DEPENDENT: sorting LB
//     differs for comparison vs radix vs quantum.
//
// 21. ASSUMING LOWER BOUNDS ARE ALWAYS TIGHT: many problems have gaps
//     (matrix multiply: LB n², UB n^2.373 — 100× gap).
//
// 22. FORGETTING ADVERSARY ARGUMENTS: lower bounds often require adversary —
//     just "no algorithm is known" is NOT a lower bound.
//
// 23. MISUSING THE LIMIT RULE: lim f/g = L doesn't imply Θ if L is not
//     strictly positive/finite — e.g., lim = 0 means o, not Θ.
//
// 24. CONFUSING SUM OF BOUNDS: O(n) + O(n) = O(n) (correct),
//     but Ω(n) + Ω(n) = Ω(n) requires careful justification — you CAN'T just
//     sum lower bounds (they could overlap — the same "n" work might serve
//     both).
//
// 25. BEING SLOPPY WITH "BIG O": in casual contexts, saying "this is O(n²)"
//     could mean "worst case is n²" (informal) or "upper bound is n²" (formal).
//     Be precise in technical writing.
//
// 26. NOT SPECIFYING INPUT SIZE: what is n? — number of elements? length of
//     string? number of bits? Affects the answer.
//
// 27. FORGETTING Ω APPLIES TO THE BEST CASE TOO: "algorithm is Ω(n log n)" could
//     mean "best case is at least n log n" — but best case could be lower.
//     Example: quick sort best case is O(n log n) — actually Θ(n log n) — so
//     quick sort is Ω(n log n) in best case. But the WORST case is Ω(n²) — which
//     is a different statement.
//
// 28. WRONG Ω FOR REDUCTIONS: proving P is NP-hard requires polynomial-time
//     reduction, not just any reduction. "P ≥ Q" informally — must be efficient.
//
// 29. NOT DISTINGUISHING "Ω IS OPTIMAL" FROM "Ω IS BEST KNOWN": "Ω(n)" LB and
//     "O(n²)" algorithm → gap. Don't claim optimality without matching bounds.
//
// 30. IGNORING SPACE COMPLEXITY: Ω and Θ apply to SPACE too, not just time.
//     Space lower bounds are often different from time.
//
// 31. FORGETTING θ = "TIGHT" MEANS UNIQUE: for a given algorithm+case, there's
//     ONE Θ class. Multiple O bounds may exist, but only one is tight (Θ).
//
// 32. THINKING Θ IS ALWAYS EXPRESSIBLE: for some functions, no single Θ exists
//     (e.g., oscillating functions like n^sin(n) — rare). State O and Ω separately.
//
// 33. FORGETTING PHRASE "AS n → ∞": asymptotic notations describe BEHAVIOR FOR
//     LARGE n — they say nothing about small inputs. Constants matter for small n.
//
// 34. MISUSING LITTLE o FOR ASYMPTOTIC ANALYSIS: o(g) is STRICT — it requires
//     f = o(g) (limit 0). Just saying "f is o(n²)" is STRONGER than "f = O(n²)" —
//     check which one you mean.
//
// 35. NOT KNOWING THE FORMAL DEFINITION: unable to PROVE that f = Ω(g) —
//     need the definition (∃ c, n₀).
//
// 36. CONFUSING Ω WITH "AT LEAST" FOR CONSTANTS: Ω(1) means "at least 1 operation"
//     — any non-trivial algorithm is Ω(1). This is a TRIVIAL lower bound.
//     The interesting Ω bounds are TIGHT ones matching upper bounds.
//
// 37. CONFUSING WITH AVERAGE CASE IN PRACTICE: theoretical Ω for worst case
//     doesn't say anything about AVERAGE runtime in production. Benchmark.
//
// 38. NOT USING Ω FOR OPTIMALITY CLAIMS: "this is optimal" REQUIRES proving Ω
//     lower bound for the problem AND matching O algorithm.
//
// 39. REDUCING FROM A BAD PROBLEM: "P is Ω-hard" doesn't mean anything unless
//     the reduction shows P ≥ known-hard problem.
//
// 40. ASSUMING Ω OF A PROBLEM EQUALS Ω OF ITS BEST ALGORITHM: they're different
//     concepts. Problem Ω is a lower bound on ALL algorithms; algorithm Ω is
//     a lower bound on ONE algorithm.


//============= 9. QUICK REFERENCE: Ω AND Θ =========================================

// NOTATIONS:
//   O(g)   — f(n) ≤ c·g(n)        — UPPER bound ("at most")
//   Ω(g)   — f(n) ≥ c·g(n)        — LOWER bound ("at least")
//   Θ(g)   — c₁·g(n) ≤ f(n) ≤ c₂·g(n) — TIGHT bound ("exactly")
//   o(g)   — f(n) < c·g(n) ∀c     — STRICT upper (little O)
//   ω(g)   — f(n) > c·g(n) ∀c     — STRICT lower (little Omega)
//
// FORMAL DEFINITIONS:
//   f = O(g)  iff  ∃c>0, n₀: ∀n≥n₀, f(n) ≤ c·g(n)
//   f = Ω(g)  iff  ∃c>0, n₀: ∀n≥n₀, f(n) ≥ c·g(n)
//   f = Θ(g)  iff  ∃c₁,c₂>0, n₀: ∀n≥n₀, c₁·g(n) ≤ f(n) ≤ c₂·g(n)
//   f = Θ(g)  iff  f = O(g) AND f = Ω(g)
//
// LIMIT RULE (for positive functions):
//   lim f/g = 0       →  f = o(g), f = O(g), NOT Ω(g)
//   lim f/g = c > 0   →  f = Θ(g), f = O(g), f = Ω(g)
//   lim f/g = ∞       →  f = ω(g), f = Ω(g), NOT O(g)
//
// COMBINING:
//   O(a) + O(b) = O(max(a, b))
//   O(a) × O(b) = O(a × b)
//   Θ(a) + Θ(b) = Θ(max(a, b))    (for same-case, same-basis analysis)
//   Θ(a) × Θ(b) = Θ(a × b)
//   Θ(a + b)    = Θ(max(a, b))    (when a, b are powers of n with different exponents)
//
// SIMPLIFICATION:
//   3n² + 5n + 2 = Θ(n²)  →  O(n²) AND Ω(n²) AND NOT Ω(n³) AND NOT O(n)
//   Θ(n² + n + 1) = Θ(n²)
//   Θ(3n) = Θ(n)
//   Θ(log₂ n) = Θ(log₁₀ n) = Θ(log n)
//   Θ(2^n) ≠ Θ(3^n)  (exponential bases differ!)
//   Θ(n log n) ≠ Θ(n)
//   Θ(n!) ≠ Θ(2^n)
//
// MASTER THEOREM (T(n) = a·T(n/b) + Θ(n^d)):
//   d > log_b(a)  → Θ(n^d)
//   d = log_b(a)  → Θ(n^d · log n)
//   d < log_b(a)  → Θ(n^log_b(a))
//
// COMMON COMPLEXITY CLASSES:
//   Θ(1)        — constant
//   Θ(log n)    — logarithmic
//   Θ(√n)       — square root
//   Θ(n)        — linear
//   Θ(n log n)  — linearithmic
//   Θ(n²)       — quadratic
//   Θ(n³)       — cubic
//   Θ(2^n)      — exponential
//   Θ(n!)       — factorial
//
// EXAMPLE BOUNDS FOR SAME FUNCTION f(n) = 3n² + 5n + 2:
//   O(n³)  ✓ (loose)         O(n²)  ✓ (tight — equals Θ)      O(n)  ✗
//   Ω(log n) ✓ (loose)       Ω(n²)  ✓ (tight — equals Θ)      Ω(n³) ✗
//   Θ(n²)  ✓ (THE tight bound)
//   o(n³)  ✓                 o(n²)  ✗
//   ω(n)   ✓                 ω(n²)  ✗
//
// Ω IN PRACTICE — LOWER BOUNDS FOR PROBLEMS:
//   Comparison sorting:      Ω(n log n)   — decision tree (n! leaves)
//   Element uniqueness:      Ω(n log n)   — reduction from sorting
//   Closest pair:            Ω(n log n)   — algebraic decision tree
//   Convex hull:             Ω(n log n)   — algebraic decision tree
//   Searching (sorted):      Ω(log n)     — n+1 outcomes
//   Searching (unsorted):    Ω(n)         — all elements must be examined
//   Selection (median):      Ω(n)         — adversary argument
//   Minimum:                 Ω(n)         — n-1 comparisons
//   Min and max:             Ω(3n/2 - 2)  — adversary
//   Second smallest:         Ω(n + log n) — adversary
//   Matrix multiplication:   Ω(n²)        — output size (trivial LB)
//   APSP:                    Ω(n²)        — trivial
//   3-SUM:                   Ω(n)         — trivial (many open gaps)
//
// OPTIMALITY — MATCHING Ω AND O:
//   Algorithm is OPTIMAL if it achieves the problem's Ω lower bound:
//     - Merge sort: O(n log n) algorithm + Ω(n log n) problem LB = OPTIMAL
//     - Binary search: O(log n) + Ω(log n) = OPTIMAL
//     - Median of medians: O(n) + Ω(n) = OPTIMAL
//     - Min/max: O(n) + Ω(n) = OPTIMAL
//     - Closest pair (D&C): O(n log n) + Ω(n log n) = OPTIMAL
//     - Matrix multiply: O(n^2.373) + Ω(n²) — NOT OPTIMAL (gap)
//
// CASE-SPECIFIC ANALYSIS:
//   For each algorithm, state O, Ω, Θ PER CASE (worst, average, best):
//     Quick sort:  worst Θ(n²), average Θ(n log n), best Θ(n log n)
//     Bubble sort: worst Θ(n²), average Θ(n²), best Θ(n) (with early exit)
//     Linear search: worst Θ(n), average Θ(n), best Θ(1)
//     Insertion sort: worst Θ(n²), average Θ(n²), best Θ(n)
//
// WHEN TO USE WHICH NOTATION:
//   - O:  algorithm complexity (upper bound), "at most", worst case
//   - Ω:  problem lower bounds, "at least", best case, optimality claims
//   - Θ:  tight bounds, when you know the exact class
//   - o:  strict comparison ("strictly slower than")
//   - ω:  strict comparison ("strictly faster than")
//
// PHRASE CONVENTIONS:
//   "Algorithm X is O(f)"      — worst-case upper bound (standard)
//   "Algorithm X is Θ(f)"      — tight bound (best)
//   "Problem X is Ω(f)"        — lower bound for the problem
//   "Problem X is Θ(f)"        — optimal algorithm exists
//   "Algorithm X is optimal"   — algorithm achieves problem's Ω LB
//
// BEST PRACTICES:
//   - State TIME AND SPACE complexity separately
//   - State WHICH CASE (worst/average/best)
//   - Use Θ for tight bounds, O for upper, Ω for lower
//   - For problems: use Ω for lower bounds
//   - For optimality: prove Ω LB + O algorithm
//   - Don't confuse O with Θ (formal vs informal)
//   - Constants and lower-order terms drop in all notations
//   - Log bases don't matter; exponential bases DO matter
//   - Specify the MODEL for lower bounds (comparison vs RAM vs quantum)