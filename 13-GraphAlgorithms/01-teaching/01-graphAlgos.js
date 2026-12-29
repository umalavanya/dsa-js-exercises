//----------------------------------------------------------------------------------------------
//-------------------------- Graph Algorithms in JavaScript -------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Graphs =========================================

// A graph G = (V, E) is a set of VERTICES (nodes) and EDGES (connections)
// Graphs model relationships: social networks, maps, dependency trees, the web
// Types:
//   UNDIRECTED — edges have no direction (friendship)
//   DIRECTED   — edges have direction (followers, one-way streets)
//   WEIGHTED   — edges carry a cost (distance, time, capacity)
//   UNWEIGHTED — edges are binary (exists or not)
//   CYCLIC / ACYCLIC — whether cycles exist (DAG = directed acyclic graph)
//   CONNECTED / DISCONNECTED — whether all nodes are reachable
//   SIMPLE — no self-loops, no parallel edges
//   BIPARTITE — vertices split into two sets, edges only between sets
// JavaScript has NO built-in graph — implement with adjacency list or matrix
// Graphs are used by: maps/navigation, social networks, dependency resolution,
//   compilers, network routing, recommendation engines, game AI, circuit design

//---------------- Graph Representations -----------------
// 1. ADJACENCY LIST — Map/object: node -> [neighbors]
//    Space O(V + E), edge lookup O(deg), best for SPARSE graphs (most real graphs)
// 2. ADJACENCY MATRIX — 2D array: matrix[u][v] = weight/1
//    Space O(V²), edge lookup O(1), best for DENSE graphs
// 3. EDGE LIST — array of [u, v, w]
//    Space O(E), best for Kruskal's MST and edge-centric algorithms
// 4. Adjacency list is the DEFAULT choice in JavaScript — V8 optimizes Maps/objects

//---------------- Adjacency List (recommended default) -----------------
// Using a Map: node -> array of neighbors (or [neighbor, weight] pairs)

// Unweighted, undirected:
const graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["A", "D"]],
  ["C", ["A", "D"]],
  ["D", ["B", "C", "E"]],
  ["E", ["D"]],
]) ;

// Weighted, directed:
const weightedGraph = new Map([
  ["A", [["B", 4], ["C", 2]]],
  ["B", [["C", 5], ["D", 10]]],
  ["C", [["E", 3]]],
  ["D", [["F", 11]]],
  ["E", [["D", 4]]],
  ["F", []],
]) ;

// Build helper — add edge to undirected graph
function addEdge(g, u, v) {
  if (!g.has(u)) g.set(u, []) ;
  if (!g.has(v)) g.set(v, []) ;
  g.get(u).push(v) ;
  g.get(v).push(u) ;     // omit for directed
}

// Build helper — add weighted directed edge
function addWeightedEdge(g, u, v, w) {
  if (!g.has(u)) g.set(u, []) ;
  if (!g.has(v)) g.set(v, []) ;
  g.get(u).push([v, w]) ;
  // g.get(v).push([u, w]) ; // add for undirected
}

//---------------- Adjacency List as Plain Object -----------------
// Faster property access than Map for string keys (V8 optimizes plain objects)
const objGraph = {
  A: ["B", "C"],
  B: ["A", "D"],
  C: ["A", "D"],
  D: ["B", "C", "E"],
  E: ["D"],
} ;
// Caveat: object keys are strings; use Map for non-string keys or to avoid prototype pollution

//---------------- Adjacency Matrix -----------------
// matrix[i][j] = 1 (or weight) if edge i->j exists, 0 otherwise
// O(1) edge existence check, O(V²) space
function createMatrix(n) {
  return Array.from({ length: n }, () => new Array(n).fill(0)) ;
}
const matrix = createMatrix(4) ;
matrix[0][1] = 1 ; matrix[1][0] = 1 ;  // undirected edge 0-1
matrix[1][2] = 1 ; matrix[2][1] = 1 ;
matrix[2][3] = 1 ; matrix[3][2] = 1 ;

function hasEdge(matrix, u, v) {
  return matrix[u][v] !== 0 ;
}

