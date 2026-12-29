//----------------------------------------------------------------------------------------------
//-------------------------- Graph Algorithms in JavaScript -------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. APPLICATIONS OF GRAPHS =========================================

// Graphs model RELATIONSHIPS between entities. Any "connected things" problem is a graph problem.
//
// REAL-WORLD APPLICATIONS:
// 1.  Social networks        — users = vertices, friendships/follows = edges
// 2.  Maps & navigation      — intersections = vertices, roads = weighted edges (Dijkstra/A*)
// 3.  Web crawling           — pages = vertices, hyperlinks = directed edges (PageRank)
// 4.  Recommendation engines — users/items = vertices, interactions = edges
// 5.  Network routing        — routers = vertices, links = edges (OSPF uses Dijkstra)
// 6.  Dependency resolution  — packages/tasks = vertices, dependencies = directed edges (topological sort)
// 7.  Compilers              — variables/functions = vertices, references = edges (cycle detection)
// 8.  Circuit design         — components = vertices, wires = edges
// 9.  Flight/shipping routes — airports = vertices, routes = weighted edges (shortest path, MST)
// 10. Game AI                — states = vertices, moves = edges (BFS/A*/minimax)
// 11. Fraud detection        — accounts = vertices, transactions = edges (community detection)
// 12. Biological networks    — proteins/genes = vertices, interactions = edges
// 13. Scheduling             — tasks = vertices, precedence = directed edges (topological sort)
// 14. Image segmentation     — pixels = vertices, similarity = edges (min-cut, MST)
// 15. Spreadsheet evaluation — cells = vertices, formulas = directed edges (topological sort)
// 16. Version control        — commits = vertices, parent links = directed edges (DAG)
// 17. Build systems          — targets = vertices, dependencies = edges (topological sort)
// 18. Knowledge graphs       — entities = vertices, relations = edges
// 19. Matching problems      — bipartite graphs (job applicants <-> positions)
// 20. Flow networks          — pipes = edges, capacity = weight (max flow)
//
// GRAPH PROBLEM -> ALGORITHM CHEAT SHEET:
//   "Is there a path?"                    -> BFS / DFS
//   "Shortest path, unweighted"           -> BFS
//   "Shortest path, non-negative weights" -> Dijkstra
//   "Shortest path, negative weights"     -> Bellman-Ford
//   "All-pairs shortest path"             -> Floyd-Warshall
//   "Shortest path with heuristic"        -> A*
//   "Minimum spanning tree"               -> Kruskal / Prim
//   "Order tasks with dependencies"       -> Topological sort (Kahn / DFS)
//   "Detect a cycle"                      -> DFS (directed) / Union-Find (undirected)
//   "Group connected nodes"               -> BFS/DFS / Union-Find
//   "Strongly connected components"       -> Tarjan / Kosaraju
//   "Is the graph bipartite?"             -> BFS 2-coloring
//   "Visit every edge once"               -> Eulerian path (Hierholzer)
//   "Maximum flow"                        -> Edmonds-Karp / Dinic


//============= 2. GRAPH REPRESENTATION =========================================

// A graph G = (V, E): V vertices, E edges.
// Types: undirected/directed, weighted/unweighted, cyclic/acyclic, connected/disconnected.
// JS has NO built-in graph — choose a representation based on the problem.

//---------------- 2.1 Adjacency List (DEFAULT — sparse graphs) -----------------
// Map: node -> array of neighbors. Space O(V + E). Iterating neighbors O(deg).
// Best for most real-world graphs (sparse: E << V²).

// Unweighted, undirected
const undirected = new Map([
  ["A", ["B", "C"]],
  ["B", ["A", "D"]],
  ["C", ["A", "D"]],
  ["D", ["B", "C", "E"]],
  ["E", ["D"]],
]) ;

// Weighted, directed: neighbor stored as [node, weight]
const weightedDirected = new Map([
  ["A", [["B", 4], ["C", 2]]],
  ["B", [["C", 5], ["D", 10]]],
  ["C", [["E", 3]]],
  ["D", [["F", 11]]],
  ["E", [["D", 4]]],
  ["F", []],
]) ;

// Builders
function addEdge(g, u, v) {                    // undirected, unweighted
  if (!g.has(u)) g.set(u, []) ;
  if (!g.has(v)) g.set(v, []) ;
  g.get(u).push(v) ;
  g.get(v).push(u) ;
}
function addDirectedEdge(g, u, v, w = 1) {     // directed, weighted
  if (!g.has(u)) g.set(u, []) ;
  if (!g.has(v)) g.set(v, []) ;
  g.get(u).push([v, w]) ;
}

