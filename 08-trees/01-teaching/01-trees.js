//----------------------------------------------------------------------------------------------
//-------------------------- Trees in JavaScript -----------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Trees =========================================

// A tree is a HIERARCHICAL, ACYCLIC, CONNECTED data structure of NODES and EDGES
// Every tree with n nodes has exactly n - 1 edges
// Terminology:
//   ROOT       — the top node (no parent)
//   PARENT     — node directly above
//   CHILD      — node directly below
//   LEAF       — node with NO children
//   SIBLING    — nodes sharing the same parent
//   ANCESTOR   — any node on the path from root to a node
//   DESCENDANT — any node in a node's subtree
//   DEPTH      — edges from root to a node (root depth = 0)
//   HEIGHT     — edges from a node to its deepest leaf (leaf height = 0)
//   SUBTREE    — a node plus all its descendants
//   DEGREE     — number of children of a node
// Trees are RECURSIVE by nature: a tree is a node + subtrees
// Trees are used by: DOM, file systems, JSON, HTML parsing, databases (B-trees),
//   compilers (AST), tries (autocomplete), heaps (priority queues), tries, decision trees

//---------------- Tree vs Graph -----------------
// Tree:  connected, acyclic, exactly n-1 edges, one root, unique path between any two nodes
// Graph: can have cycles, multiple paths, disconnected components, any number of edges
// Every tree is a graph; not every graph is a tree
// A forest is a collection of trees (disconnected acyclic graph)

//---------------- Binary Tree -----------------
// Every node has AT MOST TWO children: left and right
// This is the most common tree type in interviews and algorithms

class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val ;
    this.left = left ;
    this.right = right ;
  }
}

// Manual construction:
//        1
//       / \
//      2   3
//     / \
//    4   5
const tree = new TreeNode(1,
  new TreeNode(2, new TreeNode(4), new TreeNode(5)),
  new TreeNode(3)
) ;

//---------------- Binary Tree Types -----------------
// FULL binary tree     — every node has 0 or 2 children (never 1)
// COMPLETE binary tree — all levels filled except possibly the last, which fills left-to-right
// PERFECT binary tree  — all internal nodes have 2 children AND all leaves at same depth
// BALANCED binary tree — height difference of left/right subtrees ≤ 1 for every node (AVL)
// DEGENERATE tree      — every node has one child (becomes a linked list)
// BST                  — binary search tree (left < node < right)
// HEAP                 — complete tree with heap property (min-heap or max-heap)
// TRIE                 — prefix tree for strings (each node = a character)
// AVL / Red-Black     — self-balancing BSTs (O(log n) operations guaranteed)
// B-Tree / B+Tree      — multi-way search trees for databases and file systems

//---------------- Binary Search Tree (BST) -----------------
// Property: for every node, all values in LEFT subtree < node.val < all values in RIGHT subtree
// This property enables O(log n) search/insert/delete on BALANCED trees
// Worst case (sorted input) degrades to O(n) — a degenerate linked list
// Duplicate handling: typically disallowed, or always go right/left

class BST {
  constructor() {
    this.root = null ;
  }

  // insert(val) — O(log n) average, O(n) worst
  insert(val) {
    const node = new TreeNode(val) ;
    if (!this.root) { this.root = node ; return this ; }
    let cur = this.root ;
    while (true) {
      if (val < cur.val) {
        if (!cur.left) { cur.left = node ; break ; }
        cur = cur.left ;
      } else {
        if (!cur.right) { cur.right = node ; break ; }
        cur = cur.right ;
      }
    }
    return this ;
  }

  // search(val) — O(log n) average, O(n) worst
  search(val) {
    let cur = this.root ;
    while (cur) {
      if (val === cur.val) return true ;
      cur = val < cur.val ? cur.left : cur.right ;
    }
    return false ;
  }

  // delete(val) — O(log n) average, O(n) worst
  // Three cases: leaf (remove), one child (splice), two children (replace with inorder successor)
  delete(val) {
    this.root = this._delete(this.root, val) ;
    return this ;
  }

