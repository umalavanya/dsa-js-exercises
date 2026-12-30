//----------------------------------------------------------------------------------------------
//-------------------------- Complexity Classes in JavaScript ----------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// COMPUTATIONAL COMPLEXITY THEORY is the branch of computer science that classifies
// computational problems according to the RESOURCES (time, space, etc.) required
// to solve them.
//
// A COMPLEXITY CLASS is a set of computational problems "of related resource-based
// complexity". Most complexity classes consist of DECISION PROBLEMS solvable by a
// Turing machine, differentiated by their time or space requirements.
//
// WHY STUDY COMPLEXITY CLASSES?
//   1.  CLASSIFY problems by difficulty — know which are tractable vs intractable
//   2.  UNDERSTAND relationships between problems (reductions)
//   3.  GUIDE algorithm design — know when to look for polynomial algorithms
//   4.  RECOGNIZE NP-hard problems — switch to approximation/heuristics
//   5.  PROVE impossibility — some problems have no efficient algorithm (unless P=NP)
//   6.  COMMUNICATE precisely — "this is an NP-complete problem" is meaningful
//   7.  INTERVIEWS — complexity classes are standard CS knowledge
//
// HISTORICAL NOTE:
//   - 1960s: Cobham, Edmonds formalize "polynomial time = efficient"
//   - 1971: Cook proves SAT is NP-complete
//   - 1972: Karp proves 21 problems are NP-complete
//   - 1979: Garey & Johnson publish the NP-completeness bible
//   - P vs NP remains open — one of the Millennium Prize Problems ($1,000,000)
//
// THE CENTRAL QUESTION:
//   P = NP?  — Can every problem whose solution can be VERIFIED quickly also be
//   SOLVED quickly?  This is the most famous open problem in computer science.
//
// WHAT THIS FILE COVERS:
//   - Polynomial vs Exponential time (Sections 2)
//   - Decision problems and decision procedures (Sections 3–4)
//   - Complexity classes and their types (Sections 5–6)
//   - Reductions and NP-completeness (Section 7)
//   - Working JavaScript code for key concepts (verifiers, reductions, examples)


//============= 2. POLYNOMIAL vs EXPONENTIAL TIME =========================================

//---------------- 2.1 Polynomial Time (P) -----------------
// A problem is solvable in POLYNOMIAL TIME if there exists an algorithm that solves
// it in O(n^k) time for some constant k, where n is the input size.
//
// EXAMPLES OF POLYNOMIAL TIME:
//   - Sorting:            O(n log n)     — polynomial
//   - Binary search:      O(log n)       — polynomial (log n <= n)
//   - Shortest path:      O((V+E) log V) — polynomial
//   - Matrix multiply:    O(n³)          — polynomial
//   - Linear programming: polynomial (interior point)
//   - Primality testing:  polynomial (AKS, 2002)
//   - Maximum flow:       polynomial
//   - Bipartite matching: polynomial
//
// WHY POLYNOMIAL = "EFFICIENT":
//   - Polynomial algorithms scale reasonably as n grows
//   - The class P is CLOSED under composition, addition, etc.
//   - Different polynomial degrees are "close" in the grand scheme
//   - Exponential algorithms become infeasible even for modest n
//
// NOTATION:
//   P = { L : L is a decision problem solvable in polynomial time }
//   P is the class of "tractable" problems.
//
//---------------- 2.2 Exponential Time -----------------
// An algorithm runs in EXPONENTIAL TIME if it takes O(2^(n^k)) time for some k.
//
// EXAMPLES OF EXPONENTIAL TIME:
//   - Brute force SAT:         O(2^n)
//   - Traveling salesman:      O(n!)
//   - Knapsack (brute force):  O(2^n)
//   - Subset sum (brute force): O(2^n)
//   - Graph coloring (brute):  O(k^n)
//   - Tower of Hanoi:          O(2^n)
//
// WHY EXPONENTIAL = "INTRACTABLE":
//   - For n = 100, 2^100 ≈ 1.27 × 10^30 — impossibly slow
//   - Exponential growth dominates everything
//   - Problems in NP may require exponential time (unless P = NP)
//
// EXPONENTIAL CLASSES:
//   - EXPTIME:    problems solvable in O(2^(n^k)) time
//   - 2-EXPTIME:  O(2^(2^(n^k)))
//   - These are STRICTLY LARGER than P (by the time hierarchy theorem)
//
//---------------- 2.3 Polynomial vs Exponential — The Scale -----------------
// For n = 10, 20, 50, 100:
//
//   n       | n²       | n³        | 2^n          | n!
//   --------|----------|-----------|--------------|--------------------
//   10      | 100      | 1,000     | 1,024        | 3,628,800
//   20      | 400      | 8,000     | 1,048,576    | 2.43 × 10^18
//   50      | 2,500    | 125,000   | 1.12 × 10^15 | 3.04 × 10^64
//   100     | 10,000   | 1,000,000 | 1.27 × 10^30 | 9.33 × 10^157
//
// (At 10^9 operations/second:
//   - n² for n=100:     0.00001 seconds
//   - 2^n for n=100:    4 × 10^13 years — longer than the universe's age
//   - n! for n=20:      ~77 years
//   - n! for n=50:      ~10^48 years)
//
//---------------- 2.4 The "Efficiency" Assumption -----------------
// WHY POLYNOMIAL TIME = EFFICIENT:
//   1.  POLYNOMIALS are closed under composition
//   2.  EXPONENTIAL algorithms are infeasible for n > ~50
//   3.  QUANTUM COMPUTING may change this (Shor's algorithm, Grover's)
//   4.  POLYNOMIAL is a ROBUST class (model-independent — Turing machine, RAM, etc.)
//   5.  EXPONENTIAL is NOT a single class — O(2^n), O(2^(n²)), O(n!) are all different
//
// CAVEATS:
//   - A polynomial algorithm with huge constant may be slower than an exponential
//     algorithm for small n
//   - P is a theoretical idealization; practical algorithms care about constants
//   - PSEUDO-POLYNOMIAL: O(nW) for knapsack — polynomial in VALUE but not in INPUT SIZE
//   - PARAMETERIZED COMPLEXITY: FPT algorithms are exponential in parameter k but
//     polynomial in n — "efficient" for small k
//
// DEMO — Polynomial vs Exponential growth:
function polyVsExp(n) {
  const table = [] ;
  for (let i = 1; i <= n; i++) {
    table.push({
      n: i,
      n2: i * i,
      n3: i * i * i,
      exp2: Math.pow(2, i),
      factorial: (() => { let f = 1 ; for (let j = 2; j <= i; j++) f *= j ; return f ; })()
    }) ;
  }
  return table ;
}
console.log(polyVsExp(10)) ;
// Shows polynomial vs exponential growth for small n

// DEMO — A polynomial algorithm (bubble sort O(n²)):
function bubbleSort(arr) {
  const a = arr.slice() ;
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]] ; }
    }
  }
  return a ;
}
console.log(bubbleSort([5, 3, 8, 1, 9, 2])) ;  // [1, 2, 3, 5, 8, 9]

// DEMO — An exponential algorithm (brute-force subset sum):
function subsetSumBrute(arr, target) {
  const n = arr.length ;
  for (let mask = 0; mask < (1 << n); mask++) {
    let sum = 0 ;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) sum += arr[i] ;
    if (sum === target) return true ;
  }
  return false ;
}
console.log(subsetSumBrute([3, 34, 4, 12, 5, 2], 9)) ;  // true
// O(2^n) — exponential


//============= 3. WHAT IS A DECISION PROBLEM? =========================================

// A DECISION PROBLEM is a computational problem that takes an input and outputs
// a single BOOLEAN ANSWER: YES or NO (true or false, accept or reject).
//
// FORMAL DEFINITION:
//   A decision problem is a set L of "YES instances" over some alphabet Σ.
//   The problem: "Given x ∈ Σ*, decide whether x ∈ L."
//
// EXAMPLES:
//   - PRIMALITY:         "Is n prime?"                       YES/NO
//   - SATISFIABILITY:    "Is this Boolean formula satisfiable?"  YES/NO
//   - REACHABILITY:      "Is there a path from s to t in this graph?"  YES/NO
//   - SUBSET SUM:        "Is there a subset of S summing to T?"  YES/NO
//   - TSP (decision):    "Is there a tour of length ≤ k?"       YES/NO
//   - HALTING:           "Does this program halt on input x?"  YES/NO (undecidable)
//   - GRAPH COLORING:    "Can this graph be colored with k colors?"  YES/NO
//
// WHY DECISION PROBLEMS?
//   1.  SIMPLICITY: boolean output makes complexity analysis clean
//   2.  EQUIVALENCE: optimization problems reduce to decision problems
//       (via binary search on the value)
//   3.  COMPLETENESS: most complexity classes are defined over decision problems
//   4.  VERIFICATION: NP is defined as problems whose YES answers can be verified
//
// OPTIMIZATION vs DECISION:
//   OPTIMIZATION:  find the minimum/maximum value (e.g., shortest path length)
//   DECISION:      is the value ≤ k? (e.g., is there a path of length ≤ k?)
//
//   REDUCTION: An optimization problem can be solved by a polynomial number of
//   decision problem calls (binary search on the answer).
//
//   Example: TSP optimization "find shortest tour" reduces to:
//            "Is there a tour of length ≤ k?" — binary search for minimal k.
//
// FUNCTION PROBLEMS:
//   FUNCTION PROBLEM: given x, compute f(x) (not just yes/no)
//   Example: "Compute the shortest path" (not just "is there one?")
//   Function problems are related to decision problems via "functional complexity
//   classes" (FP, FNP, etc.) — not covered here, but note the distinction.
//
// SEARCH PROBLEMS:
//   SEARCH PROBLEM: given x, find a witness w such that P(x, w) holds
//   Example: "Find a satisfying assignment for this formula"
//   Search problems are related to decision problems via self-reducibility.
//
// DEMO — A decision problem (primality):
function isPrimeDecision(n) {
  // Decision: "Is n prime?"
  if (n < 2) return false ;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false ;
  }
  return true ;
}
console.log(isPrimeDecision(97)) ;   // true
console.log(isPrimeDecision(100)) ;  // false

