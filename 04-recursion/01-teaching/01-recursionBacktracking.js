//----------------------------------------------------------------------------------------------
//-------------------------- Recursion and Backtracking in JavaScript --------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Recursion =========================================

// Recursion is a function that CALLS ITSELF to solve a smaller subproblem
// Every recursive function needs:
//   1. BASE CASE      — the stopping condition (prevents infinite recursion)
//   2. RECURSIVE CASE — the function calls itself with a smaller input
//   3. PROGRESS       — each call must move toward the base case
// Recursion uses the CALL STACK — each call pushes a frame, each return pops it
// Recursion is often more readable but costs O(n) stack space (risk of stack overflow)
// JavaScript has a limited call stack (~10,000–15,000 frames in V8, varies by engine)
// JS engines do NOT implement tail-call optimization (TCO was dropped from ES2016)
// Any recursion can be rewritten as iteration (and vice versa)

//---------------- Anatomy of a Recursive Function -----------------
// 1. Base case — when to stop
// 2. Recursive case — how to break the problem down
// 3. Combine — how to build the result from sub-results

function factorial(n) {
  if (n <= 1) return 1 ;          // BASE CASE
  return n * factorial(n - 1) ;   // RECURSIVE CASE (n decreases toward 1)
}
console.log(factorial(5)) ;  // 120

// Trace: factorial(5) -> 5 * factorial(4) -> 5 * 4 * factorial(3)
//        -> 5 * 4 * 3 * factorial(2) -> 5 * 4 * 3 * 2 * factorial(1)
//        -> 5 * 4 * 3 * 2 * 1 = 120

//---------------- The Call Stack -----------------
// Each recursive call creates a new stack frame (local vars, return address)
// Frames are popped in LIFO order when base case is reached

function countdown(n) {
  if (n <= 0) {                   // base case
    console.log("Done!") ;
    return ;
  }
  console.log(n) ;
  countdown(n - 1) ;              // recursive call
}
countdown(3) ;
// Output: 3, 2, 1, Done!
// Stack: countdown(3) -> countdown(2) -> countdown(1) -> countdown(0)

//---------------- Stack Overflow -----------------
// Deep recursion exceeds the call stack limit -> RangeError
function infinite(n) {
  return infinite(n + 1) ;  // no base case!
}
// infinite(0) ;  // RangeError: Maximum call stack size exceeded

// Typical safe depth: ~10,000 frames (varies by engine & frame size)
// Recursion depth = O(n) stack space -> watch out for large n

//---------------- Simple Recursion Examples -----------------

// 1. Sum of array — O(n) time, O(n) space (stack)
function sumArray(arr, i = 0) {
  if (i >= arr.length) return 0 ;       // base case
  return arr[i] + sumArray(arr, i + 1) ; // recursive case
}
console.log(sumArray([1, 2, 3, 4])) ;  // 10

// 2. Power function — O(log n) with exponentiation by squaring
function power(base, exp) {
  if (exp === 0) return 1 ;             // base case
  if (exp % 2 === 0) {                  // even exponent
    const half = power(base, exp / 2) ;
    return half * half ;
  }
  return base * power(base, exp - 1) ;  // odd exponent
}
console.log(power(2, 10)) ;  // 1024

// 3. Reverse a string — O(n) time, O(n) space
function reverseString(str) {
  if (str.length <= 1) return str ;     // base case
  return reverseString(str.slice(1)) + str[0] ; // recursive case
}
console.log(reverseString("hello")) ;  // "olleh"

// 4. Check palindrome — O(n) time
function isPalindrome(str) {
  if (str.length <= 1) return true ;    // base case
  if (str[0] !== str[str.length - 1]) return false ;
  return isPalindrome(str.slice(1, -1)) ;
}
console.log(isPalindrome("racecar")) ; // true

// 5. Count down / count up
function countUp(n) {
  if (n <= 0) return [] ;
  return [...countUp(n - 1), n] ;
}
console.log(countUp(5)) ;  // [1, 2, 3, 4, 5]

//---------------- Recursion with Multiple Branches -----------------
// Some problems branch into MULTIPLE recursive calls -> exponential time

// Naive Fibonacci — O(2ⁿ) time (terrible!)
function fib(n) {
  if (n <= 1) return n ;
  return fib(n - 1) + fib(n - 2) ;  // TWO recursive calls
}
console.log(fib(10)) ;  // 55 (already slow at n=40)

// Why O(2ⁿ)? The recursion tree has ~2ⁿ nodes; fib(3) is recomputed many times