  _delete(node, val) {
    if (!node) return null ;
    if (val < node.val) {
      node.left = this._delete(node.left, val) ;
      return node ;
    }
    if (val > node.val) {
      node.right = this._delete(node.right, val) ;
      return node ;
    }
    // found the node
    if (!node.left) return node.right ;       // no left child
    if (!node.right) return node.left ;       // no right child
    // two children: replace with inorder successor (min of right subtree)
    let successor = node.right ;
    while (successor.left) successor = successor.left ;
    node.val = successor.val ;
    node.right = this._delete(node.right, successor.val) ;
    return node ;
  }

  // min / max — O(h)
  min() {
    let cur = this.root ;
    if (!cur) return undefined ;
    while (cur.left) cur = cur.left ;
    return cur.val ;
  }

  max() {
    let cur = this.root ;
    if (!cur) return undefined ;
    while (cur.right) cur = cur.right ;
    return cur.val ;
  }

  // height — O(n)
  height() {
    return this._height(this.root) ;
  }
  _height(node) {
    if (!node) return -1 ;             // empty tree height = -1, leaf = 0
    return 1 + Math.max(this._height(node.left), this._height(node.right)) ;
  }

  // isBalanced — O(n): check if height difference ≤ 1 at every node
  isBalanced() {
    return this._isBalanced(this.root) !== -1 ;
  }
  _isBalanced(node) {
    if (!node) return 0 ;
    const left = this._isBalanced(node.left) ;
    if (left === -1) return -1 ;
    const right = this._isBalanced(node.right) ;
    if (right === -1) return -1 ;
    if (Math.abs(left - right) > 1) return -1 ;
    return 1 + Math.max(left, right) ;
  }

  // validate BST — O(n): all left < node < all right
  isValidBST() {
    return this._validate(this.root, -Infinity, Infinity) ;
  }
  _validate(node, min, max) {
    if (!node) return true ;
    if (node.val <= min || node.val >= max) return false ;
    return this._validate(node.left, min, node.val) &&
           this._validate(node.right, node.val, max) ;
  }
}

// Usage
const bst = new BST() ;
for (const v of [50, 30, 70, 20, 40, 60, 80]) bst.insert(v) ;
console.log(bst.search(40)) ;    // true
console.log(bst.search(45)) ;    // false
console.log(bst.min(), bst.max()) ; // 20 80
console.log(bst.height()) ;      // 2
console.log(bst.isValidBST()) ;  // true
bst.delete(30) ;
console.log(bst.search(30)) ;    // false

//---------------- Tree Traversals -----------------
// The 4 core traversals — ALL are O(n) time, O(h) space (O(n) worst case)

// 1. PREORDER (root -> left -> right) — copy tree, prefix expressions
function preorder(node, result = []) {
  if (!node) return result ;
  result.push(node.val) ;
  preorder(node.left, result) ;
  preorder(node.right, result) ;
  return result ;
}

// 2. INORDER (left -> root -> right) — BST gives SORTED order!
function inorder(node, result = []) {
  if (!node) return result ;
  inorder(node.left, result) ;
  result.push(node.val) ;
  inorder(node.right, result) ;
  return result ;
}

// 3. POSTORDER (left -> right -> root) — delete tree, evaluate expressions
function postorder(node, result = []) {
  if (!node) return result ;
  postorder(node.left, result) ;
  postorder(node.right, result) ;
  result.push(node.val) ;
  return result ;
}

// 4. LEVEL ORDER (BFS, level by level) — uses a QUEUE, not recursion
function levelOrder(root) {
  if (!root) return [] ;
  const result = [] ;
  const queue = [root] ;
  let head = 0 ;
  while (head < queue.length) {
    const levelSize = queue.length - head ;
    const level = [] ;
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++] ;
      level.push(node.val) ;
      if (node.left) queue.push(node.left) ;
      if (node.right) queue.push(node.right) ;
    }
    result.push(level) ;
  }
  return result ;
}

// Example on:
//        1
//       / \
//      2   3
//     / \
//    4   5
console.log(preorder(tree)) ;   // [1, 2, 4, 5, 3]
console.log(inorder(tree)) ;    // [4, 2, 5, 1, 3]
console.log(postorder(tree)) ;  // [4, 5, 2, 3, 1]
console.log(levelOrder(tree)) ; // [[1], [2, 3], [4, 5]]

