//----------------------------------------------------------------------------------------------
//-------------------------- Sets in JavaScript ------------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Sets =========================================

// A Set is a COLLECTION of UNIQUE values — no duplicates allowed
// Order of insertion is preserved (iteration follows insertion order)
// Values can be ANY type: primitives, objects, functions, NaN, undefined
// Uniqueness is determined by SameValueZero:
//   - Primitives compared by value (NaN === NaN is true in Sets!)
//   - Objects compared by REFERENCE (two {} are different elements)
// Sets are hash-based -> add/has/delete are O(1) average
// JavaScript has a built-in Set class (ES2015) — no need to implement one
// WeakSet exists for object-only, weakly-held collections (GC-friendly)
// Sets are used for: deduplication, membership tests, set algebra,
//   graph adjacency, tracking visited nodes, unique collections

//---------------- Set vs Array -----------------
// Array:  ordered, indexed, duplicates allowed, O(n) includes/indexOf
// Set:    ordered (insertion), NOT indexed, unique, O(1) has/add/delete
// Use Set when: uniqueness matters, membership checks are frequent
// Use Array when: index access, duplicates, order manipulation needed
// Set is NOT a replacement for Array — they solve different problems

//---------------- Set vs Object/Map -----------------
// Object: string/symbol keys only, values can be anything, plain-object pitfalls (__proto__)
// Map:    any-type keys, key-value pairs, O(1) get/set/has
// Set:    values only (no keys), unique, O(1) has/add/delete
// Use Set for a collection of unique VALUES; use Map for key -> value associations
// Use Object for structured records with known string keys (with caveats)

//---------------- Creating a Set -----------------
// 1. Empty set
const empty = new Set() ;

// 2. From an iterable (array, string, another Set, Map keys/values)
const fromArray = new Set([1, 2, 2, 3, 3, 3]) ;
console.log(fromArray) ;              // Set(3) { 1, 2, 3 } — duplicates removed

const fromString = new Set("hello") ;
console.log(fromString) ;             // Set(4) { "h", "e", "l", "o" }

const fromSet = new Set(fromArray) ;  // shallow copy
console.log(fromSet.size) ;           // 3

// 3. From array with transformation (no direct map, so spread + map)
const doubled = new Set([1, 2, 3].map(x => x * 2)) ;
console.log(doubled) ;                // Set(3) { 2, 4, 6 }

// 4. Set constructor accepts any iterable — including generators
function* gen() { yield 1 ; yield 2 ; yield 2 ; yield 3 ; }
console.log(new Set(gen())) ;         // Set(3) { 1, 2, 3 }

//---------------- Core Operations -----------------
const s = new Set([1, 2, 3]) ;

// add(value) — O(1) average, returns the Set (chainable)
s.add(4) ;
s.add(2) ;                            // already exists — ignored
console.log(s) ;                      // Set(4) { 1, 2, 3, 4 }

// has(value) — O(1) average, boolean
console.log(s.has(2)) ;               // true
console.log(s.has(99)) ;              // false

// delete(value) — O(1) average, returns boolean (true if removed)
console.log(s.delete(3)) ;            // true
console.log(s.delete(99)) ;           // false
console.log(s) ;                      // Set(3) { 1, 2, 4 }

// clear() — O(1) (well, O(n) to release references), removes all
s.clear() ;
console.log(s.size) ;                 // 0

// size — O(1), number of elements (property, NOT method)
const t = new Set([1, 2, 3]) ;
console.log(t.size) ;                 // 3

//---------------- Iteration -----------------
const set = new Set(["a", "b", "c"]) ;

// for...of — iterates VALUES in insertion order
for (const v of set) console.log(v) ;  // "a", "b", "c"

// forEach(callback) — callback(value, value, set) — note: value twice!
set.forEach((value, valueAgain, setRef) => {
  console.log(value, valueAgain, setRef === set) ;
}) ;
// "a" "a" true
// "b" "b" true
// "c" "c" true