//---------------- Memoization (Top-Down Optimization) -----------------
// Cache results of subproblems to avoid recomputation
// Turns exponential recursion into polynomial time

function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n] ;       // cache hit
  if (n <= 1) return n ;                // base case
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo) ;
  return memo[n] ;
}
console.log(fibMemo(50)) ;  // 12586269025 — instant! O(n) time, O(n) space

// Memoization pattern:
// 1. Check cache first
// 2. Compute if missing
// 3. Store in cache before returning

//---------------- Tail Recursion -----------------
// A recursive call is in "tail position" if it's the LAST operation
// Tail recursion can be optimized (reused stack frame) in some languages
// JavaScript engines do NOT do this — V8 dropped TCO support 

// Non-tail recursive factorial — O(n) stack space
function factorialTailBad(n) {
  if (n <= 1) return 1 ;
  return n * factorialTailBad(n - 1) ;  // multiplication after call = NOT tail
}

// Tail-recursive version — conceptually O(1) stack, but JS still uses O(n)
function factorialTail(n, acc = 1) {
  if (n <= 1) return acc ;
  return factorialTail(n - 1, n * acc) ; // call is last operation = tail
}
console.log(factorialTail(5)) ;  // 120

// Because JS lacks TCO, deep tail recursion STILL overflows the stack
// Workaround: convert to a loop
function factorialLoop(n) {
  let acc = 1 ;
  for (let i = 2; i <= n; i++) acc *= i ;
  return acc ;
}

//---------------- Recursion vs Iteration -----------------
// Recursion: elegant, natural for trees/divide-and-conquer, O(n) stack space
// Iteration: faster (no call overhead), O(1) stack space, more verbose

// Recursive sum — O(n) time, O(n) space
function sumRec(arr, i = 0) {
  if (i >= arr.length) return 0 ;
  return arr[i] + sumRec(arr, i + 1) ;
}

// Iterative sum — O(n) time, O(1) space
function sumIter(arr) {
  let total = 0 ;
  for (const n of arr) total += n ;
  return total ;
}
// Prefer iteration for linear scans; recursion shines for trees/graphs/divide-and-conquer

//---------------- Divide and Conquer -----------------
// Split problem into smaller independent subproblems, solve recursively, combine

// Merge sort — O(n log n) time, O(n) space
function mergeSort(arr) {
  if (arr.length <= 1) return arr ;           // base case
  const mid = Math.floor(arr.length / 2) ;
  const left = mergeSort(arr.slice(0, mid)) ; // recursive
  const right = mergeSort(arr.slice(mid)) ;   // recursive
  return merge(left, right) ;                 // combine
}
function merge(a, b) {
  const result = [] ;
  let i = 0, j = 0 ;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]) ;
    else result.push(b[j++]) ;
  }
  return [...result, ...a.slice(i), ...b.slice(j)] ;
}
console.log(mergeSort([3, 1, 4, 1, 5, 9, 2])) ; // [1, 1, 2, 3, 4, 5, 9]

// Binary search (recursive) — O(log n) time, O(log n) space
function binarySearch(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1 ;               // base case
  const mid = Math.floor((left + right) / 2) ;
  if (arr[mid] === target) return mid ;
  if (arr[mid] < target) return binarySearch(arr, target, mid + 1, right) ;
  return binarySearch(arr, target, left, mid - 1) ;
}
console.log(binarySearch([1, 2, 3, 4, 5], 4)) ; // 3

//---------------- Recursion on Trees -----------------
// Trees are naturally recursive: a tree is a node + subtrees

// Tree node structure
function TreeNode(val, left = null, right = null) {
  this.val = val ;
  this.left = left ;
  this.right = right ;
}

// Depth-first traversal — O(n) time, O(h) space (h = height)
function preorder(node) {
  if (!node) return [] ;                  // base case
  return [node.val, ...preorder(node.left), ...preorder(node.right)] ;
}

function inorder(node) {
  if (!node) return [] ;
  return [...inorder(node.left), node.val, ...inorder(node.right)] ;
}

function postorder(node) {
  if (!node) return [] ;
  return [...postorder(node.left), ...postorder(node.right), node.val] ;
}

// Tree height — O(n) time, O(h) space
function height(node) {
  if (!node) return 0 ;
  return 1 + Math.max(height(node.left), height(node.right)) ;
}

// Example tree
const tree = new TreeNode(1,
  new TreeNode(2, new TreeNode(4), new TreeNode(5)),
  new TreeNode(3)
) ;
console.log(inorder(tree)) ;  // [4, 2, 5, 1, 3]
console.log(height(tree)) ;   // 3