//---------------- Iterative Traversals (explicit stack) -----------------
// Avoids recursion depth limits; useful for deep trees

// Iterative preorder — O(n) time, O(h) space
function preorderIter(root) {
  if (!root) return [] ;
  const result = [] ;
  const stack = [root] ;
  while (stack.length) {
    const node = stack.pop() ;
    result.push(node.val) ;
    if (node.right) stack.push(node.right) ; // push right first so left is popped first
    if (node.left) stack.push(node.left) ;
  }
  return result ;
}

// Iterative inorder — O(n) time, O(h) space
function inorderIter(root) {
  const result = [] ;
  const stack = [] ;
  let cur = root ;
  while (cur || stack.length) {
    while (cur) { stack.push(cur) ; cur = cur.left ; } // go left
    cur = stack.pop() ;
    result.push(cur.val) ;
    cur = cur.right ;                                  // go right
  }
  return result ;
}

// Iterative postorder — O(n) time, O(h) space (reverse of root-right-left)
function postorderIter(root) {
  if (!root) return [] ;
  const result = [] ;
  const stack = [root] ;
  while (stack.length) {
    const node = stack.pop() ;
    result.push(node.val) ;
    if (node.left) stack.push(node.left) ;   // push left first so right is popped first
    if (node.right) stack.push(node.right) ;
  }
  return result.reverse() ;
}

//---------------- Morris Traversal (O(1) space inorder) -----------------
// Uses threaded binary tree — temporarily rewires pointers to avoid stack
// O(n) time, O(1) space — advanced, rarely needed in JS interviews
function morrisInorder(root) {
  const result = [] ;
  let cur = root ;
  while (cur) {
    if (!cur.left) {
      result.push(cur.val) ;
      cur = cur.right ;
    } else {
      // find predecessor (rightmost node of left subtree)
      let pred = cur.left ;
      while (pred.right && pred.right !== cur) pred = pred.right ;
      if (!pred.right) {
        pred.right = cur ;        // thread
        cur = cur.left ;
      } else {
        pred.right = null ;       // unthread
        result.push(cur.val) ;
        cur = cur.right ;
      }
    }
  }
  return result ;
}

//---------------- Tree Properties and Calculations -----------------

// 1. Maximum depth (height) — O(n)
function maxDepth(node) {
  if (!node) return 0 ;
  return 1 + Math.max(maxDepth(node.left), maxDepth(node.right)) ;
}

// 2. Minimum depth — O(n) (BFS can stop early, but this is simple)
function minDepth(node) {
  if (!node) return 0 ;
  if (!node.left) return 1 + minDepth(node.right) ;
  if (!node.right) return 1 + minDepth(node.left) ;
  return 1 + Math.min(minDepth(node.left), minDepth(node.right)) ;
}

// 3. Count nodes — O(n)
function countNodes(node) {
  if (!node) return 0 ;
  return 1 + countNodes(node.left) + countNodes(node.right) ;
}

// 4. Count leaves — O(n)
function countLeaves(node) {
  if (!node) return 0 ;
  if (!node.left && !node.right) return 1 ;
  return countLeaves(node.left) + countLeaves(node.right) ;
}

// 5. Sum of all values — O(n)
function sumTree(node) {
  if (!node) return 0 ;
  return node.val + sumTree(node.left) + sumTree(node.right) ;
}

// 6. Diameter (longest path between any two nodes) — O(n) with post-order
function diameter(node) {
  let max = 0 ;
  function depth(n) {
    if (!n) return 0 ;
    const left = depth(n.left) ;
    const right = depth(n.right) ;
    max = Math.max(max, left + right) ;
    return 1 + Math.max(left, right) ;
  }
  depth(node) ;
  return max ;
}

// 7. Lowest Common Ancestor (LCA) — O(n) for binary tree
function lcaBinary(root, p, q) {
  if (!root || root === p || root === q) return root ;
  const left = lcaBinary(root.left, p, q) ;
  const right = lcaBinary(root.right, p, q) ;
  if (left && right) return root ;           // p and q in different subtrees
  return left || right ;
}

// LCA in BST — O(h), uses BST property
function lcaBST(root, p, q) {
  let cur = root ;
  while (cur) {
    if (p.val < cur.val && q.val < cur.val) cur = cur.left ;
    else if (p.val > cur.val && q.val > cur.val) cur = cur.right ;
    else return cur ;
  }
  return null ;
}