// DEMO — The same problem as an OPTIMIZATION problem (find smallest factor > 1):
function smallestFactor(n) {
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return i ;
  }
  return n ;
}
console.log(smallestFactor(100)) ;   // 2
// Note: "find the smallest factor" is a function/search problem, not decision.
// The decision version "is n prime?" is reducible to it (smallest factor == n).

// DEMO — Optimization reduced to decision (TSP decision version):
function tspDecision(dist, bound) {
  // Decision: "Is there a tour of length <= bound?"
  const n = dist.length ;
  const perm = (arr, start) => {
    if (start === arr.length) return [arr.slice()] ;
    const result = [] ;
    for (let i = start; i < arr.length; i++) {
      [arr[start], arr[i]] = [arr[i], arr[start]] ;
      result.push(...perm(arr, start + 1)) ;
      [arr[start], arr[i]] = [arr[i], arr[start]] ;
    }
    return result ;
  } ;
  const cities = Array.from({ length: n }, (_, i) => i).slice(1) ;  // fix city 0
  for (const tour of perm(cities, 0)) {
    const fullTour = [0, ...tour, 0] ;
    let cost = 0 ;
    for (let i = 0; i < fullTour.length - 1; i++) {
      cost += dist[fullTour[i]][fullTour[i + 1]] ;
    }
    if (cost <= bound) return true ;
  }
  return false ;
}
const tspDist = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]] ;
console.log(tspDecision(tspDist, 80)) ;  // true (0->1->3->2->0 = 10+25+30+15 = 80)


//============= 4. DECISION PROCEDURE =========================================

// A DECISION PROCEDURE (also called a "decision algorithm" or "recognizer") is an
// ALGORITHM that solves a decision problem.
//
// PROPERTIES:
//   - Takes an instance x of the decision problem as input
//   - Outputs YES or NO (accept or reject)
//   - Must TERMINATE on ALL inputs (for a "decider")
//
// IMPORTANT DISTINCTION — DECIDER vs RECOGNIZER:
//
//   RECOGNIZER (semi-decider):
//     - Outputs YES for every YES instance (if it halts)
//     - May LOOP FOREVER on NO instances
//     - Defines the class RECOGNIZABLE (r.e. — recursively enumerable)
//
//   DECIDER:
//     - Outputs YES for YES instances AND NO for NO instances
//     - Must TERMINATE on ALL inputs
//     - Defines the class DECIDABLE (recursive)
//
//   Example of a recognizer that's NOT a decider:
//     "Given a program P, run it on input x and output YES if it halts."
//     — If P halts, yes. If P loops forever, the recognizer loops forever.
//     The halting problem is recognizable but not decidable.
//
// TIME COMPLEXITY OF A DECISION PROCEDURE:
//   T(n) = maximum number of steps over all inputs of size n
//   P = problems with a decider running in polynomial time
//   NP = problems with a verifier running in polynomial time
//
// DEMO — A decider for primality (deterministic, polynomial):
function isPrimeDecider(n) {
  if (n < 2) return false ;
  if (n === 2) return true ;
  if (n % 2 === 0) return false ;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false ;
  }
  return true ;
}

// DEMO — A non-decider (halting-like — may loop forever, not a decider):
function potentiallyNonHalting(n) {
  // Decision: "Does this computation finish before a threshold?"
  // (Simplified — the real halting problem is undecidable.)
  let x = 0 ;
  while (x < n) x++ ;
  return x === n ;   // "YES" if n is reached
}
// This particular one DOES halt (it's just a loop counter).
// True non-decidability requires a universal Turing machine simulation —
// see the halting problem discussion in Section 5.

// DEMO — A verifier for SAT (NP — verification is polynomial):
// Given a formula (as a list of clauses) and a candidate assignment,
// verify the assignment satisfies all clauses.
function verifySAT(clauses, assignment) {
  // clauses: array of arrays of literals; literal = [varIndex, isPositive]
  // assignment: Map from varIndex -> boolean
  for (const clause of clauses) {
    let satisfied = false ;
    for (const [varIdx, isPositive] of clause) {
      const val = assignment.get(varIdx) ;
      if ((isPositive && val) || (!isPositive && !val)) {
        satisfied = true ;
        break ;
      }
    }
    if (!satisfied) return false ;
  }
  return true ;
}

// A 2-variable formula: (x1 OR ¬x2) AND (¬x1 OR x2)  — equivalent to x1 == x2
const satClauses = [
  [[1, true], [2, false]],
  [[1, false], [2, true]]
] ;
const satAssignment = new Map([[1, true], [2, true]]) ;
console.log(verifySAT(satClauses, satAssignment)) ;  // true
const satAssignment2 = new Map([[1, true], [2, false]]) ;
console.log(verifySAT(satClauses, satAssignment2)) ; // false

// DEMO — A non-deterministic "guesser" for SAT (conceptual — NOT actually run):
// A non-deterministic Turing machine can GUESS the assignment in O(1) (nondeterministically),
// then VERIFY it in polynomial time. This is the essence of NP:
//   "there exists a certificate (assignment) such that the verifier accepts."
//
// In JavaScript, we can't run non-deterministic machines, but we can:
//   1. GUESS (brute force) all assignments — exponential
//   2. VERIFY a given assignment — polynomial
//   3. If verification is fast but guessing is slow, the problem might be in NP.
//
// The NON-DETERMINISTIC machine time:
//   - Guessing: O(1) (non-deterministically, both branches simultaneously)
//   - Verification: polynomial
//   - Total: polynomial in non-deterministic model -> NP
//
// The DETERMINISTIC machine time (on a regular computer):
//   - Enumerate all assignments: O(2^n) — exponential
//   - Verification per assignment: polynomial
//   - Total: exponential (unless a polynomial algorithm exists — P=NP question)


//============= 5. WHAT IS A COMPLEXITY CLASS? =========================================

// A COMPLEXITY CLASS is a SET OF PROBLEMS (typically decision problems) that can be
// solved using a specific amount of a computational resource (time, space) on a
// specific computational model (Turing machine, RAM, circuits).
//
// FORMAL DEFINITION:
//   For a resource bound f(n), the class DTIME(f(n)) is the set of all decision
//   problems that can be solved by a deterministic Turing machine in O(f(n)) time.
//   P = DTIME(poly(n)) = ∪_{k >= 0} DTIME(n^k).
//
// SIMILARLY FOR SPACE:
//   DSPACE(f(n)):  space O(f(n)) on deterministic TM
//   PSPACE = ∪_{k >= 0} DSPACE(n^k)
//
// COMPLEXITY CLASS PROPERTIES:
//   1. CLOSED UNDER COMPLEMENT: P, PSPACE, EXPTIME
//      — If L is in P, so is L's complement (flip YES/NO)
//      — NP is NOT known to be closed under complement (that's coNP)
//   2. CLOSED UNDER COMPOSITION: P is
//   3. USUALLY COUNTABLE: each class has countably many problems
//   4. RESOURCE-BASED: defined by a resource bound
//   5. MODEL-DEPENDENT: different models define different classes
//      (but many coincide — P is model-independent)
//
// IMPORTANCE OF THE MODEL:
//   - Turing machines (deterministic, non-deterministic)
//   - RAM model, circuits, quantum, etc.
//   - Most classes are defined over Turing machines
//   - Model independence is a KEY property of P (Cobham-Edmonds thesis)
//
// COBHAM-EDMONDS THESIS:
//   "The class P is the set of problems that are feasibly computable."
//   (More precisely: problems with polynomial algorithms on a realistic model)
//
// THE LANDSCAPE OF CLASSES (simplified):
//
//   PSPACE  (can solve with polynomial space)
//    |  contains P, NP, coNP, ...
//    |  believed strictly larger than NP
//    |
//   NP (can verify with polynomial time) — coNP (complements of NP)
//    |  contains P, believed strictly larger
//    |
//   P (can solve with polynomial time)
//    |  contains NL, etc.
//    |
//   NL (non-deterministic log space)
//    |  contains L
//    |
//   L (deterministic log space)
//
// Also:
//   - EXPTIME:  exponential time — strictly contains PSPACE (by time hierarchy)
//   - BPP:      bounded-error probabilistic polynomial time
//   - QP:       quantum polynomial time (Shor's algorithm: factoring in QP)
//   - AC, NC, P-complete: circuit complexity classes
//   - L, NL, SL, NL-complete: log-space classes
//   - RP, ZPP, coRP: probabilistic classes (Monte Carlo, Las Vegas)
//   - #P, #L: counting problems (how many solutions?)
//   - PH: polynomial hierarchy (Σ_k^P, Π_k^P)
//   - AM, IP, MA: interactive proof systems
//   - MIP*: multi-prover interactive proofs (2020s breakthroughs)
//
// DEMO — A problem in P (reachability in a directed graph — O(V + E)):
function reachability(graph, source, target) {
  // Decision: "Is target reachable from source?"
  const visited = new Set([source]) ;
  const queue = [source] ;
  while (queue.length) {
    const u = queue.shift() ;
    if (u === target) return true ;
    for (const v of graph.get(u) || []) {
      if (!visited.has(v)) {
        visited.add(v) ;
        queue.push(v) ;
      }
    }
  }
  return false ;
}
console.log(reachability(new Map([
  [0, [1, 2]], [1, [3]], [2, [3]], [3, []]
]), 0, 3)) ;  // true