// keys() / values() — BOTH return values iterator (Sets have no keys!)
console.log([...set.keys()]) ;        // ["a", "b", "c"]
console.log([...set.values()]) ;      // ["a", "b", "c"]  (same as keys)
console.log([...set.entries()]) ;     // [["a", "a"], ["b", "b"], ["c", "c"]]

// Spread to array — O(n)
console.log([...set]) ;               // ["a", "b", "c"]
console.log(Array.from(set)) ;        // ["a", "b", "c"]

// Set is iterable — works with destructuring, spread, for...of
const [first, second] = set ;
console.log(first, second) ;          // "a" "b"

//---------------- Set Operations (ES2025+, but usable via helpers) -----------------
// The spec added native set methods (union, intersection, difference, etc.)
// As of 2024, they are Stage 3 / shipping in some engines.
// Safe approach: implement as helper functions (works everywhere)

const A = new Set([1, 2, 3, 4]) ;
const B = new Set([3, 4, 5, 6]) ;

// 1. Union — all elements from both sets — O(n + m)
function union(setA, setB) {
  return new Set([...setA, ...setB]) ;
}
console.log(union(A, B)) ;            // Set(6) { 1, 2, 3, 4, 5, 6 }

// 2. Intersection — elements in BOTH sets — O(min(n, m)) with smaller iteration
function intersection(setA, setB) {
  const [small, large] = setA.size <= setB.size ? [setA, setB] : [setB, setA] ;
  const result = new Set() ;
  for (const v of small) {
    if (large.has(v)) result.add(v) ;
  }
  return result ;
}
console.log(intersection(A, B)) ;     // Set(2) { 3, 4 }

// 3. Difference — elements in A but NOT in B — O(n)
function difference(setA, setB) {
  const result = new Set() ;
  for (const v of setA) {
    if (!setB.has(v)) result.add(v) ;
  }
  return result ;
}
console.log(difference(A, B)) ;       // Set(2) { 1, 2 }

// 4. Symmetric difference — elements in ONE but not both — O(n + m)
function symmetricDifference(setA, setB) {
  const result = new Set(setA) ;
  for (const v of setB) {
    if (result.has(v)) result.delete(v) ;
    else result.add(v) ;
  }
  return result ;
}
console.log(symmetricDifference(A, B)) ; // Set(4) { 1, 2, 5, 6 }

// 5. Subset — is A a subset of B? — O(n) where n = |A|
function isSubset(subset, superset) {
  for (const v of subset) {
    if (!superset.has(v)) return false ;
  }
  return true ;
}
console.log(isSubset(new Set([1, 2]), A)) ;  // true
console.log(isSubset(A, new Set([1, 2]))) ;  // false

// 6. Superset — is A a superset of B? — reverse of subset
function isSuperset(superset, subset) {
  return isSubset(subset, superset) ;
}
console.log(isSuperset(A, new Set([1, 2]))) ; // true

// 7. Disjoint — no common elements — O(min(n, m))
function isDisjoint(setA, setB) {
  const [small, large] = setA.size <= setB.size ? [setA, setB] : [setB, setA] ;
  for (const v of small) {
    if (large.has(v)) return false ;
  }
  return true ;
}
console.log(isDisjoint(new Set([1, 2]), new Set([3, 4]))) ;  // true
console.log(isDisjoint(A, B)) ;                              // false

// 8. Equality — same elements regardless of order — O(n)
function setsEqual(setA, setB) {
  if (setA.size !== setB.size) return false ;
  for (const v of setA) {
    if (!setB.has(v)) return false ;
  }
  return true ;
}
console.log(setsEqual(new Set([1, 2, 3]), new Set([3, 2, 1]))) ; // true

// Native set methods (ES2025, Node 22+, modern browsers) — use if available:
// A.union(B), A.intersection(B), A.difference(B),
// A.symmetricDifference(B), A.isSubsetOf(B), A.isSupersetOf(B), A.isDisjointFrom(B)
if (typeof A.union === "function") {
  console.log(A.union(B)) ;           // Set(6) { 1, 2, 3, 4, 5, 6 }
}

//---------------- Deduplication Patterns -----------------