//---------------- 2.2 Adjacency Matrix (DENSE graphs) -----------------
// 2D array: matrix[u][v] = weight (or 1). Space O(V²). Edge lookup O(1).
// Best when the graph is dense or edge-existence queries dominate.

function createMatrix(n) {
  return Array.from({ length: n }, () => new Array(n).fill(0)) ;
}
const matrix = createMatrix(4) ;
matrix[0][1] = 1 ; matrix[1][0] = 1 ;   // undirected edge 0-1
matrix[1][2] = 1 ; matrix[2][1] = 1 ;
matrix[2][3] = 1 ; matrix[3][2] = 1 ;

function matrixHasEdge(m, u, v) { return m[u][v] !== 0 ; }   // O(1)

//---------------- 2.3 Edge List (Kruskal, Bellman-Ford) -----------------
// Array of [u, v, weight]. Space O(E). Best for edge-centric algorithms.

const edgeList = [
  ["A", "B", 4],
  ["A", "C", 2],
  ["B", "C", 5],
  ["B", "D", 10],
  ["C", "E", 3],
  ["E", "D", 4],
] ;

//---------------- 2.4 Representation Decision Table -----------------
// NEED                                   | USE
// ---------------------------------------|--------------------------
// Sparse graph, iterate neighbors        | Adjacency list (Map)
// Dense graph, O(1) edge existence       | Adjacency matrix
// Kruskal's MST, Bellman-Ford            | Edge list
// Weighted edges                         | Adjacency list of [v, w]
// Memory is tight, large V               | Adjacency list
// Frequent edge add/remove               | Adjacency list (Set per node optional)
// Matrix operations (Floyd-Warshall)     | Adjacency matrix


//============= 3. GRAPH TRAVERSAL =========================================

// Two fundamental traversals: BFS (queue) and DFS (stack/recursion).
// Both are O(V + E) time, O(V) space.

//---------------- 3.1 BFS — Breadth-First Search -----------------
// Explores level by level. Uses a QUEUE. Finds SHORTEST PATH in UNWEIGHTED graphs.
// Key: use a head index (NOT shift()) for O(1) dequeue, and mark visited BEFORE enqueue.

function bfs(graph, start) {
  const visited = new Set([start]) ;
  const queue = [start] ;
  let head = 0 ;                                 // O(1) dequeue via head index
  const order = [] ;

  while (head < queue.length) {
    const node = queue[head++] ;
    order.push(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor) ;                  // mark BEFORE enqueue (prevents duplicates)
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

// BFS path reconstruction with parent pointers
function bfsPath(graph, start, end) {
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
  if (!parent.has(end)) return null ;
  const path = [] ;
  let cur = end ;
  while (cur !== null) { path.push(cur) ; cur = parent.get(cur) ; }
  return path.reverse() ;
}

//---------------- 3.2 DFS — Depth-First Search -----------------
// Explores deep before backtracking. Uses STACK or RECURSION.
// Used for: cycle detection, topological sort, connected components, path existence.

// Recursive DFS (simplest — watch stack depth on large graphs)
function dfsRecursive(graph, node, visited = new Set()) {
  visited.add(node) ;
  for (const neighbor of graph.get(node) || []) {
    if (!visited.has(neighbor)) dfsRecursive(graph, neighbor, visited) ;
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

//---------------- 3.3 BFS vs DFS -----------------
// BFS:  shortest path (unweighted), level order, bipartite check, connected components
// DFS:  cycle detection, topological sort, SCC, path existence, backtracking
// Both O(V + E). Choose by problem, not speed.

//---------------- 3.4 Connected Components (undirected) -----------------
// Group nodes connected by paths. BFS/DFS O(V + E) or Union-Find O((V+E) α(V)).
function connectedComponents(graph) {
  const visited = new Set() ;
  const components = [] ;
  for (const node of graph.keys()) {
    if (visited.has(node)) continue ;
    const comp = [] ;
    const queue = [node] ;
    visited.add(node) ;
    let head = 0 ;
    while (head < queue.length) {
      const cur = queue[head++] ;
      comp.push(cur) ;
      for (const neighbor of graph.get(cur) || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor) ;
          queue.push(neighbor) ;
        }
      }
    }
    components.push(comp) ;
  }
  return components ;
}

//---------------- 3.5 Cycle Detection -----------------
// Undirected: DFS with parent tracking, or Union-Find (union returns false => cycle)
function hasCycleUndirected(graph) {
  const visited = new Set() ;
  function dfs(node, parent) {
    visited.add(node) ;
    for (const neighbor of graph.get(node) || []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor, node)) return true ;
      } else if (neighbor !== parent) {
        return true ;                    // back edge to an ancestor => cycle
      }
    }
    return false ;
  }
  for (const node of graph.keys()) {
    if (!visited.has(node) && dfs(node, null)) return true ;
  }
  return false ;
}