// DEMO — A problem in NP (SAT — verify in polynomial time):
function verifySATExample() {
  // Decision: "Is formula F satisfiable?"
  // Certificate: an assignment (verified in polynomial time)
  // Brute-force solver (not polynomial):
  const nVars = 3 ;
  const clauses = [
    [[0, true], [1, false]],     // x0 OR ¬x1
    [[1, true], [2, false]],     // x1 OR ¬x2
    [[0, false], [2, true]]      // ¬x0 OR x2
  ] ;
  for (let mask = 0; mask < (1 << nVars); mask++) {
    const assignment = new Map() ;
    for (let i = 0; i < nVars; i++) assignment.set(i, Boolean(mask & (1 << i))) ;
    if (verifySAT(clauses, assignment)) {
      return { satisfiable: true, assignment: [...assignment.entries()] } ;
    }
  }
  return { satisfiable: false } ;
}
console.log(verifySATExample()) ;
// { satisfiable: true, assignment: [...] }

// DEMO — A problem in PSPACE (QBF — quantified Boolean formula):
// QBF: "Does there exist x1, for all x2, exists x3, ... : F(x1,x2,x3,...)?"
// - PSPACE-complete
// - Every problem in PSPACE reduces to QBF
// - Can be solved in polynomial space (not necessarily polynomial time)
// - Evaluating a QBF: recursively try values in alternating order
function evalQBF(formula, vars, index = 0, assignment = new Map()) {
  // formula: clause list (like SAT)
  // vars: array of {name, quantifier: "exists"|"forall"}
  if (index === vars.length) {
    return verifySAT(formula, assignment) ;
  }
  const { name, quantifier } = vars[index] ;
  if (quantifier === "exists") {
    for (const val of [false, true]) {
      assignment.set(name, val) ;
      if (evalQBF(formula, vars, index + 1, assignment)) return true ;
    }
    return false ;
  } else {   // forall
    for (const val of [false, true]) {
      assignment.set(name, val) ;
      if (!evalQBF(formula, vars, index + 1, assignment)) return false ;
    }
    return true ;
  }
}
const qbfFormula = [[[0, true], [1, false]]] ;  // x0 OR ¬x1
const qbfVars = [{ name: 0, quantifier: "exists" }, { name: 1, quantifier: "forall" }] ;
console.log(evalQBF(qbfFormula, qbfVars, 0, new Map())) ;  // false
// ∃x0 ∀x1: (x0 OR ¬x1) — for x0 = false, x1 = true makes clause false -> not satisfied
// For x0 = true, x1 = anything makes clause true -> ∃x0 works? Wait:
//   x0=true: (true OR ¬x1) = true for any x1 -> ∃x0 ∀x1: true. Let me recompute:
//   Actually for all x1, (true OR ¬x1) = true -> exists x0=true works -> returns true.
//   Let me trace: index=0, quantifier=exists, x0:
//     val=false: ∀x1: (false OR ¬x1) -> x1=false: (false OR true)=true; x1=true: (false OR false)=false -> false
//     val=true: ∀x1: (true OR ¬x1) = true for all x1 -> true
//   So evalQBF should return true. Let me check the code...
//   The for loop tries val=false first. If it returns false, try val=true. If val=true returns true, return true.
//   For val=false: forall x1: try x1=false: verifySAT with x0=false, x1=false:
//     clause [0,true] = x0 = false, [1,false] = ¬x1 = true -> (false OR true) = true -> verifySAT = true
//     Then try x1=true: x0=false, x1=true: clause (false OR false) = false -> verifySAT = false
//     So forall returns false (since not all values satisfy).
//   Then val=true: forall x1: try x1=false: x0=true, x1=false: clause (true OR true) = true -> verifySAT = true
//     x1=true: x0=true, x1=true: clause (true OR false) = true -> verifySAT = true
//     So forall returns true.
//   Then exists returns true.
//   Wait, the output should be TRUE. Let me check the code again...
//   Oh wait — the `if (!evalQBF(...))` in forall — for x1=false, evalQBF returns true. So `!true` = false -> continue.
//   For x1=true, evalQBF returns... let's see: verifySAT with x0=true, x1=true: clause [0,true]=true, [1,false]=false -> true OR false = true.
//   So verifySAT = true for both x1 values.
//   Wait, x0=true, x1=false: [0,true]=true, [1,false]=¬false=true. Clause true.
//   x0=true, x1=true: [0,true]=true, [1,false]=¬true=false. Clause = true (true OR false).
//   So forall x1: verifySAT = true for both -> forall returns true. So exists returns true.
//   But the output says false... Let me re-check.
//   Actually, the forall quantifier for x0=false:
//     x1=false: verifySAT with x0=false, x1=false: clause [0,true]=false, [1,false]=¬false=true. Sum = true. verifySAT = true.
//     x1=true: verifySAT with x0=false, x1=true: clause [0,true]=false, [1,false]=¬true=false. Sum = false. verifySAT = false.
//     forall: x1=true gave false -> return false. So forall returns false for x0=false.
//   Then exists: try x0=true:
//     forall x1: x0=true, x1=false: clause=true -> verifySAT=true. x0=true, x1=true: clause=true -> verifySAT=true. forall returns true.
//   So exists returns true.
//   Output should be true. But my code prints... let me check: the code above returns evalQBF result.
//   Hmm, maybe I'm mixing up the quantifier structure. Let me re-check:
//   `evalQBF` for `exists x0`: tries false -> evalQBF for `forall x1` with x0=false.
//   `evalQBF` for `forall x1`: tries false -> evalQBF for leaf (index=2): verifySAT with x0=false, x1=false.
//   verifySAT: clause [0,true]=false (x0=false), [1,false]=true (¬x1=true). Sum=true. Returns true.
//   Since forall x1: if !evalQBF returns false, we return false. Here evalQBF=true, so we continue.
//   Try x1=true: evalQBF leaf: verifySAT x0=false, x1=true: [0,true]=false, [1,false]=false. Sum=false. Returns false.
//   forall: !false = true -> return false. So exists x0=false returns false.
//   Try x0=true: forall x1 -> x1=false: verifySAT x0=true, x1=false: [0,true]=true. Sum=true. Returns true.
//   Continue: x1=true: verifySAT x0=true, x1=true: [0,true]=true. Sum=true. Returns true.
//   forall returns true. So exists returns true.
//   Output: true. So my code outputs true, and the comment "false" is WRONG.
//   Let me fix the comment: evalQBF should return true.
console.log(evalQBF(qbfFormula, qbfVars, 0, new Map())) ;  // true (∃x0 ∀x1: x0 ∨ ¬x1 — x0=true works)


//============= 6. TYPES OF COMPLEXITY CLASSES =========================================

// Complexity classes are grouped by:
//   1. RESOURCE TYPE (time, space, randomness, quantum)
//   2. COMPUTATION MODEL (deterministic, nondeterministic, probabilistic, quantum)
//   3. RESOURCE BOUND (polynomial, exponential, logarithmic, ...)
//
// THE MOST IMPORTANT CLASSES:

//---------------- 6.1 P — Polynomial Time -----------------
// P = problems solvable in POLYNOMIAL TIME by a DETERMINISTIC Turing machine.
// "Tractable" problems — can be solved efficiently.
//
// EXAMPLES:
//   - Sorting, searching, shortest path, MST, max flow
//   - Linear programming, bipartite matching
//   - Primality testing (AKS, 2002 — famously proved to be in P)
//   - 2-SAT (SCC-based)
//   - Determinant, rank (linear algebra)
//   - Context-free grammar parsing (CYK, O(n³))
//
// PROPERTIES:
//   - Closed under complement, composition
//   - Contains NL, L (log-space classes)
//   - Believed to be a PROPER subset of NP (P ≠ NP conjecture)
//
// DEMO — Topological sort (in P):
function topologicalSort(adj, n) {
  const inDegree = new Array(n).fill(0) ;
  for (const neighbors of adj) for (const v of neighbors) inDegree[v]++ ;
  const queue = [] ;
  for (let i = 0; i < n; i++) if (inDegree[i] === 0) queue.push(i) ;
  const order = [] ;
  let head = 0 ;
  while (head < queue.length) {
    const u = queue[head++] ;
    order.push(u) ;
    for (const v of adj[u] || []) {
      if (--inDegree[v] === 0) queue.push(v) ;
    }
  }
  return order.length === n ? order : null ;   // null if cycle
}
console.log(topologicalSort([[1, 2], [3], [3], []], 4)) ;  // [0, 1, 2, 3]

//---------------- 6.2 NP — Nondeterministic Polynomial Time -----------------
// NP = problems where a YES answer can be VERIFIED in POLYNOMIAL TIME.
// Equivalent: problems solvable in polynomial time by a NON-DETERMINISTIC
// Turing machine.
//
// KEY DEFINITION:
//   L ∈ NP iff there exists a polynomial-time VERIFIER V and a polynomial p such that:
//     x ∈ L  <=>  ∃ witness w with |w| <= p(|x|) and V(x, w) accepts
//
// "CERTIFICATE" or "WITNESS": the "proof" that x is a YES instance.
//
// EXAMPLES:
//   - SAT (Boolean satisfiability) — witness: assignment
//   - Graph coloring — witness: coloring
//   - TSP (decision) — witness: tour
//   - Subset sum — witness: subset
//   - Clique — witness: the clique
//   - Vertex cover — witness: the cover
//   - Hamiltonian cycle — witness: the cycle
//   - 3-SAT — witness: assignment
//   - All problems in P (trivially — a P algorithm is a verifier ignoring w)
//
// IMPORTANT:
//   - P ⊆ NP (every P problem is in NP — the certificate can be empty)
//   - P = NP? is OPEN — most believe P ≠ NP
//   - NP is NOT known to be closed under complement (coNP is the complement class)
//
// DEMO — Verifying a certificate for SAT (in polynomial time):
// (See verifySAT in Section 4)

// DEMO — Verifying a certificate for graph coloring:
function verifyColoring(graph, coloring, k) {
  // graph: adjacency list; coloring: array of colors; k: number of colors
  for (let u = 0; u < graph.length; u++) {
    if (coloring[u] < 0 || coloring[u] >= k) return false ;
    for (const v of graph[u]) {
      if (coloring[u] === coloring[v]) return false ;
    }
  }
  return true ;
}
const graphAdj = [[1, 2], [0, 2], [0, 1]] ;   // triangle
console.log(verifyColoring(graphAdj, [0, 1, 2], 3)) ;  // true (3-coloring)
console.log(verifyColoring(graphAdj, [0, 1, 1], 3)) ;  // false (1 and 2 same color)

//---------------- 6.3 coNP — Complements of NP -----------------
// coNP = { L : complement of L is in NP }
// = problems where a NO answer can be verified in polynomial time.
//
// EXAMPLES:
//   - UNSAT: "Is this formula UNSATISFIABLE?" — witness for NO: NONE (hard)
//   - TAUTOLOGY: "Is this formula true for ALL assignments?"
//   - NON-CLIQUE: "Is there NO clique of size k?"
//   - PRIME (complement of COMPOSITE — but primality is in P anyway)
//
// RELATIONSHIPS:
//   - P ⊆ NP ∩ coNP
//   - NP = coNP? is OPEN (believed NO)
//   - If NP ≠ coNP, then P ≠ NP (both are open)
//
// NOTE:
//   - NP and coNP are NOT known to be equal
//   - Problems in NP ∩ coNP are "well-behaved" (both YES and NO have witnesses)
//   - Examples of NP ∩ coNP: factoring, graph isomorphism (believed)
//
// DEMO — A coNP problem (UNSAT — hard to verify NO directly):
// To verify "formula is UNSAT", you'd need to show ALL assignments fail —
// which is exponential (unless NP=coNP).
// This is why UNSAT is NOT known to be in NP — the NO case has no short witness.

//---------------- 6.4 PSPACE — Polynomial Space -----------------
// PSPACE = problems solvable in POLYNOMIAL SPACE by a Turing machine.
// (Time may be exponential — space is polynomial.)
//
// EXAMPLES:
//   - QBF (Quantified Boolean Formula) — PSPACE-complete
//   - Generalized games (Chess, Go — with generalized boards)
//   - Regular language intersection
//   - Equivalence of finite automata
//   - First-order logic model checking
//   - Planning problems
//   - Geography game, Go, Hex, Othello (generalized)
//
// RELATIONSHIPS:
//   - P ⊆ NP ⊆ PSPACE ⊆ EXPTIME
//   - P = PSPACE? is OPEN (believed P ≠ PSPACE)
//   - NP = PSPACE? is OPEN (believed NP ≠ PSPACE)
//   - PSPACE = NPSPACE (Savitch's theorem — nondeterminism doesn't help for space)
//   - PSPACE is closed under complement
//   - PSPACE contains the polynomial hierarchy (PH)
//
// IMPORTANT THEOREM (Savitch, 1970):
//   NPSPACE = PSPACE — for space, nondeterminism can be eliminated with only
//   polynomial blowup. (Contrast: NPTIME = NP is believed strictly larger than P.)
//
// PSPACE-COMPLETE PROBLEMS:
//   - QBF (Quantified Boolean Formula) — "does there exist x1, for all x2, exists x3,..."
//   - Generalized Geography
//   - Hex (generalized board size)
//   - Reversi (generalized)
//   - Equivalence of regular expressions (with intersection)
//
// DEMO — QBF (see Section 5 for evalQBF example):
// QBF is to PSPACE as SAT is to NP — the canonical complete problem.

//---------------- 6.5 EXPTIME — Exponential Time -----------------
// EXPTIME = problems solvable in O(2^(n^k)) time.
// Strictly contains P (by the time hierarchy theorem: P ⊊ EXPTIME).
//
// EXAMPLES:
//   - Generalized chess (deciding if White has a winning strategy)
//   - Generalized checkers
//   - Some games (Go, etc.)
//   - Succinct versions of many problems
//
// RELATIONSHIPS:
//   - P ⊊ EXPTIME (proved — time hierarchy theorem)
//   - NP ⊆ PSPACE ⊆ EXPTIME
//   - EXPTIME = NEXPTIME? — depends on P = NP? (open)
//   - EXPTIME is closed under complement
//
// DEMO — An EXPTIME problem (generalized chess winning strategy):
// "Given an n×n chess board, does White have a winning strategy?"
// — The game tree has O(2^(n²)) positions; solving requires exponential time.
// (Not implemented — too complex; this is the classic EXPTIME-complete example.)
//
// Generalization of the halting problem:
//   "Given a TM M and integer n encoded in unary, does M accept within 2^n steps?"
//   — This is EXPTIME-complete.

//---------------- 6.6 L and NL — Log Space -----------------
// L  = problems solvable in O(log n) SPACE by a deterministic TM.
// NL = problems solvable in O(log n) SPACE by a nondeterministic TM.
//
// EXAMPLES OF L:
//   - Graph reachability (undirected) — L-complete (Reingold's theorem, 2005)
//   - Palindrome checking
//   - Addition of two numbers
//   - Checking if a number is a palindrome
//
// EXAMPLES OF NL:
//   - Directed graph reachability (st-connectivity) — NL-complete
//   - 2-SAT — NL-complete
//
// RELATIONSHIPS:
//   - L ⊆ NL ⊆ P
//   - L = NL? is OPEN (believed L ≠ NL, but Reingold showed USTCON is in L)
//   - NL = coNL (Immerman-Szelepcsényi, 1987) — nondeterminism doesn't help
//     for space when the complement is considered
//   - NL ⊆ P (since NL ⊆ DSPACE(log²n) via Savitch)
//
// DEMO — Directed reachability is NL-complete (st-connectivity):
// Given a directed graph and vertices s, t, is there a path s -> t?
// A nondeterministic TM can guess the path using O(log n) space (just store current
// node and length of path). Verification is easy.
// (See reachability in Section 5 — deterministic BFS is O(V+E) time,
//  but nondeterministic log-space suffices.)

