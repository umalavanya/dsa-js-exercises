//----------------------------------------------------------------------------------------------
//-------------------------- Disjoint Sets (Union-Find) ADT in JavaScript -----------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Disjoint Sets (Union-Find) =========================================

// A Disjoint Set (aka Union-Find) is an ABSTRACT DATA TYPE that maintains a
// collection of DISJOINT (non-overlapping) sets over a universe of elements
// Core operations:
//   makeSet(x)      — create a new singleton set containing x        O(1)
//   find(x)         — return the REPRESENTATIVE (root) of x's set    O(α(n)) ≈ O(1)
//   union(x, y)     — merge the sets containing x and y              O(α(n)) ≈ O(1)
//   connected(x,y)  — are x and y in the same set?                   O(α(n)) ≈ O(1)
// α(n) is the INVERSE ACKERMANN FUNCTION — effectively constant for any practical n
// α(n) ≤ 4 for n up to 10^600 — so union-find is "almost O(1)" per operation
// JavaScript has NO built-in Union-Find — implement it yourself
// Two key optimizations make it fast:
//   1. UNION BY RANK/SIZE — attach smaller tree under larger tree
//   2. PATH COMPRESSION    — flatten tree paths during find
// Together they give the near-constant amortized bound
// Used by: Kruskal's MST, connected components, cycle detection, percolation,
//   image processing, network connectivity, equivalence classes, LCA offline

//---------------- The Problem It Solves -----------------
// Dynamic connectivity: given a set of elements and a stream of union operations,
// answer "are x and y in the same connected component?"
// Naive approach: maintain a Set per component -> union is O(n) (merge sets)
// Union-Find:  union and find are both near-O(1) amortized
// The trick: represent each set as a TREE, with the root as the representative
// find(x) walks up to the root; union(x, y) links one root under another

//---------------- Core Representation -----------------
// Each element is an index 0..n-1 (or a key in a Map for arbitrary elements)
// parent[i] = the parent of i in the forest; roots have parent[i] === i
// The forest is a collection of trees, one tree per disjoint set
// The ROOT of each tree is the REPRESENTATIVE of its set

//---------------- Naive Union-Find (no optimizations) -----------------
// Educational only — O(n) worst case for find, O(n) for union
// Included to show WHY optimizations matter

class NaiveUnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i) ;
  }

  // find(x) — walk up to root — O(n) worst case (degenerate chain)
  find(x) {
    while (this.parent[x] !== x) {
      x = this.parent[x] ;
    }
    return x ;
  }

  // union(x, y) — attach root of x under root of y — O(n) worst case
  union(x, y) {
    const rx = this.find(x) ;
    const ry = this.find(y) ;
    if (rx === ry) return false ;       // already in same set
    this.parent[rx] = ry ;              // naive: no rank, can create long chain
    return true ;
  }

  connected(x, y) {
    return this.find(x) === this.find(y) ;
  }
}

//---------------- Union by Rank (first optimization) -----------------
// Attach the SMALLER tree under the LARGER tree's root
// rank[i] ≈ upper bound on tree height (log₂ of size)
// This keeps the tree height O(log n) WITHOUT path compression
// Without rank, a sequence of unions can create a linked list of length n -> O(n) find

class RankUnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i) ;
    this.rank = new Array(n).fill(0) ;   // rank = height upper bound
  }

  find(x) {
    while (this.parent[x] !== x) {
      x = this.parent[x] ;
    }
    return x ;
  }

  union(x, y) {
    const rx = this.find(x) ;
    const ry = this.find(y) ;
    if (rx === ry) return false ;

    // Attach smaller rank under larger rank
    if (this.rank[rx] < this.rank[ry]) {
      this.parent[rx] = ry ;
    } else if (this.rank[rx] > this.rank[ry]) {
      this.parent[ry] = rx ;
    } else {
      // Equal ranks: attach one under the other, increment rank
      this.parent[ry] = rx ;
      this.rank[rx]++ ;
    }
    return true ;
  }

  connected(x, y) {
    return this.find(x) === this.find(y) ;
  }
}