// 8. Check if two trees are identical — O(n)
function isSameTree(p, q) {
  if (!p && !q) return true ;
  if (!p || !q) return false ;
  if (p.val !== q.val) return false ;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right) ;
}

// 9. Check if tree is symmetric (mirror) — O(n)
function isSymmetric(node) {
  function mirror(a, b) {
    if (!a && !b) return true ;
    if (!a || !b) return false ;
    if (a.val !== b.val) return false ;
    return mirror(a.left, b.right) && mirror(a.right, b.left) ;
  }
  return mirror(node, node) ;
}

// 10. Invert (mirror) a binary tree — O(n)
function invertTree(node) {
  if (!node) return null ;
  [node.left, node.right] = [node.right, node.left] ; // swap children
  invertTree(node.left) ;
  invertTree(node.right) ;
  return node ;
}

// 11. Path sum — does any root-to-leaf path sum to target? O(n)
function hasPathSum(node, target) {
  if (!node) return false ;
  if (!node.left && !node.right) return target === node.val ;
  return hasPathSum(node.left, target - node.val) ||
         hasPathSum(node.right, target - node.val) ;
}

// 12. All root-to-leaf paths — O(n × h)
function allPaths(node, path = [], result = []) {
  if (!node) return result ;
  path.push(node.val) ;
  if (!node.left && !node.right) result.push([...path]) ;
  else {
    allPaths(node.left, path, result) ;
    allPaths(node.right, path, result) ;
  }
  path.pop() ;
  return result ;
}

// 13. Serialize / deserialize a tree — O(n)
function serialize(node) {
  if (!node) return "null" ;
  return `${node.val},${serialize(node.left)},${serialize(node.right)}` ;
}
function deserialize(data) {
  const arr = data.split(",") ;
  let i = 0 ;
  function build() {
    if (arr[i] === "null" || i >= arr.length) { i++ ; return null ; }
    const node = new TreeNode(Number(arr[i++])) ;
    node.left = build() ;
    node.right = build() ;
    return node ;
  }
  return build() ;
}

// 14. Build tree from preorder + inorder — O(n) with hash map
function buildTree(preorder, inorder) {
  const indexMap = new Map() ;
  inorder.forEach((val, i) => indexMap.set(val, i)) ;
  let preIdx = 0 ;

  function build(left, right) {
    if (left > right) return null ;
    const rootVal = preorder[preIdx++] ;
    const root = new TreeNode(rootVal) ;
    const mid = indexMap.get(rootVal) ;
    root.left = build(left, mid - 1) ;
    root.right = build(mid + 1, right) ;
    return root ;
  }
  return build(0, inorder.length - 1) ;
}

// 15. Kth smallest in BST — O(h) with inorder, O(n) worst
function kthSmallest(root, k) {
  const stack = [] ;
  let cur = root ;
  let count = 0 ;
  while (cur || stack.length) {
    while (cur) { stack.push(cur) ; cur = cur.left ; }
    cur = stack.pop() ;
    count++ ;
    if (count === k) return cur.val ;
    cur = cur.right ;
  }
  return -1 ;
}

// 16. Right side view (nodes visible from the right) — O(n) BFS
function rightSideView(root) {
  if (!root) return [] ;
  const result = [] ;
  const queue = [root] ;
  let head = 0 ;
  while (head < queue.length) {
    const levelSize = queue.length - head ;
    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++] ;
      if (i === levelSize - 1) result.push(node.val) ; // last in level
      if (node.left) queue.push(node.left) ;
      if (node.right) queue.push(node.right) ;
    }
  }
  return result ;
}

// 17. Check if one tree is a subtree of another — O(m × n) worst, O(m + n) with hashing
function isSubtree(root, subRoot) {
  if (!subRoot) return true ;
  if (!root) return false ;
  if (isSameTree(root, subRoot)) return true ;
  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot) ;
}