//---------------- When to Use Which Representation -----------------
// ADJACENCY LIST:
//   - Sparse graphs (E << V²) — most real-world graphs
//   - Iterating neighbors is O(deg) — fast
//   - Edge lookup O(deg) — linear scan
//   - Space O(V + E)
//
// ADJACENCY MATRIX:
//   - Dense graphs (E ≈ V²)
//   - O(1) edge existence check
//   - Space O(V²) — prohibitive for large V
//   - Iterating all neighbors is O(V) even if degree is small
//
// EDGE LIST:
//   - Kruskal's MST (sort edges by weight)
//   - Bellman-Ford (iterate all edges V-1 times)
//   - Space O(E)

//============= Traversals =========================================

//---------------- BFS (Breadth-First Search) -----------------
// Explores level by level — visits all neighbors before going deeper
// Uses a QUEUE (FIFO) — O(V + E) time, O(V) space
// Finds SHORTEST PATH in UNWEIGHTED graphs
// Can detect bipartiteness, connected components, shortest path

function bfs(graph, start) {
  const visited = new Set([start]) ;
  const queue = [start] ;
  const order = [] ;
  let head = 0 ;                          // O(1) dequeue via head index

  while (head < queue.length) {
    const node = queue[head++] ;
    order.push(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor) ;
        queue.push(neighbor) ;
      }
    }
  }
  return order ;
}

// BFS with distances — shortest path in unweighted graph
function bfsDistances(graph, start) {
  const dist = new Map([[start, 0]]) ;
  const queue = [start] ;
  let head = 0 ;

  while (head < queue.length) {
    const node = queue[head++] ;
    for (const neighbor of graph.get(node) || []) {
      if (!dist.has(neighbor)) {
        dist.set(neighbor, dist.get(node) + 1) ;
        queue.push(neighbor) ;
      }
    }
  }
  return dist ;
}

// BFS shortest path reconstruction (parent pointers)
function bfsShortestPath(graph, start, end) {
  const visited = new Set([start]) ;
  const parent = new Map([[start, null]]) ;
  const queue = [start] ;
  let head = 0 ;

  while (head < queue.length) {
    const node = queue[head++] ;
    if (node === end) break ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor) ;
        parent.set(neighbor, node) ;
        queue.push(neighbor) ;
      }
    }
  }
  if (!parent.has(end)) return null ;     // no path
  const path = [] ;
  let cur = end ;
  while (cur !== null) {
    path.push(cur) ;
    cur = parent.get(cur) ;
  }
  return path.reverse() ;
}

//---------------- DFS (Depth-First Search) -----------------
// Explores as deep as possible before backtracking
// Uses a STACK (or recursion) — O(V + E) time, O(V) space
// Used for: cycle detection, topological sort, connected components, path finding

// Recursive DFS
function dfsRecursive(graph, node, visited = new Set()) {
  visited.add(node) ;
  for (const neighbor of graph.get(node) || []) {
    if (!visited.has(neighbor)) {
      dfsRecursive(graph, neighbor, visited) ;
    }
  }
  return visited ;
}

// Iterative DFS (explicit stack — avoids recursion depth limits)
function dfsIterative(graph, start) {
  const visited = new Set() ;
  const stack = [start] ;
  const order = [] ;

  while (stack.length) {
    const node = stack.pop() ;
    if (visited.has(node)) continue ;
    visited.add(node) ;
    order.push(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) stack.push(neighbor) ;
    }
  }
  return order ;
}

//---------------- BFS vs DFS -----------------
// BFS:  shortest path (unweighted), level order, bipartite check, connected components
// DFS:  cycle detection, topological sort, strongly connected components, path existence
// BFS uses QUEUE, DFS uses STACK/RECURSION
// Both O(V + E) — choose based on the problem, not performance

//============= Connected Components =========================================

//---------------- Connected Components (undirected) -----------------
// Count/identify groups of nodes connected by paths
// Can use BFS, DFS, or Union-Find