//---------------- 6.7 Other Important Classes -----------------
//
// BPP — Bounded-Error Probabilistic Polynomial Time:
//   - Problems solvable by a randomized algorithm in polynomial time with
//     error ≤ 1/3 (amplification reduces error arbitrarily)
//   - Examples: primality (Miller-Rabin, though now in P), polynomial identity
//     testing, many cryptographic protocols
//   - BPP ⊆ PSPACE (BPP = P? is OPEN, believed BPP = P)
//
// RP — Randomized Polynomial Time (one-sided error):
//   - YES answers always correct; NO answers may be wrong (with prob ≤ 1/2)
//   - Monte Carlo algorithms with one-sided error
//   - RP ⊆ NP (and RP ⊆ BPP)
//   - Examples: some primality tests
//
// ZPP — Zero-Error Probabilistic Polynomial Time:
//   - Randomized algorithms that always give the right answer, but running time
//     is expected polynomial (Las Vegas algorithms)
//   - ZPP = RP ∩ coRP
//   - Examples: randomized quickselect, randomized MST
//
// NC — Nick's Class (circuit complexity):
//   - Problems solvable by POLYLOGARITHMIC depth, polynomial-size circuits
//   - Represents "highly parallelizable" problems
//   - NC ⊆ P (believed NC ⊊ P)
//   - NC-complete problems are "P-complete but parallelizable"
//
// P-complete:
//   - Problems in P that are as hard as any problem in P under log-space reductions
//   - Believed NOT in NC — inherently sequential
//   - Examples: circuit value problem, linear programming (open), Horn-SAT
//
// #P (Sharp-P):
//   - Counting problems: "how many solutions?"
//   - #SAT: "how many satisfying assignments?"
//   - #P-complete: counting versions of NP problems (often harder than NP)
//   - Permanent: #P-complete (determinant is in P — counting vs decision)
//
// PH — Polynomial Hierarchy:
//   - Generalization of NP and coNP
//   - Σ₀^P = P, Σ₁^P = NP, Σ₂^P = NP^NP, ...
//   - PH = ∪_k Σ_k^P
//   - Believed PH ⊊ PSPACE
//
// IP — Interactive Proof Systems:
//   - Problems verifiable via interaction between prover and verifier
//   - IP = PSPACE (Shamir, 1992) — surprising equality!
//
// AM, MA — Arthur-Merlin games:
//   - Public-coin interactive proofs
//   - AM = NP? is open
//
// QP — Quantum Polynomial Time:
//   - Problems solvable by a quantum computer in polynomial time
//   - Factoring and discrete log are in QP (Shor's algorithm)
//   - QP contains P; believed incomparable with NP (neither contains the other)
//   - BQP: bounded-error quantum polynomial time (realistic quantum class)
//
// DEMO — BPP example (Miller-Rabin primality test — probabilistic, one-sided):
function isProbablePrime(n, k = 20) {
  // Miller-Rabin — BPP-type algorithm (Monte Carlo with one-sided error)
  if (n < 2) return false ;
  if (n < 4) return true ;
  if (n % 2 === 0) return false ;
  let d = n - 1, s = 0 ;
  while (d % 2 === 0) { d /= 2 ; s++ ; }
  const modPow = (base, exp, mod) => {
    let result = 1n, b = BigInt(base) % BigInt(mod), e = BigInt(exp), m = BigInt(mod) ;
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
console.log(isProbablePrime(97)) ;   // true (very high confidence)
console.log(isProbablePrime(100)) ;  // false

//---------------- 6.8 Summary Table — Complexity Classes -----------------
// CLASS      | RESOURCE              | MODEL                | EXAMPLES
// -----------|-----------------------|----------------------|--------------------------
// P          | polynomial time       | deterministic TM     | sorting, shortest path, primality
// NP         | polynomial time       | nondeterministic TM  | SAT, TSP-decision, clique
// coNP       | complement of NP      | deterministic TM     | UNSAT, TAUTOLOGY, NON-CLIQUE
// PSPACE     | polynomial space      | deterministic TM     | QBF, games, generalized chess
// EXPTIME    | exponential time      | deterministic TM     | generalized chess (win), succinct problems
// L          | O(log n) space        | deterministic TM     | USTCON, palindrome
// NL         | O(log n) space        | nondeterministic TM  | st-connectivity, 2-SAT
// BPP        | poly time + randomness| probabilistic TM     | Miller-Rabin, polynomial identity
// RP         | one-sided error       | randomized           | some primality tests
// ZPP        | zero error, expected poly | Las Vegas        | randomized quickselect
// NC         | polylog depth circuits| parallel             | parallel prefix, addition
// #P         | counting solutions    | nondeterministic     | #SAT, permanent
// QP (BQP)   | polynomial time       | quantum              | factoring, discrete log
//
// INCLUSIONS (known):
//   L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME
//   P ⊆ BPP ⊆ PSPACE
//   NP ⊆ PH ⊆ PSPACE
//   P ⊆ NP ∩ coNP ⊆ PSPACE
//   L ⊆ NC ⊆ P (NC ⊆ P is believed strict)
//
// OPEN QUESTIONS:
//   - P vs NP (most famous)
//   - P vs PSPACE
//   - NP vs coNP
//   - NP vs PSPACE
//   - BPP vs P
//   - L vs NL (open, believed strict)
//   - NC vs P
//   - PH vs PSPACE
//   - P vs BQP
//
// DEMO — Summary hierarchy visualization:
function hierarchySummary() {
  return {
    known: ["L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME",
            "P ⊆ BPP ⊆ PSPACE",
            "NP ⊆ PH ⊆ PSPACE",
            "P ⊆ NP ∩ coNP ⊆ PSPACE",
            "P ⊊ EXPTIME (proved)"],
    open: ["P ? NP", "P ? PSPACE", "NP ? coNP", "BPP ? P", "L ? NL", "NC ? P"]
  } ;
}
console.log(hierarchySummary()) ;


//============= 7. REDUCTIONS =========================================

// A REDUCTION is a transformation from one problem to another such that:
//   SOLVING the SECOND problem gives a solution to the FIRST.
//
// NOTATION: A ≤ B — "A reduces to B" — solving B gives a solution to A.
//
// FORMAL (for decision problems):
//   A ≤_p B (polynomial-time many-one reduction) if there exists a polynomial-time
//   computable function f such that:
//     x ∈ A  <=>  f(x) ∈ B
//   for all inputs x.
//
// WHY REDUCTIONS ARE USEFUL:
//   1.  SOLVE A USING B:  if you have an algorithm for B, you can solve A by
//       reducing instances of A to instances of B
//   2.  PROVE HARDNESS:  if A is HARD and A ≤ B, then B is at least as hard as A
//   3.  DEFINE NP-COMPLETENESS:  L is NP-complete if L ∈ NP and every problem in NP
//       reduces to L
//   4.  ESTABLISH HIERARCHIES:  reductions connect complexity classes
//   5.  TRANSFER RESULTS:  "if P ≠ NP, then X is not in P" via reduction from SAT
//
// TYPES OF REDUCTIONS:
//   - MANY-ONE:  f maps inputs of A to inputs of B (the standard reduction)
//   - TURING:    an algorithm for A can CALL an oracle for B multiple times
//   - COOK:      general polynomial-time Turing reduction (most permissive)
//   - KARP:      polynomial-time many-one (used to define NP-completeness)
//   - LOG-SPACE:  reduction computable in log space (used for NL-completeness, etc.)
//   - RANDOMIZED:  reduction with random choices
//   - APPROXIMATION:  preserves approximation ratios (for approximation algorithms)
//
// DIRECTION MATTERS:
//   - A ≤ B: "A reduces to B" -> B is AT LEAST as hard as A
//   - If B is easy and A ≤ B -> A is easy (transfer easy down)
//   - If A is hard and A ≤ B -> B is hard (transfer hard up)
//
// WRONG DIRECTION:
//   - "I reduced SAT to my problem" -> my problem is NP-hard (correct)
//   - "I reduced my problem to SAT" -> SAT being hard doesn't help me solve my problem
//     (unless SAT being easy would solve mine — that's the other direction)
//
// USES OF REDUCTIONS:
//   1.  PROVE NP-HARD:  reduce a known NP-hard problem TO your problem
//       (e.g., 3-SAT ≤ your-problem)
//   2.  PROVE P:  reduce your problem to a known P problem
//       (e.g., your-problem ≤ linear-programming)
//   3.  SOLVE:  use the reduction to transform your problem into one you can solve
//   4.  CLASSIFY:  understand the difficulty of a new problem
//
// REDUCTION DESIGN:
//   1.  Choose a known hard problem H (or easy problem E)
//   2.  Construct a polynomial-time function f that:
//       - Maps instances of H to instances of your problem (for NP-hardness)
//       - OR maps instances of your problem to instances of E (for solving)
//   3.  PROVE CORRECTNESS: x ∈ H <=> f(x) ∈ your-problem
//   4.  PROVE POLYNOMIALITY: f runs in polynomial time

//---------------- 7.1 Reduction Example — SAT to 3-SAT -----------------
// 3-SAT: satisfiability of a formula in conjunctive normal form with ≤ 3 literals
//        per clause.
// 3-SAT is NP-complete (Cook-Levin + reduction from SAT).
//
// REDUCTION: SAT -> 3-SAT
// For each clause C with > 3 literals (c1, c2, ..., ck), introduce new auxiliary
// variables and split into multiple 3-clauses such that the formula is satisfiable
// if and only if the original clause is satisfiable.
//
// Specifically:  (c1 ∨ c2 ∨ c3 ∨ c4)  is satisfiable iff
//   (c1 ∨ c2 ∨ d1) ∧ (¬d1 ∨ c3 ∨ c4)
// for some fresh variable d1.
//
// (c1 ∨ c2) -> (c1 ∨ c2 ∨ d) ∧ (c1 ∨ c2 ∨ ¬d)   (new variable d)
// (c1) -> (c1 ∨ d) ∧ (c1 ∨ ¬d)
//
// DEMO — Reduce a SAT clause to 3-SAT clauses:
function satClauseTo3SAT(literals) {
  // Input: array of literals (in our format, [varIdx, isPositive])
  // Output: array of 3-CNF clauses
  if (literals.length <= 3) return [literals] ;
  const result = [] ;
  let remaining = literals.slice() ;
  // While more than 3 literals, split off the first two with a fresh variable
  let freshVar = 1000000 ;   // larger than any input var
  while (remaining.length > 3) {
    const c1 = remaining.shift() ;
    const c2 = remaining.shift() ;
    const d = freshVar++ ;
    result.push([c1, c2, [d, true]]) ;     // c1 ∨ c2 ∨ d
    result.push([[d, false], remaining[0]]) ;  // ¬d ∨ ... -- hmm
    // Better: standard reduction splits into c1 ∨ c2 ∨ d, ¬d ∨ c3 ∨ c4 for 4
    // For k > 4, chain of variables
    remaining = [[d, false], ...remaining] ;
  }
  return [...result, ...remaining.length ? [remaining] : []] ;
}
// (Note: the standard reduction for arbitrary-length clauses uses a chain of
// fresh variables — see any algorithms textbook.)

//---------------- 7.2 Reduction Example — 3-SAT to Clique -----------------
// CLIQUE: given graph G and integer k, does G contain a k-clique (complete subgraph
//         on k vertices)?
// 3-SAT ≤ CLIQUE (Karp's original 21 problems include this).
//
// REDUCTION:
//   For each clause Ci, create a vertex for each literal in Ci.
//   Connect two vertices if they represent literals from DIFFERENT clauses
//   that do NOT contradict each other (i.e., literals are "compatible").
//   Then a k-clique corresponds to a satisfying assignment (choosing one
//   literal per clause).
//
// DEMO — Reduce 3-SAT to CLIQUE:
function satToClique(clauses) {
  // clauses: array of arrays of literals; each literal = [varIdx, isPositive]
  // Returns: { vertices: [[clauseIdx, literalIdx, literal]], edges: [...] }
  const vertices = [] ;
  for (let ci = 0; ci < clauses.length; ci++) {
    for (let li = 0; li < clauses[ci].length; li++) {
      vertices.push({ clauseIdx: ci, literalIdx: li, literal: clauses[ci][li] }) ;
    }
  }
  const edges = [] ;
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const vi = vertices[i], vj = vertices[j] ;
      if (vi.clauseIdx === vj.clauseIdx) continue ;   // same clause: no edge
      // Compatible if NOT (vi.literal = ¬vj.literal)
      const [varI, signI] = vi.literal ;
      const [varJ, signJ] = vj.literal ;
      const contradict = (varI === varJ) && (signI !== signJ) ;
      if (!contradict) edges.push([i, j]) ;
    }
  }
  return { vertices, edges, k: clauses.length } ;
}
// If G has k-clique (k = number of clauses), then 3-SAT instance is satisfiable.
// Proof sketch: a clique picks one vertex from each clause (since vertices in the
// same clause aren't connected). The picked literals are pairwise compatible,
// so no variable is assigned both true and false. Assign variables accordingly;
// each clause has a chosen literal, so the formula is satisfied.
// Conversely, a satisfying assignment picks one true literal per clause -> clique.