//---------------- Recursion on Linked Lists -----------------
function ListNode(val, next = null) {
  this.val = val ;
  this.next = next ;
}

// Sum of linked list — O(n) time, O(n) stack
function listSum(node) {
  if (!node) return 0 ;
  return node.val + listSum(node.next) ;
}

// Reverse a linked list recursively — O(n) time, O(n) stack
function reverseList(node) {
  if (!node || !node.next) return node ;  // base case
  const newHead = reverseList(node.next) ;
  node.next.next = node ;
  node.next = null ;
  return newHead ;
}

//---------------- Common Recursion Pitfalls -----------------
// 1. Missing base case -> infinite recursion -> stack overflow
// 2. Base case not reached (no progress) -> infinite recursion
// 3. Exponential time from recomputing subproblems (fib) -> use memoization
// 4. Deep recursion overflows the stack -> convert to iteration
// 5. JS has NO tail-call optimization -> deep tail recursion still overflows
// 6. Recursive array methods (map inside map) can blow up memory
// 7. Mutating shared state across recursive calls -> subtle bugs
// 8. Forgetting to return the recursive result -> undefined


//============= Backtracking =========================================

// Backtracking is a systematic way to explore ALL possible solutions
// It's recursion + "undo" — build a candidate, recurse, then undo the choice
// Used for: permutations, combinations, subsets, sudoku, N-Queens, maze solving, path finding
// Pattern:
//   1. CHOOSE   — make a choice, add to current path
//   2. EXPLORE  — recurse with the choice made
//   3. UNCHOOSE — undo the choice (backtrack) before trying the next option
// Backtracking prunes invalid branches early (unlike brute force)
// Time is often exponential O(2ⁿ) or O(n!) but pruning makes it practical

//---------------- The Backtracking Template -----------------
function backtrack(path, choices, result) {
  if (isComplete(path)) {          // base case: found a solution
    result.push([...path]) ;       // record a COPY of the path
    return ;
  }
  for (const choice of choices) {
    if (!isValid(choice, path)) continue ;  // prune invalid choices
    path.push(choice) ;            // CHOOSE
    backtrack(path, choices, result) ; // EXPLORE
    path.pop() ;                   // UNCHOOSE (backtrack)
  }
}

// KEY INSIGHT: path.push() / path.pop() brackets the recursive call
// The path is a SINGLE shared array; we mutate it and undo it
// Always push a COPY ([...path]) to result — otherwise all results alias the same array!

//---------------- Example 1: All Subsets (Power Set) -----------------
// Given [1, 2, 3], return all 2ⁿ subsets
// O(n × 2ⁿ) time, O(n) space (excluding output)

function subsets(nums) {
  const result = [] ;
  function backtrack(start, path) {
    result.push([...path]) ;              // every node is a valid subset
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]) ;                // CHOOSE
      backtrack(i + 1, path) ;            // EXPLORE (i+1 avoids duplicates)
      path.pop() ;                        // UNCHOOSE
    }
  }
  backtrack(0, []) ;
  return result ;
}
console.log(subsets([1, 2, 3])) ;
// [[], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]

//---------------- Example 2: All Permutations -----------------
// Given [1, 2, 3], return all n! permutations
// O(n × n!) time, O(n) space

function permutations(nums) {
  const result = [] ;
  const used = new Array(nums.length).fill(false) ;

  function backtrack(path) {
    if (path.length === nums.length) {    // base case: full permutation
      result.push([...path]) ;
      return ;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue ;             // prune: already used
      used[i] = true ;                    // CHOOSE
      path.push(nums[i]) ;
      backtrack(path) ;                   // EXPLORE
      path.pop() ;                        // UNCHOOSE
      used[i] = false ;
    }
  }
  backtrack([]) ;
  return result ;
}
console.log(permutations([1, 2, 3])) ;
// [[1,2,3], [1,3,2], [2,1,3], [2,3,1], [3,1,2], [3,2,1]]

// Alternative swap-based permutation (no `used` array)
function permuteSwap(nums) {
  const result = [] ;
  function backtrack(start) {
    if (start === nums.length) {
      result.push([...nums]) ;
      return ;
    }
    for (let i = start; i < nums.length; i++) {
      [nums[start], nums[i]] = [nums[i], nums[start]] ; // CHOOSE (swap)
      backtrack(start + 1) ;                            // EXPLORE
      [nums[start], nums[i]] = [nums[i], nums[start]] ; // UNCHOOSE (swap back)
    }
  }
  backtrack(0) ;
  return result ;
}