//---------------- Binary Heap (complete tree + heap property) -----------------
// Min-heap: parent ≤ children. Max-heap: parent ≥ children
// Stored in an ARRAY, not nodes:
//   parent(i) = Math.floor((i - 1) / 2)
//   left(i)   = 2 * i + 1
//   right(i)  = 2 * i + 2
// O(log n) push/pop, O(1) peek. Basis of Priority Queue and Heap Sort.

class MinHeap {
  constructor() {
    this.heap = [] ;
  }

  // push(val) — O(log n)
  push(val) {
    this.heap.push(val) ;
    this._siftUp(this.heap.length - 1) ;
  }

  // pop() — O(log n)
  pop() {
    if (this.heap.length === 0) return undefined ;
    const top = this.heap[0] ;
    const last = this.heap.pop() ;
    if (this.heap.length > 0) {
      this.heap[0] = last ;
      this._siftDown(0) ;
    }
    return top ;
  }

  peek() { return this.heap[0] ; }
  size() { return this.heap.length ; }

  _siftUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2) ;
      if (this.heap[parent] <= this.heap[i]) break ;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]] ;
      i = parent ;
    }
  }

  _siftDown(i) {
    const n = this.heap.length ;
    while (true) {
      let smallest = i ;
      const l = 2 * i + 1, r = 2 * i + 2 ;
      if (l < n && this.heap[l] < this.heap[smallest]) smallest = l ;
      if (r < n && this.heap[r] < this.heap[smallest]) smallest = r ;
      if (smallest === i) break ;
      [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]] ;
      i = smallest ;
    }
  }
}

// Heap sort using MinHeap — O(n log n) time, O(n) space
function heapSort(arr) {
  const heap = new MinHeap() ;
  for (const v of arr) heap.push(v) ;
  const sorted = [] ;
  while (heap.size()) sorted.push(heap.pop()) ;
  return sorted ;
}
console.log(heapSort([5, 3, 8, 1, 9, 2])) ; // [1, 2, 3, 5, 8, 9]

//---------------- Trie (Prefix Tree) -----------------
// Each node represents a CHARACTER; path from root = a string
// Used for: autocomplete, spell check, IP routing, word games
// Operations: insert, search, startsWith — all O(L) where L = word length

class TrieNode {
  constructor() {
    this.children = {} ;     // char -> TrieNode
    this.isEnd = false ;     // marks end of a word
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode() ;
  }

  // insert(word) — O(L)
  insert(word) {
    let node = this.root ;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode() ;
      node = node.children[ch] ;
    }
    node.isEnd = true ;
    return this ;
  }

  // search(word) — O(L): true if EXACT word exists
  search(word) {
    let node = this.root ;
    for (const ch of word) {
      if (!node.children[ch]) return false ;
      node = node.children[ch] ;
    }
    return node.isEnd ;
  }

  // startsWith(prefix) — O(L): true if any word starts with prefix
  startsWith(prefix) {
    let node = this.root ;
    for (const ch of prefix) {
      if (!node.children[ch]) return false ;
      node = node.children[ch] ;
    }
    return true ;
  }

  // autocomplete(prefix) — O(L + output)
  autocomplete(prefix) {
    let node = this.root ;
    for (const ch of prefix) {
      if (!node.children[ch]) return [] ;
      node = node.children[ch] ;
    }
    const results = [] ;
    const dfs = (n, path) => {
      if (n.isEnd) results.push(prefix + path) ;
      for (const [ch, child] of Object.entries(n.children)) {
        dfs(child, path + ch) ;
      }
    } ;
    dfs(node, "") ;
    return results ;
  }
}

const trie = new Trie() ;
trie.insert("apple").insert("app").insert("apricot") ;
console.log(trie.search("app")) ;         // true
console.log(trie.search("appl")) ;        // false
console.log(trie.startsWith("apr")) ;     // true
console.log(trie.autocomplete("ap")) ;    // ["apple", "app", "apricot"]

//---------------- N-ary Tree (general tree) -----------------
// Nodes can have ANY number of children — not limited to 2
// Used for: file systems, DOM, organization charts, JSON

class NaryNode {
  constructor(val) {
    this.val = val ;
    this.children = [] ;
  }
}

// DFS over N-ary tree — O(n)
function naryDFS(node, result = []) {
  if (!node) return result ;
  result.push(node.val) ;
  for (const child of node.children) naryDFS(child, result) ;
  return result ;
}