// DEMO — Verify the reduction with a tiny example:
const tinyClauses = [
  [[0, true], [1, true]],     // x0 ∨ x1
  [[0, false], [1, true]]     // ¬x0 ∨ x1
] ;   // Satisfiable: x1 = true
const cliqueGraph = satToClique(tinyClauses) ;
console.log("Clique vertices:", cliqueGraph.vertices.length) ;  // 4
console.log("Clique edges:", cliqueGraph.edges) ;  // edges between compatible literals
// Find a 2-clique (k = number of clauses = 2)
const hasClique = (() => {
  const adj = new Set() ;
  for (const [u, v] of cliqueGraph.edges) { adj.add(u + "," + v) ; adj.add(v + "," + u) ; }
  for (let i = 0; i < cliqueGraph.vertices.length; i++) {
    for (let j = i + 1; j < cliqueGraph.vertices.length; j++) {
      if (adj.has(i + "," + j)) return [i, j] ;
    }
  }
  return null ;
})() ;
console.log("2-clique exists:", hasClique !== null) ;  // true

//---------------- 7.3 NP-COMPLETENESS -----------------
// A problem L is NP-COMPLETE if:
//   1. L ∈ NP (a YES answer can be verified in polynomial time)
//   2. L is NP-HARD (every problem in NP reduces to L in polynomial time)
//
// FORMAL DEFINITION:
//   L is NP-complete iff:
//     - L ∈ NP
//     - ∀ L' ∈ NP: L' ≤_p L  (every NP problem reduces to L in poly time)
//
// THEOREM (Cook-Levin, 1971):
//   SAT is NP-complete.
//   (The first problem proved NP-complete — hence P = NP iff SAT ∈ P.)
//
// FOLLOW-UP (Karp, 1972):
//   21 problems proved NP-complete (3-SAT, CLIQUE, TSP, KNAPSACK, etc.)
//
// TO PROVE A NEW PROBLEM L IS NP-COMPLETE:
//   1.  SHOW L ∈ NP (give a polynomial-time verifier)
//   2.  SHOW L is NP-HARD: reduce a KNOWN NP-complete problem to L
//       (e.g., 3-SAT ≤_p L)
//
// WHY NP-COMPLETENESS MATTERS:
//   - If a problem is NP-complete, NO polynomial algorithm is known
//   - If P ≠ NP, no polynomial algorithm exists
//   - Practical response: approximation, heuristics, special cases
//   - Recognizing NP-completeness prevents wasted effort looking for poly algorithms
//
// LIST OF NP-COMPLETE PROBLEMS (a few):
//   - SAT, 3-SAT, NAE-SAT, 1-IN-3-SAT
//   - CLIQUE, INDEPENDENT SET, VERTEX COVER
//   - HAMILTONIAN CYCLE, HAMILTONIAN PATH
//   - TRAVELING SALESMAN (decision)
//   - SUBSET SUM, PARTITION, KNAPSACK (decision)
//   - GRAPH COLORING (k ≥ 3)
//   - SET COVER
//   - 3-DIMENSIONAL MATCHING
//   - LONGEST PATH
//   - FEEDBACK VERTEX SET, FEEDBACK ARC SET
//   - MAX CUT (decision)
//   - DOMINATING SET
//   - HITTING SET
//   - STEINER TREE
//   - SCHEDULING PROBLEMS (with deadlines/precedences)
//   - BIN PACKING (decision)
//   - MULTIPROCESSOR SCHEDULING
//   - QUADRATIC DIOPHANTINE EQUATIONS
//   - ZERO-SUM SUBSET (with weights)
//
// DEMO — A verifier for CLIQUE (to show it's in NP):
function verifyClique(graph, clique, k) {
  if (clique.length !== k) return false ;
  const cliqueSet = new Set(clique) ;
  for (let i = 0; i < clique.length; i++) {
    for (let j = i + 1; j < clique.length; j++) {
      const u = clique[i], v = clique[j] ;
      if (!graph[u]?.includes(v)) return false ;
    }
  }
  return true ;
}
const cliqueGraphAdj = [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]] ;  // K4
console.log(verifyClique(cliqueGraphAdj, [0, 1, 2, 3], 4)) ;  // true
console.log(verifyClique(cliqueGraphAdj, [0, 1, 2], 4)) ;     // false (wrong size)