//---------------- Example 3: Combinations (n choose k) -----------------
// Choose k elements from [1..n], order doesn't matter
// O(k × C(n,k)) time

function combinations(n, k) {
  const result = [] ;
  function backtrack(start, path) {
    if (path.length === k) {              // base case: found k elements
      result.push([...path]) ;
      return ;
    }
    for (let i = start; i <= n; i++) {
      path.push(i) ;                      // CHOOSE
      backtrack(i + 1, path) ;            // EXPLORE (i+1 = no reuse)
      path.pop() ;                        // UNCHOOSE
    }
  }
  backtrack(1, []) ;
  return result ;
}
console.log(combinations(4, 2)) ;
// [[1,2], [1,3], [1,4], [2,3], [2,4], [3,4]]

//---------------- Example 4: Combination Sum -----------------
// Find all combinations of nums that sum to target (nums can be reused)
function combinationSum(nums, target) {
  const result = [] ;
  function backtrack(start, path, remaining) {
    if (remaining === 0) {                // found valid combination
      result.push([...path]) ;
      return ;
    }
    if (remaining < 0) return ;           // prune: overshot
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]) ;                // CHOOSE
      backtrack(i, path, remaining - nums[i]) ; // EXPLORE (i allows reuse)
      path.pop() ;                        // UNCHOOSE
    }
  }
  backtrack(0, [], target) ;
  return result ;
}
console.log(combinationSum([2, 3, 6, 7], 7)) ;
// [[2,2,3], [7]]

//---------------- Example 5: N-Queens -----------------
// Place N queens on an N×N board so no two attack each other
// Classic backtracking problem — O(n!) time

function solveNQueens(n) {
  const result = [] ;
  const board = Array.from({ length: n }, () => Array(n).fill(".")) ;
  const cols = new Set() ;
  const diag1 = new Set() ;   // row - col
  const diag2 = new Set() ;   // row + col

  function backtrack(row) {
    if (row === n) {                        // all queens placed
      result.push(board.map(r => r.join(""))) ;
      return ;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) {
        continue ;                          // prune: queen would attack
      }
      // CHOOSE
      board[row][col] = "Q" ;
      cols.add(col) ;
      diag1.add(row - col) ;
      diag2.add(row + col) ;

      backtrack(row + 1) ;                  // EXPLORE

      // UNCHOOSE (backtrack)
      board[row][col] = "." ;
      cols.delete(col) ;
      diag1.delete(row - col) ;
      diag2.delete(row + col) ;
    }
  }
  backtrack(0) ;
  return result ;
}
console.log(solveNQueens(4).length) ;  // 2 solutions for 4-queens

//---------------- Example 6: Sudoku Solver -----------------
function solveSudoku(board) {
  function isValid(row, col, num) {
    for (let i = 0; i < 9; i++) {
      if (board[row][i] === num) return false ;       // row check
      if (board[i][col] === num) return false ;       // column check
    }
    const boxRow = Math.floor(row / 3) * 3 ;
    const boxCol = Math.floor(col / 3) * 3 ;
    for (let r = boxRow; r < boxRow + 3; r++) {
      for (let c = boxCol; c < boxCol + 3; c++) {
        if (board[r][c] === num) return false ;       // 3×3 box check
      }
    }
    return true ;
  }

  function backtrack() {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] !== ".") continue ;       // skip filled cells
        for (let num = 1; num <= 9; num++) {
          if (!isValid(row, col, num)) continue ;
          board[row][col] = String(num) ;             // CHOOSE
          if (backtrack()) return true ;              // EXPLORE
          board[row][col] = "." ;                     // UNCHOOSE
        }
        return false ;                                // no valid number -> backtrack
      }
    }
    return true ;                                     // all cells filled -> solved
  }
  return backtrack() ;
}

//---------------- Example 7: Generate Parentheses -----------------
// Given n pairs, generate all valid parentheses strings
function generateParentheses(n) {
  const result = [] ;
  function backtrack(path, open, close) {
    if (path.length === 2 * n) {
      result.push(path) ;
      return ;
    }
    if (open < n) backtrack(path + "(", open + 1, close) ;   // add "("
    if (close < open) backtrack(path + ")", open, close + 1) ; // add ")" only if valid
  }
  backtrack("", 0, 0) ;
  return result ;
}
console.log(generateParentheses(3)) ;
// ["((()))", "(()())", "(())()", "()(())", "()()()"]