// BFS/DFS approach — O(V + E)
function connectedComponents(graph) {
  const visited = new Set() ;
  const components = [] ;

  for (const node of graph.keys()) {
    if (visited.has(node)) continue ;
    const component = [] ;
    const queue = [node] ;
    visited.add(node) ;
    let head = 0 ;

    while (head < queue.length) {
      const cur = queue[head++] ;
      component.push(cur) ;
      for (const neighbor of graph.get(cur) || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor) ;
          queue.push(neighbor) ;
        }
      }
    }
    components.push(component) ;
  }
  return components ;
}

//---------------- Number of Islands (2D grid BFS/DFS) -----------------
// Classic connected components on a grid — O(m × n)
function numIslands(grid) {
  const rows = grid.length ;
  const cols = grid[0].length ;
  let count = 0 ;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]] ;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") return ;
    grid[r][c] = "0" ;                     // mark visited
    for (const [dr, dc] of dirs) dfs(r + dr, c + dc) ;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        count++ ;
        dfs(r, c) ;
      }
    }
  }
  return count ;
}

//============= Cycle Detection =========================================

//---------------- Cycle in Undirected Graph -----------------
// DFS with parent tracking — O(V + E)
// If we encounter a visited node that is NOT the parent, there's a cycle

function hasCycleUndirected(graph) {
  const visited = new Set() ;

  function dfs(node, parent) {
    visited.add(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor, node)) return true ;
      } else if (neighbor !== parent) {
        return true ;                      // back edge to ancestor = cycle
      }
    }
    return false ;
  }

  for (const node of graph.keys()) {
    if (!visited.has(node) && dfs(node, null)) return true ;
  }
  return false ;
}

// Union-Find alternative — O((V + E) α(V))
// (See Disjoint Sets file — process edges; if union returns false, cycle exists)

//---------------- Cycle in Directed Graph -----------------
// DFS with THREE states: unvisited (white), in-stack (gray), done (black)
// A cycle exists if we reach a GRAY node — O(V + E)

function hasCycleDirected(graph) {
  const WHITE = 0, GRAY = 1, BLACK = 2 ;
  const color = new Map() ;
  for (const node of graph.keys()) color.set(node, WHITE) ;

  function dfs(node) {
    color.set(node, GRAY) ;                // mark as in current path
    for (const neighbor of graph.get(node) || []) {
      const c = color.get(neighbor) ;
      if (c === GRAY) return true ;        // back edge -> cycle
      if (c === WHITE && dfs(neighbor)) return true ;
    }
    color.set(node, BLACK) ;               // done with this node
    return false ;
  }

  for (const node of graph.keys()) {
    if (color.get(node) === WHITE && dfs(node)) return true ;
  }
  return false ;
}

//============= Topological Sort =========================================

//---------------- Topological Sort (Kahn's algorithm — BFS) -----------------
// Orders nodes so every edge u -> v has u before v
// Only defined for DAGs (directed acyclic graphs)
// Uses in-degree + queue — O(V + E)
// Returns [] if the graph has a cycle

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

  return order.length === graph.size ? order : [] ; // cycle -> impossible
}

//---------------- Topological Sort (DFS post-order) -----------------
// Reverse of DFS post-order — O(V + E)
function topologicalSortDFS(graph) {
  const visited = new Set() ;
  const stack = [] ;

  function dfs(node) {
    visited.add(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) dfs(neighbor) ;
    }
    stack.push(node) ;                     // post-order push
  }

  for (const node of graph.keys()) {
    if (!visited.has(node)) dfs(node) ;
  }
  return stack.reverse() ;
}

//---------------- Course Schedule (topological sort application) -----------------
// Can you finish all courses given prerequisites? (no cycles -> yes)
function canFinish(numCourses, prerequisites) {
  const graph = new Map() ;
  for (let i = 0; i < numCourses; i++) graph.set(i, []) ;
  for (const [course, prereq] of prerequisites) {
    graph.get(prereq).push(course) ;       // prereq -> course
  }
  return topologicalSortKahn(graph).length === numCourses ;
}

//============= Shortest Path Algorithms =========================================

//---------------- Dijkstra's Algorithm -----------------
// Shortest path in WEIGHTED graph with NON-NEGATIVE weights
// Uses a MIN-PRIORITY QUEUE — O((V + E) log V)
// Fails with negative weights (use Bellman-Ford instead)