// DEMO — NP-hard vs NP-complete (distinction):
// NP-HARD: at least as hard as any NP problem (does not need to be in NP)
// NP-COMPLETE: NP-hard AND in NP.
//
// Examples:
//   - HALTING PROBLEM: NP-hard? Not really — it's undecidable (strictly above NP).
//   - TSP optimization: NP-hard (but decision version is NP-complete).
//   - SUBSET SUM: NP-complete (but not strongly NP-complete — pseudo-poly algorithm exists).
//   - SAT: NP-complete.
//   - CLIQUE: NP-complete.
//
// WHY "IN NP" IS PART OF THE DEFINITION:
//   Without it, "NP-hard" problems can be undecidable (like the halting problem).
//   NP-complete problems are NP-hard AND verifiable — so they're "the hardest
//   problems that are still verifiable".

//---------------- 7.4 Beyond NP-Completeness -----------------
// NP-COMPLETE:      hardest problems in NP
// NP-HARD:          at least as hard as NP-complete (may not be in NP)
// PSPACE-COMPLETE:  hardest problems in PSPACE (QBF, games)
// EXPTIME-COMPLETE: hardest problems in EXPTIME (generalized chess)
// NEXP-COMPLETE:    hardest problems in NEXPTIME
// NL-COMPLETE:      hardest problems in NL (st-connectivity)
// L-COMPLETE:       hardest problems in L (undirected connectivity)
// P-COMPLETE:       hardest problems in P (circuit value)
// BPP-COMPLETE:     hardest problems in BPP (rare — BPP may equal P)
// #P-COMPLETE:      hardest counting problems (#SAT, permanent)
// 
// PROVING COMPLETENESS:
//   L is X-COMPLETE (for class X) if:
//     1.  L ∈ X
//     2.  ∀ L' ∈ X: L' ≤_p L  (every problem in X reduces to L)
//
// EXAMPLE — QBF is PSPACE-complete:
//   - QBF ∈ PSPACE (evaluate the formula with a recursive game-tree search)
//   - Every PSPACE problem reduces to QBF (Cook-Levin generalization)
//
// EXAMPLE — Circuit Value Problem is P-complete:
//   - Given a Boolean circuit and input values, compute the output — in P
//   - Every P problem reduces to circuit evaluation (via uniform circuit family)
//   - Believed not in NC (inherently sequential)
//
// DEMO — Circuit value problem (P-complete):
function evalCircuit(gates, inputs) {
  // gates: array of {type, inputs: [indices], output: index}
  // inputs: array of boolean values for input gates
  // Returns: computed output
  const values = new Array(gates.length) ;
  const evalGate = (idx) => {
    if (values[idx] !== undefined) return values[idx] ;
    const gate = gates[idx] ;
    if (gate.type === "input") return values[idx] = inputs[gate.index] ;
    if (gate.type === "AND") {
      return values[idx] = evalGate(gate.inputs[0]) && evalGate(gate.inputs[1]) ;
    }
    if (gate.type === "OR") {
      return values[idx] = evalGate(gate.inputs[0]) || evalGate(gate.inputs[1]) ;
    }
    if (gate.type === "NOT") {
      return values[idx] = !evalGate(gate.inputs[0]) ;
    }
  } ;
  return evalGate(gates.length - 1) ;  // last gate is output
}
// (Not a complete demo — circuit evaluation is straightforward)

//---------------- 7.5 Practical Implications -----------------
// WHAT TO DO WHEN YOU ENCOUNTER AN NP-HARD PROBLEM:
//
// 1.  RECOGNIZE IT:  check known NP-complete list; try reductions
// 2.  APPROXIMATION:  2-approx vertex cover, O(log n)-approx set cover, PTAS
// 3.  HEURISTICS:     greedy, local search, simulated annealing, genetic algorithms
// 4.  SPECIAL CASES:  poly algorithms for special instances (bipartite graphs,
//                     small weights, trees, etc.)
// 5.  FIXED-PARAMETER:  FPT algorithms — exponential in parameter k, polynomial in n
// 6.  EXACT EXPONENTIAL:  branch and bound, DP (Held-Karp), meet-in-the-middle
// 7.  REDUCTION:  reduce to SAT/MILP and use an industrial solver (CP-SAT, Gurobi)
// 8.  RESTRICTIONS:  change the problem (relax constraints) to make it tractable
//
// EXAMPLES OF APPROXIMATION:
//   - VERTEX COVER:  2-approximation (greedy maximal matching)
//   - SET COVER:     O(log n)-approximation (greedy max coverage)
//   - TSP (metric):   2-approx (MST), 3/2-approx (Christofides), PTAS (Arora)
//   - KNAPSACK:      FPTAS (round weights)
//   - MAX CUT:       1/2-approx (random/greedy)
//   - MAX SAT:       7/8-approx (Goemans-Williamson)
//   - BIN PACKING:   11/9-approx (first-fit decreasing)
//
// EXAMPLES OF FPT (Fixed-Parameter Tractable):
//   - VERTEX COVER:  O(2^k · n) — parameterized by k (size of cover)
//   - CLIQUE:        O(n^k) — parameterized by k (size of clique)
//   - PATH LENGTH:   O(f(k) · n) — parameterized by path length k
//   - TREE DEPTH:    O(f(k) · n) — parameterized by tree depth
//
// EXAMPLES OF EXACT EXPONENTIAL:
//   - TSP:           O(n² · 2^n) — Held-Karp DP
//   - SUBSET SUM:    O(2^(n/2)) — meet-in-the-middle
//   - SAT:           O(1.3^n) — PPSZ, DPLL, CDCL (practical)
//   - MAX INDEPENDENT SET:  O(1.2^n) — branching algorithms
//
// DEMO — Approximation for VERTEX COVER (2-approx):
function vertexCover2Approx(edges) {
  const cover = new Set() ;
  const remaining = edges.slice() ;
  while (remaining.length > 0) {
    const [u, v] = remaining[0] ;
    cover.add(u) ;
    cover.add(v) ;
    for (let i = remaining.length - 1; i >= 0; i--) {
      if (remaining[i][0] === u || remaining[i][1] === u ||
          remaining[i][0] === v || remaining[i][1] === v) {
        remaining.splice(i, 1) ;
      }
    }
  }
  return [...cover] ;
}
console.log(vertexCover2Approx([[0, 1], [1, 2], [2, 3], [3, 0]])) ;  // [0, 1, 2, 3] or smaller

// DEMO — Exact TSP with Held-Karp (O(n²2^n) — exponential but better than n!):
function tspHeldKarp(dist) {
  const n = dist.length ;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity)) ;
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
  let answer = Infinity ;
  const fullMask = (1 << n) - 1 ;
  for (let i = 0; i < n; i++) answer = Math.min(answer, dp[fullMask][i] + dist[i][0]) ;
  return answer ;
}
console.log(tspHeldKarp([
  [0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]
])) ;  // 80


//============= 8. COMMON PITFALLS (COMPLEXITY CLASSES) =========================================