//---------------- Example 8: Word Search (Grid DFS) -----------------
// Search for a word in a 2D grid — classic backtracking on grid
function wordSearch(board, word) {
  const rows = board.length, cols = board[0].length ;

  function dfs(r, c, i) {
    if (i === word.length) return true ;           // matched all chars
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false ; // out of bounds
    if (board[r][c] !== word[i]) return false ;    // wrong char -> prune

    const temp = board[r][c] ;
    board[r][c] = "#" ;                            // CHOOSE (mark visited)

    const found =
      dfs(r + 1, c, i + 1) ||                      // EXPLORE 4 directions
      dfs(r - 1, c, i + 1) ||
      dfs(r, c + 1, i + 1) ||
      dfs(r, c - 1, i + 1) ;

    board[r][c] = temp ;                           // UNCHOOSE (restore)
    return found ;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true ;
    }
  }
  return false ;
}

//---------------- Backtracking vs DFS vs Brute Force -----------------
// Brute force:  tries EVERYTHING, no pruning -> often O(n!) or worse
// Backtracking: brute force + PRUNING invalid paths early + UNDOING choices
// DFS:          tree/graph traversal (recursion); backtracking is DFS over the solution space
// Key difference: backtracking MUTATES a shared path and undoes it (push/pop);
//                 DFS typically builds results functionally (spread/return)

//---------------- Backtracking Complexity -----------------
// Subsets:        O(n × 2ⁿ) — 2ⁿ subsets, each copied in O(n)
// Permutations:   O(n × n!) — n! permutations, each copied in O(n)
// Combinations:   O(k × C(n,k))
// N-Queens:       O(n!) — first row n choices, then n-2, n-4...
// Sudoku:         O(9^(m)) where m = empty cells (worst case, heavily pruned in practice)
// Word search:    O(rows × cols × 4^L) where L = word length

//---------------- Common Backtracking Pitfalls -----------------
// 1. Pushing `path` directly instead of a copy -> all results alias the same array!
//    WRONG: result.push(path)   |   RIGHT: result.push([...path])
// 2. Forgetting to UNDO the choice (path.pop() / visited reset / swap back) -> corrupted state
// 3. Forgetting to prune invalid branches -> brute force, exponentially slow
// 4. Using `start` vs `used[]` incorrectly:
//    - `start = i + 1` for subsets/combinations (no reuse)
//    - `used[i]` for permutations (order matters)
//    - `start = i` for combination sum (reuse allowed)
// 5. Modifying the input array in place without restoring it
// 6. Not resetting the visited marker in grid DFS -> wrong answers on later paths
// 7. Deep recursion + large path array -> stack overflow + memory
// 8. Duplicate results when input has duplicate values -> sort + skip duplicates:
//    if (i > start && nums[i] === nums[i - 1]) continue ;

//---------------- Pruning: Skipping Duplicates -----------------
// When input has duplicates, sort first and skip repeated choices
function subsetsUnique(nums) {
  nums.sort((a, b) => a - b) ;
  const result = [] ;
  function backtrack(start, path) {
    result.push([...path]) ;
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue ; // skip duplicates
      path.push(nums[i]) ;
      backtrack(i + 1, path) ;
      path.pop() ;
    }
  }
  backtrack(0, []) ;
  return result ;
}
console.log(subsetsUnique([1, 1, 2])) ; // [[], [1], [1,1], [1,1,2], [1,2], [2]]

//---------------- Quick Reference Table -----------------
// PROBLEM                    | PATTERN               | TIME COMPLEXITY
// ---------------------------|-----------------------|------------------
// Factorial                  | linear recursion      | O(n)
// Fibonacci (naive)          | branching recursion   | O(2ⁿ)
// Fibonacci (memoized)       | top-down DP           | O(n)
// Sum of array               | linear recursion      | O(n)
// Reverse string             | linear recursion      | O(n)
// Binary search              | divide and conquer    | O(log n)
// Merge sort                 | divide and conquer    | O(n log n)
// Tree traversal             | recursion             | O(n)
// All subsets                | backtracking          | O(n × 2ⁿ)
// All permutations           | backtracking          | O(n × n!)
// Combinations (n choose k)  | backtracking          | O(k × C(n,k))
// Combination sum            | backtracking + prune  | O(2ⁿ) worst
// N-Queens                   | backtracking          | O(n!)
// Sudoku                     | backtracking          | O(9^m) worst
// Generate parentheses       | backtracking          | O(4ⁿ / √n)
// Word search in grid        | backtracking (DFS)    | O(m × n × 4^L)