//---------------- Path Compression (second optimization) -----------------
// During find(x), make every node on the path point DIRECTLY to the root
// This flattens the tree, so future finds are faster
// Recursive version — simple but uses call stack (O(height) space)
// Iterative version — no stack, preferred for large inputs

class PathCompressionUF {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i) ;
  }

  // find(x) — recursive path compression — O(α(n)) amortized
  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]) ; // path compression
    }
    return this.parent[x] ;
  }

  // find(x) — iterative path compression — O(α(n)) amortized
  findIter(x) {
    let root = x ;
    while (this.parent[root] !== root) {
      root = this.parent[root] ;
    }
    // second pass: point every node on path to root
    while (this.parent[x] !== root) {
      const next = this.parent[x] ;
      this.parent[x] = root ;
      x = next ;
    }
    return root ;
  }

  // union(x, y) — naive (no rank) + path compression — O(α(n)) amortized
  // Note: path compression alone gives O(log n) amortized (not α(n))
  //       Combining with rank gives O(α(n))
  union(x, y) {
    const rx = this.find(x) ;
    const ry = this.find(y) ;
    if (rx === ry) return false ;
    this.parent[rx] = ry ;
    return true ;
  }
}

//---------------- Complete Union-Find (both optimizations) -----------------
// The production-grade implementation: union by rank + path compression
// Both operations are amortized O(α(n)) ≈ O(1)
// This is what you should use in interviews and real code

class UnionFind {
  constructor(n) {
    // parent[i] = parent of i; root has parent[i] = i
    this.parent = Array.from({ length: n }, (_, i) => i) ;
    // rank[i] = upper bound on height of tree rooted at i
    this.rank = new Array(n).fill(0) ;
    // Optional: size[i] = number of elements in set rooted at i (for size tracking)
    this.sizeArr = new Array(n).fill(1) ;
    // Number of disjoint sets (components)
    this.components = n ;
  }

  // find(x) — returns the representative (root) of x's set
  // Iterative path compression — O(α(n)) amortized, no recursion
  find(x) {
    let root = x ;
    while (this.parent[root] !== root) {
      root = this.parent[root] ;
    }
    // Path compression: point every node on the path directly to root
    while (this.parent[x] !== root) {
      const next = this.parent[x] ;
      this.parent[x] = root ;
      x = next ;
    }
    return root ;
  }

  // find(x) — recursive version (simpler, but stack depth = tree height)
  findRecursive(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.findRecursive(this.parent[x]) ;
    }
    return this.parent[x] ;
  }

  // union(x, y) — merges the sets containing x and y
  // Returns true if a merge happened, false if already in same set
  // Union by rank + path compression — O(α(n)) amortized
  union(x, y) {
    const rx = this.find(x) ;
    const ry = this.find(y) ;
    if (rx === ry) return false ;        // already in same set

    // Union by rank: attach smaller rank under larger
    if (this.rank[rx] < this.rank[ry]) {
      this.parent[rx] = ry ;
      this.sizeArr[ry] += this.sizeArr[rx] ;
    } else if (this.rank[rx] > this.rank[ry]) {
      this.parent[ry] = rx ;
      this.sizeArr[rx] += this.sizeArr[ry] ;
    } else {
      this.parent[ry] = rx ;
      this.rank[rx]++ ;
      this.sizeArr[rx] += this.sizeArr[ry] ;
    }
    this.components-- ;
    return true ;
  }

  // connected(x, y) — are x and y in the same set? — O(α(n))
  connected(x, y) {
    return this.find(x) === this.find(y) ;
  }

  // count() — number of disjoint sets — O(1)
  count() {
    return this.components ;
  }

  // setSize(x) — number of elements in x's set — O(α(n))
  setSize(x) {
    return this.sizeArr[this.find(x)] ;
  }

  // getSet(x) — return all elements in x's set — O(n)
  getSet(x) {
    const root = this.find(x) ;
    const result = [] ;
    for (let i = 0; i < this.parent.length; i++) {
      if (this.find(i) === root) result.push(i) ;
    }
    return result ;
  }

  // getAllSets() — return all disjoint sets as arrays — O(n)
  getAllSets() {
    const map = new Map() ;
    for (let i = 0; i < this.parent.length; i++) {
      const root = this.find(i) ;
      if (!map.has(root)) map.set(root, []) ;
      map.get(root).push(i) ;
    }
    return [...map.values()] ;
  }

  // toString() — debug representation
  toString() {
    return `UnionFind(${this.parent.length} elements, ${this.components} sets)` ;
  }
}