// Reuse MinHeap from the Priority Queue file — inline minimal version here
class MinHeap {
  constructor(compare = (a, b) => a - b) {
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

function dijkstra(graph, start) {
  const dist = new Map() ;
  for (const node of graph.keys()) dist.set(node, Infinity) ;
  dist.set(start, 0) ;

  const pq = new MinHeap((a, b) => a.dist - b.dist) ;
  pq.push({ node: start, dist: 0 }) ;

  while (!pq.isEmpty()) {
    const { node: u, dist: d } = pq.pop() ;
    if (d > dist.get(u)) continue ;       // lazy deletion: skip stale entry

    for (const [v, w] of graph.get(u) || []) {
      if (dist.get(u) + w < dist.get(v)) {
        dist.set(v, dist.get(u) + w) ;
        pq.push({ node: v, dist: dist.get(v) }) ;
      }
    }
  }
  return dist ;
}

// Dijkstra with path reconstruction
function dijkstraWithPath(graph, start) {
  const dist = new Map() ;
  const parent = new Map() ;
  for (const node of graph.keys()) dist.set(node, Infinity) ;
  dist.set(start, 0) ;
  parent.set(start, null) ;

  const pq = new MinHeap((a, b) => a.dist - b.dist) ;
  pq.push({ node: start, dist: 0 }) ;

  while (!pq.isEmpty()) {
    const { node: u, dist: d } = pq.pop() ;
    if (d > dist.get(u)) continue ;
    for (const [v, w] of graph.get(u) || []) {
      const newDist = dist.get(u) + w ;
      if (newDist < dist.get(v)) {
        dist.set(v, newDist) ;
        parent.set(v, u) ;
        pq.push({ node: v, dist: newDist }) ;
      }
    }
  }

  function getPath(target) {
    if (!parent.has(target)) return null ;
    const path = [] ;
    let cur = target ;
    while (cur !== null) {
      path.push(cur) ;
      cur = parent.get(cur) ;
    }
    return path.reverse() ;
  }

  return { dist, getPath } ;
}

//---------------- Bellman-Ford Algorithm -----------------
// Shortest path with NEGATIVE weights (and negative cycle detection)
// O(V × E) — slower than Dijkstra but more general
// Relax all edges V-1 times; if still relaxable, there's a negative cycle

function bellmanFord(vertices, edges, start) {
  // edges: [u, v, weight]
  const dist = new Map() ;
  for (const v of vertices) dist.set(v, Infinity) ;
  dist.set(start, 0) ;

  // Relax V-1 times
  for (let i = 0; i < vertices.length - 1; i++) {
    let updated = false ;
    for (const [u, v, w] of edges) {
      if (dist.get(u) + w < dist.get(v)) {
        dist.set(v, dist.get(u) + w) ;
        updated = true ;
      }
    }
    if (!updated) break ;                  // early exit: no more improvements
  }

  // Check for negative cycle
  for (const [u, v, w] of edges) {
    if (dist.get(u) + w < dist.get(v)) {
      return { dist, hasNegativeCycle: true } ;
    }
  }
  return { dist, hasNegativeCycle: false } ;
}

//---------------- Floyd-Warshall Algorithm -----------------
// All-pairs shortest paths — O(V³), O(V²) space
// Handles negative weights (but not negative cycles)
// Simple dynamic programming: try every intermediate vertex k

function floydWarshall(n, edges) {
  // edges: [u, v, weight], vertices numbered 0..n-1
  const dist = Array.from({ length: n }, () => new Array(n).fill(Infinity)) ;
  for (let i = 0; i < n; i++) dist[i][i] = 0 ;
  for (const [u, v, w] of edges) dist[u][v] = Math.min(dist[u][v], w) ;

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

//---------------- A* Search (heuristic pathfinding) -----------------
// Dijkstra + heuristic: f(n) = g(n) + h(n)
// Faster than Dijkstra for single-target search when a good heuristic exists
// Requires ADMISSIBLE heuristic (never overestimates true distance)

function aStar(graph, start, goal, heuristic) {
  const gScore = new Map([[start, 0]]) ;
  const fScore = new Map([[start, heuristic(start, goal)]]) ;
  const parent = new Map() ;
  const openSet = new MinHeap((a, b) => a.f - b.f) ;
  openSet.push({ node: start, f: fScore.get(start) }) ;
  const closed = new Set() ;

  while (!openSet.isEmpty()) {
    const { node: current } = openSet.pop() ;
    if (current === goal) {
      const path = [] ;
      let cur = goal ;
      while (cur) { path.push(cur) ; cur = parent.get(cur) ; }
      return { path: path.reverse(), cost: gScore.get(goal) } ;
    }
    if (closed.has(current)) continue ;
    closed.add(current) ;

    for (const [neighbor, weight] of graph.get(current) || []) {
      if (closed.has(neighbor)) continue ;
      const tentativeG = gScore.get(current) + weight ;
      if (tentativeG < (gScore.get(neighbor) ?? Infinity)) {
        parent.set(neighbor, current) ;
        gScore.set(neighbor, tentativeG) ;
        const f = tentativeG + heuristic(neighbor, goal) ;
        fScore.set(neighbor, f) ;
        openSet.push({ node: neighbor, f }) ;
      }
    }
  }
  return null ;                            // no path
}

//============= Minimum Spanning Tree =========================================

//---------------- Kruskal's MST -----------------
// Sort edges by weight, use Union-Find to add edges that don't create cycles
// O(E log E) — dominated by sorting
// Best for SPARSE graphs

class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i) ;
    this.rank = new Array(n).fill(0) ;
  }
  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]) ;
    return this.parent[x] ;
  }
  union(x, y) {
    const rx = this.find(x), ry = this.find(y) ;
    if (rx === ry) return false ;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry ;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx ;
    else { this.parent[ry] = rx ; this.rank[rx]++ ; }
    return true ;
  }
}