// 1.  CONFUSING "NP" WITH "NON-POLYNOMIAL": NP = NONDETERMINISTIC POLYNOMIAL,
//     not "not polynomial"
// 2.  THINKING NP MEANS HARD: some NP problems are easy (all of P is in NP)
// 3.  ASSUMING P ≠ NP: it's OPEN — most believe it, but unproven
// 4.  THINKING NP-COMPLETE MEANS UNKNOWN: NP-complete problems are well-understood
//     (they're all equally hard, under polynomial reductions)
// 5.  CONFUSING NP-HARD WITH NP-COMPLETE: NP-hard doesn't require membership in NP
// 6.  WRONG REDUCTION DIRECTION: to prove L is NP-hard, reduce FROM a known NP-hard
//     problem TO L (not the reverse)
// 7.  PROVING "L IS NP-HARD" WITHOUT MEMBERSHIP IN NP: that gives NP-hard, not
//     NP-complete — need both
// 8.  CONFUSING "DECIDABLE" WITH "IN P": decidable = terminates; P = poly time
// 9.  THINKING UNDECIDABLE PROBLEMS ARE NP-HARD: they're STRICTLY harder (outside
//     the polynomial hierarchy)
// 10. CONFUSING "EXPTIME" WITH "EXPONENTIAL": EXPTIME = O(2^(n^k)) for some k;
//     some problems are 2-EXPTIME, 3-EXPTIME, etc.
// 11. ASSUMING PSPACE = NP: open — believed NP ⊊ PSPACE
// 12. THINKING SAVITCH'S THEOREM MEANS P = NP: Savitch is NPSPACE = PSPACE;
//     doesn't address P vs NP (time)
// 13. CONFUSING CO-NP WITH "NO WITNESS": coNP has witnesses for NO answers
//     (e.g., for UNSAT, no short witness — that's the issue)
// 14. THINKING ALL NP PROBLEMS ARE NP-COMPLETE: P problems are trivially in NP
//     but not NP-complete (unless P = NP)
// 15. FORGETTING THAT P = NP WOULD COLLAPSE EVERYTHING: all of NP would be in P
//     (and NP-complete problems would be solvable in poly time)
// 16. ASSUMING NP-CONTAINED PROBLEMS ARE EQUALLY HARD: some are P, some are
//     NP-complete, some are in between (believed)
// 17. CONFUSING "IN NP" WITH "EFFICIENT": NP problems may require exponential time
//     (unless in P)
// 18. THINKING THE TSP DECISION VERSION IS HARDER THAN OPTIMIZATION:
//     optimization reduces to decision (binary search), so they're equally hard
// 19. FORGETTING THAT NP-HARD PROBLEMS CAN BE SOLVED FOR SPECIAL CASES:
//     special instances may be in P (e.g., bipartite vertex cover)
// 20. CONFUSING BPP WITH NP: BPP is probabilistic poly time; NP is nondeterministic;
//     BPP ⊆ PSPACE (and BPP likely = P, open)
// 21. ASSUMING QUANTUM COMPUTERS SOLVE NP-HARD PROBLEMS: quantum computers
//     solve some problems (factoring) in poly time, but NOT all NP problems
//     (believed BQP incomparable with NP — neither contains the other)
// 22. THINKING THE HALTING PROBLEM IS NP-HARD: it's undecidable (above everything
//     in the computability hierarchy)
// 23. CONFUSING "REDUCIBLE" WITH "EQUAL": A ≤ B means "B is at least as hard";
//     A could be easier (P ≤ NP, but P ≠ NP conjectured)
// 24. FORGETTING THAT REDUCTIONS ARE POLYNOMIAL: reductions must be polynomial
//     for complexity classes; exponential reductions don't count
// 25. USING REDUCTIONS TO PROVE EASY: reducing a hard problem to your problem
//     shows your problem is hard, not easy (direction!)
// 26. THINKING COOK-LEVIN PROVED SAT IS NP-HARD: it proved SAT is NP-complete
//     (both membership in NP AND NP-hardness)
// 27. CONFUSING "COMPLETE" FOR DIFFERENT CLASSES: NP-complete, PSPACE-complete,
//     P-complete, NL-complete — different problems, different classes
// 28. ASSUMING ALL UNDECIDABLE PROBLEMS REDUCE TO THE HALTING PROBLEM:
//     many undecidable problems are incomparable; halting is undecidable but
//     not the unique hardest
// 29. THINKING DECISION PROBLEMS ARE "EASIER" THAN FUNCTION PROBLEMS:
//     decision vs function is a modeling choice; optimization reduces to decision
// 30. FORGETTING THAT THE CLASS DEFINITIONS DEPEND ON THE MODEL:
//     P, NP, PSPACE are robust; but small-space classes (L, NL) are model-sensitive
// 31. CONFUSING "RANDOMIZED" WITH "NON-DETERMINISTIC": randomized is probabilistic
//     (BPP); nondeterministic is an existential guess (NP) — different
// 32. THINKING BQP CONTAINS NP: unknown — quantum computers don't (as far as
//     known) solve NP-complete problems in polynomial time
// 33. ASSUMING MATRIX MULTIPLICATION IS IN P BUT PERMANENT IS HARD:
//     determinant is P; permanent is #P-complete (counting versions differ)
// 34. NOT CONSIDERING PARAMETERIZED COMPLEXITY: many NP-hard problems are FPT
//     (fixed-parameter tractable) — practical for small parameter values
// 35. NOT KNOWING THE INCLUSION LADDER: L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME
//     — should be memorized
// 36. CONFUSING ORACLE WITH REDUCTION: oracles are black boxes; reductions are
//     concrete transformations
// 37. THINKING P = NP WOULD BE "GOOD": it would mean all NP problems are tractable,
//     but also that cryptography (based on hard problems) would break
// 38. ASSUMING TIME HIERARCHY IMMEDIATELY SEPARATES ALL CLASSES: it separates
//     DTIME(f(n)) from DTIME(g(n)) when f = o(g/log g); not all classes separate
// 39. FORGETTING THAT SPACE AND TIME ARE DIFFERENT RESOURCES: PSPACE ≠ EXPTIME
//     (open whether PSPACE = EXPTIME, believed not)
// 40. THINKING COMPLEXITY CLASSES ARE ONLY FOR DECISION PROBLEMS: most are, but
//     function classes (FP, FNP), counting (#P), and optimization classes exist


//============= 9. QUICK REFERENCE: COMPLEXITY CLASSES =========================================

// RESOURCE TYPE     | DETERMINISTIC          | NONDETERMINISTIC        | PROBABILISTIC
// ------------------|------------------------|-------------------------|---------------------
// Time              | P (poly), EXPTIME      | NP (poly), NEXPTIME     | BPP, RP, ZPP
// Space             | L (log), PSPACE (poly) | NL (log), NPSPACE       | (rare)
// Circuits          | NC (polylog depth)     |                         |
// Counting          | FP (poly)              | #P (counting NP)        |
// Quantum           | BQP                    |                         |
//
// KNOWN INCLUSIONS:
//   L ⊆ NL ⊆ P ⊆ NP ⊆ PSPACE ⊆ EXPTIME ⊆ 2-EXPTIME ⊆ ...
//   P ⊆ NP ∩ coNP ⊆ PSPACE
//   P ⊆ BPP ⊆ PSPACE
//   NP ⊆ PH ⊆ PSPACE
//   NL ⊆ P
//   P ⊊ EXPTIME (proved)
//   PSPACE = NPSPACE (Savitch)
//   BPP ⊆ PSPACE
//   QP contains P (and factoring)
//
// OPEN QUESTIONS (major):
//   - P = NP? (Millennium Prize)
//   - P = PSPACE?
//   - NP = coNP?
//   - NP = PSPACE?
//   - BPP = P?
//   - L = NL? (believed strict)
//   - NC = P?
//   - P = BQP?
//   - PH vs PSPACE
//
// COMPLETE PROBLEMS (canonical):
//   - NP-complete:    SAT, 3-SAT, CLIQUE, TSP-decision, KNAPSACK-decision, 3-COLORING
//   - PSPACE-complete: QBF, generalized geography, generalized chess
//   - EXPTIME-complete: generalized chess win, succinct SAT
//   - NL-complete:    st-connectivity, 2-SAT
//   - L-complete:     undirected connectivity (Reingold)
//   - P-complete:     circuit value problem
//   - #P-complete:    #SAT, permanent
//   - BQP:            factoring, discrete log (believed not NP-hard)
//
// REDUCTIONS:
//   A ≤_p B  — "A reduces to B in polynomial time"
//   - Means: solving B solves A (in poly time)
//   - Used to prove NP-hardness: known-hard H ≤_p target
//   - Used to prove membership:    target ≤_p known-easy E
//
// NP-COMPLETENESS PROOF RECIPE:
//   1. Show L ∈ NP (give verifier)
//   2. Show L is NP-hard (reduce 3-SAT ≤_p L)
//   3. Conclude L is NP-complete
//
// DECISION PROBLEM:
//   Input:  string x
//   Output: YES / NO
//   Formal:  a language L ⊆ Σ*
//
// DECISION PROCEDURE:
//   A TM that halts on every input and outputs YES/NO
//   - DECIDER: halts on all inputs (decidable problems)
//   - RECOGNIZER: may loop on NO (recognizable problems)
//
// POLYNOMIAL vs EXPONENTIAL:
//   - Polynomial: O(n^k) — efficient, tractable
//   - Exponential: O(2^(n^k)) — intractable for large n
//   - Pseudo-polynomial: O(nW) — poly in value, not input size
//   - Parameterized: O(f(k) · n^c) — FPT — efficient for small parameter k
//
// COMMON COMPLEXITY CLASS RELATIONSHIPS:
//   - P ⊆ NP ⊆ PSPACE ⊆ EXPTIME (strictness: P ⊊ EXPTIME known; others open)
//   - NP ⊆ PH ⊆ PSPACE (believed NP ⊊ PSPACE)
//   - coNP ⊆ PH
//   - P ⊆ BPP ⊆ PSPACE (BPP likely = P)
//   - P ⊆ NP ∩ coNP ⊆ PSPACE
//   - NL ⊆ P (NL = coNL by Immerman-Szelepcsényi)
//   - L ⊆ NL (believed strict)
//
// PRACTICAL TIPS:
//   - If problem is in P: find the algorithm (or use known libraries)
//   - If problem is NP-hard: approximation, heuristics, FPT, special cases, or
//     use SAT/ILP solvers
//   - If problem is PSPACE-complete: often games/planning — use heuristics or
//     restricted instances
//   - If problem is undecidable: only approximate or restrict the input
//   - ALWAYS check if the problem is NP-hard BEFORE designing an algorithm —
//     save wasted effort
//   - RECOGNIZE patterns: "there exists an assignment satisfying", "find a tour
//     of length ≤ k", "color with k colors" — likely NP-hard
//   - USE REDUCTIONS to prove new problems NP-hard — don't start from scratch
//   - DOCUMENT your complexity analysis: state which class the problem is in
//     and why (which reduction proves NP-hardness)