//---------------- Usage Example -----------------
const uf = new UnionFind(10) ;
console.log(uf.count()) ;             // 10 — each element is its own set

uf.union(0, 1) ;
uf.union(2, 3) ;
uf.union(0, 2) ;                       // merges {0,1} and {2,3} into {0,1,2,3}
console.log(uf.count()) ;             // 7
console.log(uf.connected(1, 3)) ;     // true
console.log(uf.connected(0, 5)) ;     // false
console.log(uf.setSize(0)) ;          // 4
console.log(uf.getAllSets()) ;        // [[0,1,2,3], [4], [5], [6], [7], [8], [9]]

uf.union(5, 6) ;
uf.union(5, 7) ;
console.log(uf.getAllSets()) ;        // [[0,1,2,3], [4], [5,6,7], [8], [9]]

//---------------- Arbitrary Keys (String/ID-based) -----------------
// For non-integer keys (user IDs, names, URLs), wrap Union-Find with a Map
// Map key -> internal integer index; delegate to integer Union-Find

class KeyedUnionFind {
  constructor() {
    this.index = new Map() ;             // key -> int id
    this.uf = new UnionFind(0) ;         // empty initially
  }

  // ensure a key has an id
  _ensure(key) {
    if (!this.index.has(key)) {
      const id = this.index.size ;
      this.index.set(key, id) ;
      this.uf.parent.push(id) ;
      this.uf.rank.push(0) ;
      this.uf.sizeArr.push(1) ;
      this.uf.components++ ;
    }
    return this.index.get(key) ;
  }

  add(key) {
    this._ensure(key) ;
    return this ;
  }

  union(keyA, keyB) {
    const a = this._ensure(keyA) ;
    const b = this._ensure(keyB) ;
    return this.uf.union(a, b) ;
  }

  connected(keyA, keyB) {
    if (!this.index.has(keyA) || !this.index.has(keyB)) return false ;
    return this.uf.connected(this.index.get(keyA), this.index.get(keyB)) ;
  }

  count() {
    return this.uf.count() ;
  }

  getSet(key) {
    if (!this.index.has(key)) return [] ;
    const id = this.index.get(key) ;
    const root = this.uf.find(id) ;
    const result = [] ;
    for (const [k, i] of this.index) {
      if (this.uf.find(i) === root) result.push(k) ;
    }
    return result ;
  }
}

const kuf = new KeyedUnionFind() ;
kuf.union("alice", "bob") ;
kuf.union("bob", "carol") ;
kuf.union("dave", "eve") ;
console.log(kuf.connected("alice", "carol")) ; // true
console.log(kuf.connected("alice", "dave")) ;  // false
console.log(kuf.getSet("alice")) ;             // ["alice", "bob", "carol"]

//---------------- Complexity Analysis -----------------
// NAIVE (no optimizations):
//   find     O(n) worst case
//   union    O(n) worst case
//
// UNION BY RANK ONLY:
//   find     O(log n) worst case (tree height bounded by log n)
//   union    O(log n)
//
// PATH COMPRESSION ONLY:
//   find     O(log n) amortized (actually O(log n) for a sequence)
//   union    O(log n) amortized
//
// BOTH (union by rank + path compression):
//   find     O(α(n)) amortized
//   union    O(α(n)) amortized
//   connected O(α(n)) amortized
//   α(n) ≤ 4 for n up to 10^600 — effectively O(1)
//
// Other:
//   makeSet  O(1)
//   count    O(1)
//   setSize  O(α(n))
//   getAllSets O(n)
//   space    O(n)

//---------------- Why α(n) Is "Almost Constant" -----------------
// α(n) = inverse Ackermann function
// For n = 10^80 (number of atoms in the universe), α(n) ≈ 4
// For n = 10^600, α(n) ≈ 4 still
// No practical input produces a value above 4
// This is the theoretically best possible for union-find (Tarjan's lower bound)
// So in Big O discussions, union-find is "effectively O(1) per operation"