function kruskal(n, edges) {
  // edges: [u, v, weight], vertices 0..n-1
  edges.sort((a, b) => a[2] - b[2]) ;
  const uf = new UnionFind(n) ;
  const mst = [] ;
  let totalWeight = 0 ;

  for (const [u, v, w] of edges) {
    if (uf.union(u, v)) {
      mst.push([u, v, w]) ;
      totalWeight += w ;
      if (mst.length === n - 1) break ;
    }
  }
  return mst.length === n - 1 ? { mst, totalWeight } : null ;
}

//---------------- Prim's MST -----------------
// Grow the tree from a start vertex — use a min-priority queue
// O((V + E) log V) with a binary heap
// Best for DENSE graphs

function prim(graph, start) {
  const visited = new Set() ;
  const pq = new MinHeap((a, b) => a.weight - b.weight) ;
  pq.push({ node: start, weight: 0, parent: null }) ;
  const mst = [] ;
  let totalWeight = 0 ;

  while (!pq.isEmpty()) {
    const { node, weight, parent } = pq.pop() ;
    if (visited.has(node)) continue ;
    visited.add(node) ;
    if (parent !== null) {
      mst.push([parent, node, weight]) ;
      totalWeight += weight ;
    }
    for (const [neighbor, w] of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        pq.push({ node: neighbor, weight: w, parent: node }) ;
      }
    }
  }
  return { mst, totalWeight } ;
}

//============= Strongly Connected Components =========================================

//---------------- Tarjan's SCC -----------------
// Finds all strongly connected components in a directed graph — O(V + E)
// An SCC is a maximal set where every node can reach every other node
// Uses DFS with discovery time and low-link values + a stack

function tarjanSCC(graph) {
  let time = 0 ;
  const index = new Map() ;
  const lowLink = new Map() ;
  const onStack = new Set() ;
  const stack = [] ;
  const sccs = [] ;

  function strongConnect(node) {
    index.set(node, time) ;
    lowLink.set(node, time) ;
    time++ ;
    stack.push(node) ;
    onStack.add(node) ;

    for (const neighbor of graph.get(node) || []) {
      if (!index.has(neighbor)) {
        strongConnect(neighbor) ;
        lowLink.set(node, Math.min(lowLink.get(node), lowLink.get(neighbor))) ;
      } else if (onStack.has(neighbor)) {
        lowLink.set(node, Math.min(lowLink.get(node), index.get(neighbor))) ;
      }
    }

    if (lowLink.get(node) === index.get(node)) {
      // node is the root of an SCC
      const component = [] ;
      while (true) {
        const w = stack.pop() ;
        onStack.delete(w) ;
        component.push(w) ;
        if (w === node) break ;
      }
      sccs.push(component) ;
    }
  }

  for (const node of graph.keys()) {
    if (!index.has(node)) strongConnect(node) ;
  }
  return sccs ;
}