// Directed: DFS with THREE states (white/gray/black). Reaching a GRAY node => cycle.
function hasCycleDirected(graph) {
  const WHITE = 0, GRAY = 1, BLACK = 2 ;
  const color = new Map() ;
  for (const node of graph.keys()) color.set(node, WHITE) ;

  function dfs(node) {
    color.set(node, GRAY) ;
    for (const neighbor of graph.get(node) || []) {
      const c = color.get(neighbor) ;
      if (c === GRAY) return true ;        // back edge => cycle
      if (c === WHITE && dfs(neighbor)) return true ;
    }
    color.set(node, BLACK) ;
    return false ;
  }
  for (const node of graph.keys()) {
    if (color.get(node) === WHITE && dfs(node)) return true ;
  }
  return false ;
}

//---------------- 3.6 Number of Islands (grid BFS/DFS) -----------------
// Classic connected-components on a 2D grid — O(m × n).
function numIslands(grid) {
  const rows = grid.length, cols = grid[0].length ;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]] ;
  let count = 0 ;

  function dfs(r, c) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== "1") return ;
    grid[r][c] = "0" ;                    // mark visited
    for (const [dr, dc] of dirs) dfs(r + dr, c + dc) ;
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") { count++ ; dfs(r, c) ; }
    }
  }
  return count ;
}


//============= 4. TOPOLOGICAL SORT =========================================

// Topological sort orders vertices so every directed edge u -> v has u BEFORE v.
// ONLY defined for DAGs (directed acyclic graphs). If a cycle exists, no order exists.
// Applications: build systems, package managers, course schedules, spreadsheet evaluation.

//---------------- 4.1 Kahn's Algorithm (BFS-based) -----------------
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

//---------------- 4.2 DFS Post-Order (reverse) -----------------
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

//---------------- 4.3 Cycle Detection via Kahn -----------------
// If the topological order is shorter than V, a cycle exists.
function hasCycleKahn(graph) {
  return topologicalSortKahn(graph).length !== graph.size ;
}

//---------------- 4.4 Course Schedule (classic application) -----------------
// Can all courses be finished given prerequisites? Yes iff the graph is acyclic.
function canFinish(numCourses, prerequisites) {
  const graph = new Map() ;
  for (let i = 0; i < numCourses; i++) graph.set(i, []) ;
  for (const [course, prereq] of prerequisites) {
    graph.get(prereq).push(course) ;       // prereq -> course
  }
  return topologicalSortKahn(graph).length === numCourses ;
}


//============= 5. SHORTEST PATH ALGORITHMS =========================================

// "Shortest" depends on weights:
//   Unweighted                -> BFS
//   Non-negative weights      -> Dijkstra (min-heap)
//   Negative weights          -> Bellman-Ford
//   All-pairs                 -> Floyd-Warshall
//   Heuristic single-target   -> A*

//---------------- 5.1 Minimal MinHeap (for Dijkstra / Prim / A*) -----------------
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

//---------------- 5.2 Dijkstra's Algorithm -----------------
// Shortest path in WEIGHTED graphs with NON-NEGATIVE weights.
// Uses a MIN-PRIORITY QUEUE. O((V + E) log V).
// Fails with negative weights (use Bellman-Ford).
// Standard trick: LAZY DELETION — push duplicates, skip stale entries on pop.

function dijkstra(graph, start) {
  // graph: Map node -> [[neighbor, weight], ...]
  const dist = new Map() ;
  for (const node of graph.keys()) dist.set(node, Infinity) ;
  dist.set(start, 0) ;

  const pq = new MinHeap((a, b) => a.dist - b.dist) ;
  pq.push({ node: start, dist: 0 }) ;

  while (!pq.isEmpty()) {
    const { node: u, dist: d } = pq.pop() ;
    if (d > dist.get(u)) continue ;        // lazy deletion: skip stale entry
    for (const [v, w] of graph.get(u) || []) {
      const nd = dist.get(u) + w ;
      if (nd < dist.get(v)) {
        dist.set(v, nd) ;
        pq.push({ node: v, dist: nd }) ;
      }
    }
  }
  return dist ;
}