//---------------- Classic Applications -----------------

// 1. Connected components in an undirected graph — O((V + E) α(V))
function countComponents(n, edges) {
  const uf = new UnionFind(n) ;
  for (const [u, v] of edges) {
    uf.union(u, v) ;
  }
  return uf.count() ;
}
console.log(countComponents(5, [[0,1], [1,2], [3,4]])) ; // 2

// 2. Cycle detection in an undirected graph — O(E α(V))
// If union(u, v) returns false (already connected), a cycle exists
function hasCycleUndirected(n, edges) {
  const uf = new UnionFind(n) ;
  for (const [u, v] of edges) {
    if (!uf.union(u, v)) return true ;   // u and v already connected -> cycle
  }
  return false ;
}
console.log(hasCycleUndirected(3, [[0,1], [1,2], [2,0]])) ; // true
console.log(hasCycleUndirected(3, [[0,1], [1,2]])) ;        // false

// 3. Kruskal's Minimum Spanning Tree — O(E log E) dominated by sort
function kruskalMST(n, edges) {
  // edges: [u, v, weight]
  edges.sort((a, b) => a[2] - b[2]) ;   // sort by weight ascending
  const uf = new UnionFind(n) ;
  const mst = [] ;
  let totalWeight = 0 ;

  for (const [u, v, w] of edges) {
    if (uf.union(u, v)) {                // accept edge if it doesn't create a cycle
      mst.push([u, v, w]) ;
      totalWeight += w ;
    }
    if (mst.length === n - 1) break ;    // MST complete
  }
  return { mst, totalWeight } ;
}

const edges = [
  [0, 1, 4],
  [0, 2, 1],
  [1, 2, 2],
  [1, 3, 5],
  [2, 3, 8],
] ;
const mstResult = kruskalMST(4, edges) ;
console.log(mstResult.totalWeight) ;   // 7
console.log(mstResult.mst) ;           // [[0,2,1], [1,2,2], [1,3,5]]

// 4. Number of islands (2D grid connectivity) — O(m × n × α(mn))
function numIslands(grid) {
  const rows = grid.length ;
  const cols = grid[0].length ;
  const uf = new UnionFind(rows * cols) ;
  let count = 0 ;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        count++ ;
        const id = r * cols + c ;
        // check up and left neighbors only (avoid double counting)
        if (r > 0 && grid[r - 1][c] === "1") {
          if (uf.union(id, (r - 1) * cols + c)) count-- ;
        }
        if (c > 0 && grid[r][c - 1] === "1") {
          if (uf.union(id, r * cols + (c - 1))) count-- ;
        }
      }
    }
  }
  return count ;
}

// 5. Account merge (LeetCode 721) — union by email
function accountsMerge(accounts) {
  const uf = new KeyedUnionFind() ;
  const emailToName = new Map() ;

  for (const account of accounts) {
    const [name, ...emails] = account ;
    for (const email of emails) {
      emailToName.set(email, name) ;
      uf.union(email, emails[0]) ;       // union all emails in this account
    }
  }

  const groups = new Map() ;
  for (const email of emailToName.keys()) {
    const root = uf.uf.find(uf.index.get(email)) ;
    if (!groups.has(root)) groups.set(root, []) ;
    groups.get(root).push(email) ;
  }

  const result = [] ;
  for (const emails of groups.values()) {
    emails.sort() ;
    result.push([emailToName.get(emails[0]), ...emails]) ;
  }
  return result ;
}

// 6. Redundant connection (find the edge that creates a cycle)
function findRedundantConnection(edges) {
  const uf = new UnionFind(edges.length + 1) ;
  for (const [u, v] of edges) {
    if (!uf.union(u, v)) return [u, v] ; // this edge creates the cycle
  }
  return [] ;
}
console.log(findRedundantConnection([[1,2], [1,3], [2,3]])) ; // [2, 3]

// 7. Number of provinces / friend circles — O(n² α(n))
function findCircleNum(isConnected) {
  const n = isConnected.length ;
  const uf = new UnionFind(n) ;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (isConnected[i][j] === 1) uf.union(i, j) ;
    }
  }
  return uf.count() ;
}