// BFS over N-ary tree — O(n)
function naryBFS(root) {
  if (!root) return [] ;
  const result = [] ;
  const queue = [root] ;
  let head = 0 ;
  while (head < queue.length) {
    const node = queue[head++] ;
    result.push(node.val) ;
    for (const child of node.children) queue.push(child) ;
  }
  return result ;
}

//---------------- AVL Tree (self-balancing BST) — conceptual -----------------
// Guarantees O(log n) for all operations by maintaining balance factor ∈ {-1, 0, 1}
// Rotations restore balance after insert/delete:
//   LEFT rotation  — for right-heavy imbalance
//   RIGHT rotation — for left-heavy imbalance
//   LEFT-RIGHT     — for zig-zag imbalance
//   RIGHT-LEFT     — for zig-zag imbalance
// Not implemented here in full — see dedicated AVL/Red-Black implementations
// In JS practice: use a sorted array + binary search, or a library, unless you need it

//---------------- Complexity Summary -----------------
// BINARY TREE:
//   Traversal (any order)    | O(n) time, O(h) space (O(n) worst)
//   Height / count / sum     | O(n)
//   Level-order (BFS)        | O(n) time, O(w) space (w = max width)
//   Morris traversal         | O(n) time, O(1) space
//
// BINARY SEARCH TREE (balanced):
//   search / insert / delete | O(log n) average
//   Worst case (degenerate)  | O(n)
//   min / max                | O(h) = O(log n)
//   inorder traversal        | O(n) — produces sorted order
//
// BINARY HEAP:
//   push / pop               | O(log n)
//   peek                     | O(1)
//   build from n elements    | O(n) (heapify)
//
// TRIE (L = word length):
//   insert / search / startsWith | O(L)
//   space                    | O(total characters inserted)
//
// AVL / Red-Black (balanced BST):
//   all operations           | O(log n) guaranteed

//---------------- Common Pitfalls -----------------
// 1. Confusing HEIGHT and DEPTH — height is measured downward from node; depth downward from root
// 2. Confusing PERFECT, COMPLETE, and FULL trees — they are different
// 3. BST validation: only checking `node.left < node < node.right` is WRONG — must pass MIN/MAX bounds
// 4. Assuming BST operations are O(log n) — degenerate (sorted input) trees are O(n)
// 5. Recursion on a deep (degenerate) tree -> stack overflow; use iterative traversal
// 6. Confusing preorder/inorder/postorder — remember: PRE=root first, IN=root middle, POST=root last
// 7. Inorder on a BST gives sorted order — this is a FUNDAMENTAL property, not a coincidence
// 8. Level-order requires a QUEUE (not a stack); DFS uses a stack/recursion
// 9. Mutating the tree while traversing (e.g., deleting during DFS) — subtle bugs
// 10. Serialization format must distinguish null vs missing child — "null" markers required
// 11. Heap is stored in an ARRAY (index math), not node pointers — don't mix paradigms
// 12. Trie nodes use a MAP of children, not fixed left/right — different structure
// 13. Confusing "diameter" (longest path in edges) with "max depth" (root-to-leaf)
// 14. In LCA for BST, use the BST property; for a general binary tree, recursive bottom-up is needed
// 15. Copying a tree must recurse (or structuredClone for data-only); shallow copy shares nodes

//---------------- When to Use Trees in JS -----------------
// 1. DOM and HTML — browser document tree, virtual DOM (React)
// 2. File systems — directories and files
// 3. JSON / nested objects — naturally tree-shaped
// 4. Search and sorted data — BST, AVL, Red-Black, B-Tree
// 5. Priority queues — binary heap
// 6. Autocomplete / spell check — trie
// 7. Database indexes — B-Tree / B+Tree
// 8. Compilers / interpreters — AST (abstract syntax tree)
// 9. Decision trees / AI — game trees (minimax), classification trees
// 10. Syntax trees for regex, HTML, math expressions
// 11. Graph algorithms — spanning trees, shortest-path trees
// 12. Tree-shaking (bundlers) — dependency trees
// 13. XML/HTML parsing — parsing into a tree structure
// 14. Category hierarchies — e-commerce, org charts
// 15. Huffman coding — prefix-free binary codes for compression