// Dijkstra with path reconstruction (parent map)
function dijkstraWithPath(graph, start) {
  const dist = new Map(), parent = new Map() ;
  for (const node of graph.keys()) dist.set(node, Infinity) ;
  dist.set(start, 0) ;
  parent.set(start, null) ;

  const pq = new MinHeap((a, b) => a.dist - b.dist) ;
  pq.push({ node: start, dist: 0 }) ;

  while (!pq.isEmpty()) {
    const { node: u, dist: d } = pq.pop() ;
    if (d > dist.get(u)) continue ;
    for (const [v, w] of graph.get(u) || []) {
      const nd = dist.get(u) + w ;
      if (nd < dist.get(v)) {
        dist.set(v, nd) ;
        parent.set(v, u) ;
        pq.push({ node: v, dist: nd }) ;
      }
    }
  }

  const getPath = (target) => {
    if (!parent.has(target)) return null ;
    const path = [] ;
    let cur = target ;
    while (cur !== null) { path.push(cur) ; cur = parent.get(cur) ; }
    return path.reverse() ;
  } ;
  return { dist, getPath } ;
}

//---------------- 5.3 Bellman-Ford Algorithm -----------------
// Shortest path with NEGATIVE weights + negative-cycle detection.
// O(V × E). Relax all edges V-1 times; a V-th relaxation => negative cycle.
function bellmanFord(vertices, edges, start) {
  // edges: [u, v, weight]
  const dist = new Map() ;
  for (const v of vertices) dist.set(v, Infinity) ;
  dist.set(start, 0) ;

  for (let i = 0; i < vertices.length - 1; i++) {
    let updated = false ;
    for (const [u, v, w] of edges) {
      if (dist.get(u) + w < dist.get(v)) {
        dist.set(v, dist.get(u) + w) ;
        updated = true ;
      }
    }
    if (!updated) break ;                  // early exit: converged
  }

  for (const [u, v, w] of edges) {
    if (dist.get(u) + w < dist.get(v)) {
      return { dist, hasNegativeCycle: true } ;
    }
  }
  return { dist, hasNegativeCycle: false } ;
}

//---------------- 5.4 Floyd-Warshall (All-Pairs) -----------------
// O(V³) time, O(V²) space. Handles negative weights (not negative cycles).
// dist[i][j] = shortest distance from i to j.
function floydWarshall(n, edges) {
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

//---------------- 5.5 A* Search (heuristic) -----------------
// Dijkstra + admissible heuristic: f(n) = g(n) + h(n).
// Faster than Dijkstra for single-target when a good heuristic exists.
function aStar(graph, start, goal, heuristic) {
  const gScore = new Map([[start, 0]]) ;
  const parent = new Map() ;
  const open = new MinHeap((a, b) => a.f - b.f) ;
  const closed = new Set() ;
  open.push({ node: start, f: heuristic(start, goal) }) ;

  while (!open.isEmpty()) {
    const { node: current } = open.pop() ;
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
        open.push({ node: neighbor, f: tentativeG + heuristic(neighbor, goal) }) ;
      }
    }
  }
  return null ;
}


//============= 6. MINIMUM SPANNING TREE =========================================

// A spanning tree connects ALL vertices with NO cycles, using V-1 edges.
// The MINIMUM spanning tree (MST) has the minimum total edge weight.
// Defined for CONNECTED, UNDIRECTED, WEIGHTED graphs.
// Applications: road/network/cable layout, clustering, image segmentation, circuit design.
// Two classic algorithms: Kruskal's (edge-centric) and Prim's (vertex-centric).

//---------------- 6.1 Kruskal's Algorithm -----------------
// Sort edges by weight; add each edge if it doesn't form a cycle (Union-Find).
// O(E log E) — dominated by sorting. Best for SPARSE graphs.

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
  // n vertices 0..n-1; edges: [u, v, weight]
  edges.sort((a, b) => a[2] - b[2]) ;
  const uf = new UnionFind(n) ;
  const mst = [] ;
  let totalWeight = 0 ;

  for (const [u, v, w] of edges) {
    if (uf.union(u, v)) {
      mst.push([u, v, w]) ;
      totalWeight += w ;
      if (mst.length === n - 1) break ;     // MST complete
    }
  }
  return mst.length === n - 1 ? { mst, totalWeight } : null ;  // null => disconnected
}