// 1. Dedupe an array — O(n) with Set (fastest)
const arr = [1, 2, 2, 3, 3, 3, 4] ;
const unique = [...new Set(arr)] ;
console.log(unique) ;                 // [1, 2, 3, 4]

// 2. Count unique values — O(n)
const uniqueCount = new Set(arr).size ;
console.log(uniqueCount) ;            // 4

// 3. Dedupe objects by a KEY — Set alone doesn't help (reference equality)
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 1, name: "Alice" },          // duplicate id
] ;
function dedupeByKey(arr, keyFn) {
  const seen = new Set() ;
  return arr.filter(item => {
    const key = keyFn(item) ;
    if (seen.has(key)) return false ;
    seen.add(key) ;
    return true ;
  }) ;
}
console.log(dedupeByKey(users, u => u.id)) ;
// [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }]

// 4. Unique characters in a string
const uniqueChars = [...new Set("mississippi")] ;
console.log(uniqueChars.join("")) ;   // "misp"

//---------------- Membership and Lookup -----------------

// 1. Fast membership check — O(1) vs Array's O(n)
const allowed = new Set(["admin", "editor", "viewer"]) ;
function checkAccess(role) {
  return allowed.has(role) ;
}
console.log(checkAccess("admin")) ;   // true
console.log(checkAccess("guest")) ;   // false

// 2. Visited tracking in graph/tree traversal — O(1) per check
function bfsVisited(graph, start) {
  const visited = new Set([start]) ;
  const queue = [start] ;
  const order = [] ;
  let head = 0 ;
  while (head < queue.length) {
    const node = queue[head++] ;
    order.push(node) ;
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor) ;
        queue.push(neighbor) ;
      }
    }
  }
  return order ;
}

// 3. Cycle detection in a directed graph — DFS with two sets
function hasCycleDirected(graph) {
  const visited = new Set() ;
  const inStack = new Set() ;

  function dfs(node) {
    if (inStack.has(node)) return true ;     // back edge = cycle
    if (visited.has(node)) return false ;    // already processed
    visited.add(node) ;
    inStack.add(node) ;
    for (const neighbor of graph[node] || []) {
      if (dfs(neighbor)) return true ;
    }
    inStack.delete(node) ;
    return false ;
  }

  for (const node of Object.keys(graph)) {
    if (dfs(node)) return true ;
  }
  return false ;
}
console.log(hasCycleDirected({ A: ["B"], B: ["C"], C: ["A"] })) ; // true
console.log(hasCycleDirected({ A: ["B"], B: ["C"], C: [] })) ;    // false

// 4. Unique pairs — two-sum with Set (no duplicates)
function twoSumUnique(nums, target) {
  const seen = new Set() ;
  const pairs = [] ;
  for (const n of nums) {
    if (seen.has(target - n)) {
      pairs.push([target - n, n]) ;
    }
    seen.add(n) ;
  }
  return pairs ;
}
console.log(twoSumUnique([1, 2, 3, 4, 5], 6)) ; // [[2, 4], [1, 5]]

//---------------- Equality and Reference Semantics -----------------
// Primitives: compared by VALUE (SameValueZero)
const s1 = new Set([1, 2, 3]) ;
const s2 = new Set([1, 2, 3]) ;
console.log(s1 === s2) ;              // false — different Set objects

// NaN is treated as equal to NaN in Sets (SameValueZero)
const nanSet = new Set([NaN, NaN]) ;
console.log(nanSet.size) ;            // 1
console.log(nanSet.has(NaN)) ;        // true

// +0 and -0 are treated as the SAME value
const zeroSet = new Set([0, -0]) ;
console.log(zeroSet.size) ;           // 1

// Objects are compared by REFERENCE — two identical-looking objects are DIFFERENT
const obj1 = { a: 1 } ;
const obj2 = { a: 1 } ;
const objSet = new Set([obj1, obj2]) ;
console.log(objSet.size) ;            // 2 — different references!
console.log(objSet.has(obj1)) ;       // true
console.log(objSet.has({ a: 1 })) ;   // false — new object, new reference

// To dedupe objects by value, use a Map keyed by a serialized form or custom logic