// 8. Smallest string with swaps (indices via union-find)
function smallestStringWithSwaps(s, pairs) {
  const n = s.length ;
  const uf = new UnionFind(n) ;
  for (const [a, b] of pairs) uf.union(a, b) ;

  // group characters by component
  const groups = new Map() ;
  for (let i = 0; i < n; i++) {
    const root = uf.find(i) ;
    if (!groups.has(root)) groups.set(root, []) ;
    groups.get(root).push(i) ;
  }

  // sort characters within each component and place them back
  const chars = s.split("") ;
  const result = new Array(n) ;
  for (const indices of groups.values()) {
    const sortedChars = indices.map(i => chars[i]).sort() ;
    indices.sort((a, b) => a - b) ;
    for (let k = 0; k < indices.length; k++) {
      result[indices[k]] = sortedChars[k] ;
    }
  }
  return result.join("") ;
}

// 9. LCA offline (Tarjan's algorithm) — needs Union-Find
// Advanced; uses DFS + union-find to answer many LCA queries in O(n + q α(n))

// 10. Percolation (statistical physics) — grid connectivity
// Each "open" cell is unioned with open neighbors; check if top connects to bottom

//---------------- Path Compression Variants -----------------
// Different compression strategies, all correct:

// 1. Full compression (used above) — every node points to root
//    Best amortized performance, but does two passes

// 2. Path halving — every other node points to its grandparent
//    Single pass, simple, nearly as fast as full compression
function findPathHalving(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]] ;   // point to grandparent
    x = parent[x] ;
  }
  return x ;
}

// 3. Path splitting — every node points to its grandparent
//    Similar to halving but visits all nodes on path
function findPathSplitting(parent, x) {
  while (parent[x] !== x) {
    const next = parent[x] ;
    parent[x] = parent[parent[x]] ;   // point to grandparent
    x = next ;
  }
  return x ;
}

// For interviews, full compression (iterative) + union by rank is the standard answer

//---------------- Union by Size vs Union by Rank -----------------
// UNION BY RANK:  rank[i] = upper bound on tree height
//   - Only increments when two equal-rank trees merge
//   - Rank ≤ log₂(n)
//   - Typically what's taught
//
// UNION BY SIZE:  size[i] = number of elements in tree
//   - Attach smaller size under larger
//   - Size is exact (useful for size queries)
//   - Same O(log n) bound
//   - Slightly simpler mental model, and gives setSize for free

class SizeUnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i) ;
    this.size = new Array(n).fill(1) ;
  }

  find(x) {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]] ; // path halving
      x = this.parent[x] ;
    }
    return x ;
  }

  union(x, y) {
    const rx = this.find(x) ;
    const ry = this.find(y) ;
    if (rx === ry) return false ;
    // Attach smaller tree under larger
    if (this.size[rx] < this.size[ry]) [rx, ry] = [ry, rx] ;
    this.parent[ry] = rx ;
    this.size[rx] += this.size[ry] ;
    return true ;
  }

  setSize(x) {
    return this.size[this.find(x)] ;
  }
}

//---------------- Template for Interviews -----------------
// The minimal union-find answer that impresses:

class QuickUnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i) ;
    this.rank = new Array(n).fill(0) ;
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]) ; // path compression
    }
    return this.parent[x] ;
  }

  union(x, y) {
    const rx = this.find(x) ;
    const ry = this.find(y) ;
    if (rx === ry) return false ;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry ;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx ;
    else { this.parent[ry] = rx ; this.rank[rx]++ ; }
    return true ;
  }
}

//---------------- Union-Find vs BFS/DFS for Connectivity -----------------
// Static graph (no additions):
//   BFS/DFS:   O(V + E) once, then O(1) per query (check component ID)
//   Union-Find: O((V + E) α(V)) once, then O(α(V)) per query
//   Both are fine; BFS/DFS is often simpler
//
// Dynamic graph (edges added over time):
//   BFS/DFS:   must re-run per edge -> O(E × (V + E)) terrible
//   Union-Find: O(α(V)) per edge — the clear winner
//   This is why union-find shines: incremental connectivity
//
// Offline connectivity queries (know all queries in advance):
//   Union-Find with Kruskal's or Tarjan's offline LCA — near-linear
//   BFS per query: O(Q × (V + E)) — much worse