//---------------- Kosaraju's SCC -----------------
// Two-pass DFS — O(V + E)
// 1. DFS to get finishing order
// 2. DFS on TRANSPOSED graph in reverse finishing order
// Simpler to understand than Tarjan

function kosarajuSCC(graph) {
  const visited = new Set() ;
  const order = [] ;

  function dfs1(node) {
    visited.add(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) dfs1(neighbor) ;
    }
    order.push(node) ;                     // post-order
  }

  for (const node of graph.keys()) {
    if (!visited.has(node)) dfs1(node) ;
  }

  // Build transposed graph
  const transposed = new Map() ;
  for (const node of graph.keys()) transposed.set(node, []) ;
  for (const [node, neighbors] of graph) {
    for (const neighbor of neighbors) {
      if (!transposed.has(neighbor)) transposed.set(neighbor, []) ;
      transposed.get(neighbor).push(node) ;
    }
  }

  // DFS on transposed in reverse finishing order
  visited.clear() ;
  const sccs = [] ;

  function dfs2(node, component) {
    visited.add(node) ;
    component.push(node) ;
    for (const neighbor of transposed.get(node) || []) {
      if (!visited.has(neighbor)) dfs2(neighbor, component) ;
    }
  }

  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i] ;
    if (!visited.has(node)) {
      const component = [] ;
      dfs2(node, component) ;
      sccs.push(component) ;
    }
  }
  return sccs ;
}

//============= Bipartite and Coloring =========================================

//---------------- Bipartite Check (2-coloring) -----------------
// A graph is bipartite iff it can be 2-colored with no adjacent same-color
// Equivalent: no odd cycles — O(V + E) with BFS

function isBipartite(graph) {
  const color = new Map() ;

  for (const node of graph.keys()) {
    if (color.has(node)) continue ;
    color.set(node, 0) ;
    const queue = [node] ;
    let head = 0 ;

    while (head < queue.length) {
      const u = queue[head++] ;
      for (const v of graph.get(u) || []) {
        if (!color.has(v)) {
          color.set(v, 1 - color.get(u)) ; // opposite color
          queue.push(v) ;
        } else if (color.get(v) === color.get(u)) {
          return false ;                   // conflict -> not bipartite
        }
      }
    }
  }
  return true ;
}

//============= Advanced Graph Algorithms =========================================

//---------------- Eulerian Path / Circuit -----------------
// Eulerian path: visits every EDGE exactly once
// Conditions (undirected): 0 or 2 odd-degree vertices, all non-isolated connected
// Hierholzer's algorithm — O(V + E)

function eulerianPath(graph) {
  // graph: Map node -> [neighbors], undirected
  const degree = new Map() ;
  for (const [node, neighbors] of graph) {
    degree.set(node, neighbors.length) ;
  }
  const oddNodes = [...degree.entries()].filter(([, d]) => d % 2 === 1).map(([n]) => n) ;
  if (oddNodes.length !== 0 && oddNodes.length !== 2) return null ; // no Eulerian path

  const start = oddNodes.length === 2 ? oddNodes[0] : [...graph.keys()][0] ;
  const stack = [start] ;
  const path = [] ;

  while (stack.length) {
    const node = stack[stack.length - 1] ;
    const neighbors = graph.get(node) || [] ;
    if (neighbors.length > 0) {
      const next = neighbors.pop() ;
      graph.get(next).splice(graph.get(next).indexOf(node), 1) ; // remove edge
      stack.push(next) ;
    } else {
      path.push(stack.pop()) ;
    }
  }
  return path.reverse() ;
}

//---------------- Network Flow (max flow — Edmonds-Karp) -----------------
// O(V × E²) — BFS-based Ford-Fulkerson
// Finds maximum flow from source to sink in a capacitated network