//---------------- WeakSet -----------------
// WeakSet holds OBJECTS only (no primitives) — and holds them WEAKLY
// "Weak" means: if no other references exist, the object can be garbage-collected
// WeakSet is NOT iterable, has NO size property
// Methods: add, has, delete only
// Use cases: tagging objects without preventing GC, memoization of DOM nodes

const ws = new WeakSet() ;
const obj = { id: 1 } ;
ws.add(obj) ;
console.log(ws.has(obj)) ;            // true
console.log(ws.delete(obj)) ;         // true
// ws.add(1) ;                        // TypeError: Invalid value used in weak set

// WeakSet in practice — track processed DOM nodes without leaks
function markProcessed(element) {
  const processed = new WeakSet() ;
  if (!processed.has(element)) {
    processed.add(element) ;
    // ... do work
  }
}

// WeakSet vs Set:
//   Set:      holds any values, iterable, has size, STRONG references (prevents GC)
//   WeakSet:  holds objects only, NOT iterable, NO size, WEAK references (allows GC)
//   Use WeakSet for memory-sensitive caches/tags; use Set for everything else

//---------------- Set Performance and Big O -----------------
// OPERATION      | TIME COMPLEXITY (average) | NOTES
// ---------------|---------------------------|----------------------------
// add(x)         | O(1)                      | hash-based
// has(x)         | O(1)                      | hash-based
// delete(x)      | O(1)                      | hash-based
// size           | O(1)                      | property
// clear()        | O(n)                      | must release all references
// forEach/iter   | O(n)                      | insertion order
// [...set]       | O(n)                      | spread to array
// union          | O(n + m)                  | iterate both
// intersection   | O(min(n, m))              | iterate smaller, has() on larger
// difference     | O(n)                      | iterate setA, has() on setB
// symmetricDiff  | O(n + m)                  | iterate both
// isSubset       | O(n)                      | iterate subset
// isDisjoint     | O(min(n, m))              | iterate smaller
// equality       | O(n)                      | compare sizes then elements
// Worst case     | O(n)                      | hash collisions (rare, engine-dependent)

//---------------- Common Pitfalls -----------------
// 1. Assuming Set is ordered for comparisons — Sets preserve insertion order,
//    but `===` compares references, NOT contents
// 2. Comparing two Sets with `===` -> always false (use setsEqual helper)
// 3. Trying to index a Set: set[0] is undefined — Sets are NOT arrays
// 4. Expecting `set.length` — it's `set.size` (property, not method)
// 5. Using objects in a Set without realizing reference equality — {a:1} !== {a:1}
// 6. Assuming NaN is not deduplicated — SameValueZero treats NaN === NaN
// 7. Assuming +0 and -0 are different — SameValueZero treats them as equal
// 8. Treating WeakSet like Set — not iterable, no size, objects only
// 9. Using WeakSet for primitives -> TypeError
// 10. Trying to store WeakSet in JSON — not serializable
// 11. Relying on native set methods (union, intersection) in older environments —
//     check availability or use helper functions
// 12. Using Set for ordered comparisons where Array is better (sorting, index access)
// 13. Expecting `delete` to throw if missing — it returns false silently
// 14. Mutating a Set while iterating — behaviors are defined but can be surprising
// 15. Assuming O(1) guaranteed — it's O(1) AVERAGE; worst case is O(n) with hash collisions
// 16. Set of Sets — Sets are objects, reference-compared; two equal Sets are different elements
// 17. Using Set to dedupe array of objects by value — fails, use custom key logic
// 18. Confusing Set with Map — Map has key-value pairs, Set has values only
// 19. Forgetting that `[...set]` allocates a new array — O(n) copy
// 20. Assuming `set.forEach` passes only value — it passes (value, value, set)