//---------------- 6.2 Prim's Algorithm -----------------
// Grow the tree from a start vertex using a MIN-PRIORITY QUEUE of candidate edges.
// O((V + E) log V) with a binary heap. Best for DENSE graphs.
function prim(graph, start) {
  // graph: Map node -> [[neighbor, weight], ...] (undirected)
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

//---------------- 6.3 Kruskal vs Prim -----------------
// KRUSKAL: edge-centric, sort edges + Union-Find, O(E log E), best SPARSE
// PRIM:    vertex-centric, min-heap of edges, O((V + E) log V), best DENSE
// Both return the same MST weight (ties in equal-weight edges can differ).


//============= 7. COMPLEXITY SUMMARY =========================================

// REPRESENTATION         | SPACE       | EDGE LOOKUP | ITERATE NEIGHBORS
// -----------------------|-------------|-------------|------------------
// Adjacency list         | O(V + E)    | O(deg)      | O(deg)
// Adjacency matrix       | O(V²)       | O(1)        | O(V)
// Edge list              | O(E)        | O(E)        | O(E)
//
// TRAVERSAL / ALGORITHM  | TIME                  | SPACE     | USE
// -----------------------|-----------------------|-----------|----------------------------
// BFS                    | O(V + E)              | O(V)      | Shortest path (unweighted)
// DFS                    | O(V + E)              | O(V)      | Cycle detection, topo sort
// Connected components   | O(V + E)              | O(V)      | Grouping nodes
// Cycle detect (undir)   | O(V + E)              | O(V)      | DFS parent / Union-Find
// Cycle detect (dir)     | O(V + E)              | O(V)      | 3-color DFS
// Topological sort Kahn  | O(V + E)              | O(V)      | DAG ordering
// Topological sort DFS   | O(V + E)              | O(V)      | DAG ordering
// Dijkstra               | O((V + E) log V)      | O(V + E)  | Non-negative weights
// Bellman-Ford           | O(V × E)              | O(V)      | Negative weights
// Floyd-Warshall         | O(V³)                 | O(V²)     | All-pairs
// A*                     | O(E log V) heuristic  | O(V)      | Heuristic pathfinding
// Kruskal MST            | O(E log E)            | O(V)      | Sparse MST
// Prim MST               | O((V + E) log V)      | O(V)      | Dense MST


//============= 8. COMMON PITFALLS =========================================

// 1. Using shift() for BFS queue -> O(n²); use a head index or LinkedQueue
// 2. Marking visited AFTER enqueueing in BFS -> duplicate processing
// 3. Using DFS for shortest path in an unweighted graph -> use BFS
// 4. Dijkstra with negative weights -> wrong answers; use Bellman-Ford
// 5. Forgetting lazy deletion in Dijkstra -> stale PQ entries; skip with `if (d > dist)`
// 6. Missing the parent check in undirected cycle detection -> false positive on parent edge
// 7. Two states for directed cycle detection -> misses back edges; need 3 colors
// 8. Topological sort on a cyclic graph -> returns [] or partial order; check length
// 9. Union-Find for DIRECTED connectivity -> it's for undirected; use SCC algorithms
// 10. MST on a disconnected graph -> fewer than V-1 edges; return null / handle
// 11. Adjacency matrix on a huge sparse graph -> O(V²) memory blowup
// 12. Adjacency list on a dense graph -> slow edge lookup
// 13. Recursive DFS on a deep graph -> stack overflow; use iterative
// 14. Bellman-Ford needs V-1 relaxations, then ONE more pass to detect negative cycles
// 15. Floyd-Warshall must initialize dist[i][i] = 0 and handle multi-edges with min()
// 16. Mutating the graph during traversal -> copy if needed
// 17. Assuming the graph is connected -> handle all components (loop over all vertices)
// 18. Bipartite check on disconnected graph -> must check every component
// 19. A* with an inadmissible heuristic -> suboptimal path
// 20. Topological sort (Kahn) needs IN-DEGREES; forgetting to compute them -> wrong order


//============= 9. WHEN TO USE EACH ALGORITHM =========================================

// "Is there a path?"                      -> BFS / DFS
// "Shortest path, unweighted"             -> BFS
// "Shortest path, non-negative weights"   -> Dijkstra
// "Shortest path, negative weights"       -> Bellman-Ford
// "All-pairs shortest path"               -> Floyd-Warshall
// "Shortest path with heuristic"          -> A*
// "Minimum spanning tree"                 -> Kruskal (sparse) / Prim (dense)
// "Order tasks with dependencies"         -> Topological sort (Kahn / DFS)
// "Detect a cycle"                        -> DFS (directed) / Union-Find (undirected)
// "Group connected nodes"                 -> BFS/DFS / Union-Find
// "Bipartite / 2-coloring"                -> BFS