function maxFlow(capacity, source, sink) {
  // capacity: 2D matrix where capacity[u][v] = edge capacity
  const n = capacity.length ;
  let flow = 0 ;

  function bfs() {
    const parent = new Array(n).fill(-1) ;
    parent[source] = source ;
    const queue = [source] ;
    let head = 0 ;

    while (head < queue.length) {
      const u = queue[head++] ;
      for (let v = 0; v < n; v++) {
        if (parent[v] === -1 && capacity[u][v] > 0) {
          parent[v] = u ;
          queue.push(v) ;
          if (v === sink) break ;
        }
      }
    }
    if (parent[sink] === -1) return 0 ;
    // find bottleneck
    let bottleneck = Infinity ;
    for (let v = sink; v !== source; v = parent[v]) {
      bottleneck = Math.min(bottleneck, capacity[parent[v]][v]) ;
    }
    // update residual capacities
    for (let v = sink; v !== source; v = parent[v]) {
      capacity[parent[v]][v] -= bottleneck ;
      capacity[v][parent[v]] += bottleneck ;
    }
    return bottleneck ;
  }

  let augment ;
  while ((augment = bfs()) > 0) flow += augment ;
  return flow ;
}

//---------------- Clone Graph (deep copy) -----------------
// DFS/BFS with a Map old -> new node — O(V + E)
function cloneGraph(node) {
  if (!node) return null ;
  const clone = new Map() ;
  clone.set(node, { val: node.val, neighbors: [] }) ;
  const queue = [node] ;
  let head = 0 ;

  while (head < queue.length) {
    const cur = queue[head++] ;
    for (const neighbor of cur.neighbors) {
      if (!clone.has(neighbor)) {
        clone.set(neighbor, { val: neighbor.val, neighbors: [] }) ;
        queue.push(neighbor) ;
      }
      clone.get(cur).neighbors.push(clone.get(neighbor)) ;
    }
  }
  return clone.get(node) ;
}

//---------------- Word Ladder (shortest path with BFS) -----------------
// Find shortest transformation sequence — O(N × L²) where N = words, L = length
function ladderLength(beginWord, endWord, wordList) {
  const wordSet = new Set(wordList) ;
  if (!wordSet.has(endWord)) return 0 ;

  const queue = [[beginWord, 1]] ;
  let head = 0 ;

  while (head < queue.length) {
    const [word, level] = queue[head++] ;
    if (word === endWord) return level ;

    for (let i = 0; i < word.length; i++) {
      for (let c = 97; c <= 122; c++) {          // 'a' to 'z'
        const newWord = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1) ;
        if (wordSet.has(newWord)) {
          wordSet.delete(newWord) ;
          queue.push([newWord, level + 1]) ;
        }
      }
    }
  }
  return 0 ;
}

//---------------- Course Schedule II (topological order with cycle detection) ------
function findOrder(numCourses, prerequisites) {
  const graph = new Map() ;
  for (let i = 0; i < numCourses; i++) graph.set(i, []) ;
  const inDegree = new Array(numCourses).fill(0) ;

  for (const [course, prereq] of prerequisites) {
    graph.get(prereq).push(course) ;
    inDegree[course]++ ;
  }

  const queue = [] ;
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i) ;
  }

  const order = [] ;
  let head = 0 ;
  while (head < queue.length) {
    const node = queue[head++] ;
    order.push(node) ;
    for (const next of graph.get(node)) {
      inDegree[next]-- ;
      if (inDegree[next] === 0) queue.push(next) ;
    }
  }
  return order.length === numCourses ? order : [] ;
}

//============= Complexity Summary =========================================