//---------------- Common Pitfalls -----------------
// 1. Forgetting path compression — works but slower (O(log n) instead of O(α(n)))
// 2. Forgetting union by rank — path compression alone gives O(log n), not O(α(n))
// 3. Using recursive find on a deeply compressed chain -> stack overflow
//    -> prefer iterative find for large inputs
// 4. Union by rank without path compression still gives O(log n) — good but not optimal
// 5. Calling union on elements already connected — returns false; check the return value
// 6. Confusing 0-based and 1-based indexing — arrays are 0-based; convert if needed
// 7. Using UnionFind for arbitrary keys without wrapping in a Map
// 8. Assuming `count` updates automatically — decrement it in union
// 9. Re-creating UnionFind per query — wasteful; create once and reuse
// 10. Forgetting that union(x, y) mutates state — order of operations matters
// 11. Thinking getSet is O(1) — it's O(n) (iterates all elements)
// 12. Expecting union-find to support DELETE — it doesn't (no deletion in standard union-find)
// 13. Expecting union-find to give the PATH — it only gives connectivity; use BFS/DFS for paths
// 14. Misusing rank: rank is an upper bound on height, not exact height after compression
// 15. Union by rank and union by size together — pick one; don't double-maintain
// 16. Using union-find for directed graphs — it's for UNDIRECTED connectivity
// 17. Forgetting to sort edges by weight in Kruskal — gives a spanning tree, not minimum
// 18. Not checking `if (uf.union(u, v))` in Kruskal — could accept cycle-creating edges
// 19. Using union-find when a simple Set suffices — Set is for membership, not equivalence classes
// 20. Worst-case analysis: α(n) is amortized over a sequence, not per isolated operation

//---------------- When to Use Union-Find in JS -----------------
// 1. Dynamic connectivity — edges/relations added over time
// 2. Kruskal's MST — the canonical use
// 3. Cycle detection in undirected graphs
// 4. Connected components in static or dynamic graphs
// 5. Number of islands / provinces / friend circles
// 6. Account merging / entity resolution — group records by shared identifiers
// 7. Equivalence classes — "are these two things the same category?"
// 8. Percolation / grid connectivity / image segmentation
// 9. Smallest string with swaps — grouping indices
// 10. Offline LCA (Tarjan's algorithm)
// 11. Random maze generation (union-find over walls)
// 12. Network reliability — "is the network connected?"
// 13. Clustering with distance threshold — union if distance < threshold
// 14. Social network friend groups
// 15. Any "are these in the same group?" + "merge groups" problem

//---------------- Comparison with Other Structures -----------------
// STRUCTURE         | FIND/LOOKUP   | UNION/MERGE      | USE CASE
// ------------------|---------------|------------------|------------------------------
// Union-Find        | O(α(n))       | O(α(n))          | Dynamic connectivity, groups
// Set               | O(1) has      | O(n) to merge    | Membership, dedup
// Map               | O(1) get      | O(n) to merge    | Key-value associations
// BFS/DFS           | O(V+E) once   | must re-run      | Static connectivity, paths
// Adjacency list    | O(V+E) traverse| O(1) add edge   | Graph traversal
// Disjoint Set      | O(α(n))       | O(α(n))          | Equivalence classes
//
// Union-Find is not a graph — it's an abstraction over connectivity
// It does NOT store the actual edges or paths — only the partition

//---------------- Big O Summary -----------------
// OPERATION                    | TIME (with both optimizations)
// -----------------------------|-------------------------------
// makeSet(x)                   | O(1)
// find(x)                      | O(α(n)) amortized
// union(x, y)                  | O(α(n)) amortized
// connected(x, y)              | O(α(n)) amortized
// count()                      | O(1)
// setSize(x)                   | O(α(n))
// getAllSets()                 | O(n)
// space                        | O(n)
//
// Without optimizations:
//   find: O(n) worst | union: O(n) worst
// Union by rank only:
//   find: O(log n)   | union: O(log n)
// Path compression only:
//   find: O(log n) amortized
// Both:
//   find: O(α(n)) amortized — near-constant