//---------------- When to Use Sets in JS -----------------
// 1. Deduplication — fastest way to remove duplicates from an array
// 2. Membership tests — O(1) has() vs O(n) array includes()
// 3. Set algebra — union, intersection, difference, subset
// 4. Visited tracking — BFS/DFS, cycle detection, graph traversal
// 5. Unique collections — tags, categories, permission roles
// 6. Two-sum / pair finding — O(n) with Set
// 7. Sliding window distinct counts — with a Set and careful removal
// 8. Anagram checking — compare character Sets (or sorted strings)
// 9. Removing duplicates while preserving order
// 10. WeakSet for DOM node tagging without memory leaks
// 11. Fast lookup tables — allowed values, enum-like structures
// 12. Intersection of user permissions — common roles
// 13. Unique random generation — retry until size grows
// 14. Set-based graph adjacency for simple graphs
// 15. Any "have I seen this before?" problem

//---------------- Set vs Map vs Array: When to Use Which -----------------
// SET:   collection of unique VALUES — "is X in the collection?"
// MAP:   key -> value associations — "what's the value for key X?"
// ARRAY: ordered list with duplicates and index access — "what's the 3rd element?"
//
// Example decision flow:
//   - Need uniqueness?                       -> Set
//   - Need key-value associations?           -> Map
//   - Need index access / order / duplicates? -> Array
//   - Need O(1) membership on values?        -> Set
//   - Need O(1) membership on keys?          -> Map (or Object with care)
//   - Need sorted iteration?                 -> Array + sort, or BST

//---------------- Practical Set Examples -----------------

// 1. Unique visitors per day
function uniqueVisitors(visitorLog) {
  return new Set(visitorLog).size ;
}
console.log(uniqueVisitors(["alice", "bob", "alice", "carol"])) ; // 3

// 2. Find common elements in two arrays — O(n + m)
function commonElements(arr1, arr2) {
  const set1 = new Set(arr1) ;
  return [...new Set(arr2.filter(x => set1.has(x)))] ;
}
console.log(commonElements([1, 2, 3, 4], [3, 4, 5, 6])) ; // [3, 4]

// 3. Remove duplicates from array of primitives — O(n)
function dedupe(arr) {
  return [...new Set(arr)] ;
}
console.log(dedupe([1, 2, 2, 3, 1])) ; // [1, 2, 3]

// 4. Check if two strings are anagrams — O(n)
function areAnagrams(str1, str2) {
  if (str1.length !== str2.length) return false ;
  const count1 = new Map() ;
  for (const ch of str1) count1.set(ch, (count1.get(ch) || 0) + 1) ;
  for (const ch of str2) {
    if (!count1.has(ch)) return false ;
    const c = count1.get(ch) - 1 ;
    if (c === 0) count1.delete(ch) ;
    else count1.set(ch, c) ;
  }
  return count1.size === 0 ;
}

// 5. Longest substring without repeating characters — O(n)
function longestSubstringNoRepeats(s) {
  const seen = new Set() ;
  let left = 0 ;
  let maxLen = 0 ;
  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]) ;
      left++ ;
    }
    seen.add(s[right]) ;
    maxLen = Math.max(maxLen, right - left + 1) ;
  }
  return maxLen ;
}
console.log(longestSubstringNoRepeats("abcabcbb")) ; // 3 ("abc")

// 6. Find missing number in range — O(n)
function findMissing(nums, n) {
  const set = new Set(nums) ;
  for (let i = 1; i <= n; i++) {
    if (!set.has(i)) return i ;
  }
  return -1 ;
}
console.log(findMissing([1, 2, 4, 5], 5)) ; // 3

// 7. Intersection of multiple arrays
function intersectionMultiple(arrays) {
  if (arrays.length === 0) return [] ;
  let result = new Set(arrays[0]) ;
  for (let i = 1; i < arrays.length; i++) {
    const current = new Set(arrays[i]) ;
    result = new Set([...result].filter(x => current.has(x))) ;
  }
  return [...result] ;
}
console.log(intersectionMultiple([[1, 2, 3], [2, 3, 4], [3, 4, 5]])) ; // [3]

// 8. Unique by a property in array of objects
const products = [
  { id: 1, name: "Book" },
  { id: 2, name: "Pen" },
  { id: 1, name: "Book" },
] ;
const uniqueIds = new Set(products.map(p => p.id)) ;
console.log(uniqueIds.size) ; // 2