// ALGORITHM                  | TIME COMPLEXITY       | SPACE      | USE CASE
// ---------------------------|-----------------------|------------|------------------------------
// BFS                        | O(V + E)              | O(V)       | Shortest path (unweighted)
// DFS                        | O(V + E)              | O(V)       | Cycle detection, topo sort
// Connected Components       | O(V + E)              | O(V)       | Group nodes
// Cycle Detection (undirected)| O(V + E)             | O(V)       | Detect loops
// Cycle Detection (directed) | O(V + E)              | O(V)       | Back-edge detection
// Topological Sort (Kahn)    | O(V + E)              | O(V)       | DAG ordering
// Topological Sort (DFS)     | O(V + E)              | O(V)       | DAG ordering
// Dijkstra                   | O((V + E) log V)      | O(V + E)   | Shortest path (non-neg weights)
// Bellman-Ford               | O(V × E)              | O(V)       | Negative weights, cycle detect
// Floyd-Warshall             | O(V³)                 | O(V²)      | All-pairs shortest path
// A* Search                  | O(E log V) heuristic  | O(V)       | Heuristic pathfinding
// Kruskal's MST              | O(E log E)            | O(V)       | Sparse MST
// Prim's MST                 | O((V + E) log V)      | O(V)       | Dense MST
// Tarjan's SCC               | O(V + E)              | O(V)       | Strongly connected components
// Kosaraju's SCC             | O(V + E)              | O(V)       | Strongly connected components
// Bipartite Check            | O(V + E)              | O(V)       | 2-coloring
// Eulerian Path              | O(V + E)              | O(V)       | Visit all edges once
// Edmonds-Karp max flow      | O(V × E²)             | O(V²)      | Max flow
// Clone Graph                | O(V + E)              | O(V)       | Deep copy
// Word Ladder                | O(N × L²)             | O(N)       | Shortest transformation

//============= Common Pitfalls =========================================

// 1. Using recursion for DFS on deep graphs -> stack overflow; use iterative
// 2. Using shift() for BFS queue -> O(n²); use head index or LinkedQueue
// 3. Forgetting to mark visited BEFORE enqueuing in BFS -> duplicate processing
// 4. Using DFS for shortest path in unweighted graph -> BFS is required
// 5. Dijkstra with negative weights -> wrong answers; use Bellman-Ford
// 6. Dijkstra without lazy deletion or indexed heap -> duplicates in PQ, still O((V+E) log V)
// 7. Topological sort on a graph with cycles -> returns [] or partial order
// 8. Missing the parent check in undirected cycle detection -> false positive on parent edge
// 9. Three-state needed for directed cycle detection -> two states miss back edges
// 10. Union-Find for DIRECTED graphs -> connectivity is undirected; use SCC algorithms
// 11. Forgetting to transpose graph in Kosaraju -> wrong SCCs
// 12. Bipartite check: must handle disconnected components (loop over all nodes)
// 13. MST requires CONNECTED graph -> Kruskal/Prim return fewer edges if disconnected
// 14. Graph mutation during traversal -> subtle bugs; copy if needed
// 15. Adjacency list for dense graphs -> slow edge lookup; use matrix
// 16. Adjacency matrix for sparse graphs -> O(V²) space waste
// 17. Bellman-Ford needs V-1 iterations, not V — one extra for cycle check
// 18. Floyd-Warshall: initialization must set dist[i][i] = 0 and handle multi-edges
// 19. A* with inadmissible heuristic -> suboptimal path
// 20. Assuming graph is connected -> always handle disconnected components

//============= When to Use Each Algorithm =========================================

// "Shortest path, unweighted"                 -> BFS
// "Shortest path, non-negative weights"       -> Dijkstra
// "Shortest path, negative weights"           -> Bellman-Ford
// "All-pairs shortest path"                   -> Floyd-Warshall
// "Shortest path with heuristic"              -> A*
// "Minimum spanning tree"                     -> Kruskal (sparse) / Prim (dense)
// "Cycle detection (undirected)"              -> DFS or Union-Find
// "Cycle detection (directed)"                -> DFS (3-color) or Kahn's
// "Topological order (DAG)"                   -> Kahn's or DFS post-order
// "Connected components"                      -> BFS/DFS or Union-Find
// "Strongly connected components"             -> Tarjan's or Kosaraju's
// "Bipartite check"                           -> BFS 2-coloring
// "Max flow"                                  -> Edmonds-Karp / Dinic
// "Eulerian path"                             -> Hierholzer's
// "Clone graph"                               -> DFS/BFS with Map
// "Any 'is there a path?'"                    -> BFS/DFS
// "Any 'how many groups?'"                    -> Union-Find / BFS