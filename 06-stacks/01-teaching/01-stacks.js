//----------------------------------------------------------------------------------------------
//-------------------------- Stacks in JavaScript -----------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Stacks =========================================

// A stack is a LINEAR data structure that follows LIFO (Last In, First Out)
// The last element added is the first one removed — like a stack of plates
// Core operations:
//   push(x)  — add to top        O(1)
//   pop()    — remove from top   O(1)
//   peek()   — view top          O(1)
//   isEmpty()— check empty       O(1)
//   size()   — number of items   O(1)
// JavaScript has NO built-in Stack class — implement with Array or Linked List
// JS arrays already have push()/pop(), making them the simplest stack implementation
// But arrays also expose index access, which breaks the stack abstraction
// Stacks are used by: the JS call stack, undo/redo, browser history,
//   expression evaluation, DFS, backtracking, bracket matching, LRU (via deque)

//---------------- Stack vs Array -----------------
// Array:  full random access (arr[i]), can insert/delete anywhere
// Stack:  restricted access — only top. This CONSTRAINT is the point
// Using a stack communicates intent: "only the most recent item matters"
// Any stack can be built on an array OR a linked list:
//   Array-based:  fast, cache-friendly, O(1) push/pop, but resize cost amortized O(1)
//   Linked-list-based: O(1) always, no resize, but pointer overhead + poor cache locality

//---------------- Array-Based Stack (simplest, recommended) -----------------
// JS array's push() and pop() are O(1) amortized — perfect for a stack

class ArrayStack {
  constructor() {
    this.items = [] ;
  }

  // push(x) — O(1) amortized
  push(x) {
    this.items.push(x) ;
    return this ;
  }

  // pop() — O(1), returns undefined if empty
  pop() {
    return this.items.pop() ;
  }

  // peek() — O(1), returns undefined if empty
  peek() {
    return this.items[this.items.length - 1] ;
  }

  // isEmpty() — O(1)
  isEmpty() {
    return this.items.length === 0 ;
  }

  // size() — O(1)
  size() {
    return this.items.length ;
  }

  // clear() — O(1)
  clear() {
    this.items.length = 0 ;
  }

  // toArray() — O(n) copy (bottom -> top), for debugging
  toArray() {
    return [...this.items] ;
  }

  // contains(x) — O(n), not a standard stack op but useful
  contains(x) {
    return this.items.includes(x) ;
  }
}

// Usage
const s = new ArrayStack() ;
s.push(1).push(2).push(3) ;
console.log(s.peek()) ;       // 3
console.log(s.pop()) ;        // 3
console.log(s.size()) ;       // 2
console.log(s.toArray()) ;    // [1, 2]
console.log(s.isEmpty()) ;    // false

//---------------- Minimal Stack using a plain array -----------------
// If you don't need encapsulation, just use an array directly:
const stack = [] ;
stack.push(1) ;        // push
stack.push(2) ;
stack.pop() ;          // pop -> 2
stack[stack.length - 1] ; // peek -> 1
stack.length === 0 ;   // isEmpty

// WARNING: stack.shift() / stack.unshift() are O(n) — NEVER use them as stack ops
// Those treat the array as a queue at the front; the stack top is always the END

//---------------- Linked-List-Based Stack -----------------
// O(1) push/pop guaranteed (no resizing), no wasted capacity
// Trade-off: pointer overhead, cache misses, more code

class StackNode {
  constructor(val, next = null) {
    this.val = val ;
    this.next = next ;
  }
}

class LinkedStack {
  constructor() {
    this.top = null ;   // head of the linked list = top of stack
    this.count = 0 ;
  }

  // push(x) — O(1): insert at head
  push(x) {
    const node = new StackNode(x, this.top) ;
    this.top = node ;
    this.count++ ;
    return this ;
  }

  // pop() — O(1): remove head
  pop() {
    if (!this.top) return undefined ;
    const val = this.top.val ;
    this.top = this.top.next ;
    this.count-- ;
    return val ;
  }

  // peek() — O(1)
  peek() {
    return this.top ? this.top.val : undefined ;
  }

  isEmpty() {
    return this.count === 0 ;
  }

  size() {
    return this.count ;
  }

  toArray() {                          // top -> bottom
    const arr = [] ;
    let cur = this.top ;
    while (cur) { arr.push(cur.val) ; cur = cur.next ; }
    return arr ;
  }
}

const ls = new LinkedStack() ;
ls.push("a").push("b") ;
console.log(ls.peek()) ;    // "b"
console.log(ls.pop()) ;     // "b"
console.log(ls.toArray()) ; // ["a"]

//---------------- Comparison: Array Stack vs Linked Stack -----------------
// OPERATION      | ARRAY STACK            | LINKED STACK
// ---------------|------------------------|------------------------
// push()         | O(1) amortized         | O(1) worst case
// pop()          | O(1) amortized         | O(1) worst case
// peek()         | O(1)                   | O(1)
// isEmpty/size   | O(1)                   | O(1)
// memory         | contiguous, can waste  | exact, pointer overhead
// cache locality | excellent              | poor
// resize         | occasional O(n) spike  | never
// Use array stack by default in JS; linked stack only when you need guaranteed O(1)

//---------------- The JS Call Stack (real-world stack) -----------------
// JavaScript engines maintain a call stack of function frames
// Each function call PUSHES a frame; each return POPS it
// Recursion depth = stack depth; too deep -> "Maximum call stack size exceeded"
function a() { b() ; }
function b() { c() ; }
function c() { console.log("deep") ; }
a() ;  // stack: a -> b -> c -> log

//---------------- Classic Stack Problems -----------------

// 1. Valid parentheses — O(n) time, O(n) space
function isValidParentheses(s) {
  const stack = [] ;
  const pairs = { ")": "(", "]": "[", "}": "{" } ;
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch) ;
    } else {
      if (stack.pop() !== pairs[ch]) return false ;
    }
  }
  return stack.length === 0 ;
}
console.log(isValidParentheses("([{}])")) ; // true
console.log(isValidParentheses("([)]")) ;   // false

// 2. Reverse a string using a stack — O(n) time, O(n) space
function reverseString(str) {
  const stack = [] ;
  for (const ch of str) stack.push(ch) ;
  let out = "" ;
  while (stack.length) out += stack.pop() ;
  return out ;
}
console.log(reverseString("hello")) ; // "olleh"

// 3. Min stack — O(1) getMin() by storing running minimums
class MinStack {
  constructor() {
    this.stack = [] ;      // [value, minSoFar] pairs
  }
  push(x) {
    const min = this.stack.length ? Math.min(x, this.stack[this.stack.length - 1][1]) : x ;
    this.stack.push([x, min]) ;
  }
  pop() {
    return this.stack.pop()[0] ;
  }
  top() {
    return this.stack[this.stack.length - 1][0] ;
  }
  getMin() {
    return this.stack[this.stack.length - 1][1] ;
  }
}
const ms = new MinStack() ;
ms.push(5) ; ms.push(2) ; ms.push(7) ;
console.log(ms.getMin()) ; // 2
ms.pop() ;
console.log(ms.getMin()) ; // 2

// 4. Evaluate Reverse Polish Notation (postfix) — O(n) time
function evalRPN(tokens) {
  const stack = [] ;
  const ops = {
    "+": (a, b) => a + b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => Math.trunc(a / b), // truncate toward zero
  } ;
  for (const t of tokens) {
    if (ops[t]) {
      const b = stack.pop() ;
      const a = stack.pop() ;
      stack.push(ops[t](a, b)) ;
    } else {
      stack.push(Number(t)) ;
    }
  }
  return stack.pop() ;
}
console.log(evalRPN(["2", "1", "+", "3", "*"])) ; // 9  => (2+1)*3

// 5. Infix to postfix (Shunting-yard) — O(n) time
function infixToPostfix(expr) {
  const prec = { "+": 1, "-": 1, "*": 2, "/": 2 } ;
  const stack = [] ;
  let out = "" ;
  for (const ch of expr) {
    if (/\d/.test(ch)) out += ch ;
    else if (ch === "(") stack.push(ch) ;
    else if (ch === ")") {
      while (stack.length && stack[stack.length - 1] !== "(") out += stack.pop() ;
      stack.pop() ; // remove "("
    } else { // operator
      while (stack.length && prec[stack[stack.length - 1]] >= prec[ch]) {
        out += stack.pop() ;
      }
      stack.push(ch) ;
    }
  }
  while (stack.length) out += stack.pop() ;
  return out ;
}
console.log(infixToPostfix("3+2*4")) ; // "324*+"

// 6. Daily temperatures — monotonic stack, O(n) time
// For each day, how many days until a warmer temperature?
function dailyTemperatures(temps) {
  const result = new Array(temps.length).fill(0) ;
  const stack = [] ; // indices, temperatures decreasing
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const idx = stack.pop() ;
      result[idx] = i - idx ;
    }
    stack.push(i) ;
  }
  return result ;
}
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])) ;
// [1, 1, 4, 2, 1, 1, 0, 0]

// 7. Next greater element — monotonic stack, O(n) time
function nextGreater(nums) {
  const result = new Array(nums.length).fill(-1) ;
  const stack = [] ; // indices
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      result[stack.pop()] = nums[i] ;
    }
    stack.push(i) ;
  }
  return result ;
}
console.log(nextGreater([2, 1, 2, 4, 3])) ; // [4, 2, 4, -1, -1]

// 8. Sort a stack using recursion — O(n²) time, O(n) space
function sortStack(stack) {
  if (stack.length === 0) return stack ;
  const top = stack.pop() ;
  sortStack(stack) ;                   // sort remaining
  insertSorted(stack, top) ;           // insert top in sorted position
  return stack ;
}
function insertSorted(stack, val) {
  if (stack.length === 0 || stack[stack.length - 1] <= val) {
    stack.push(val) ;
    return ;
  }
  const top = stack.pop() ;
  insertSorted(stack, val) ;
  stack.push(top) ;
}
const toSort = [3, 1, 4, 1, 5] ;
console.log(sortStack(toSort)) ; // [1, 1, 3, 4, 5]

// 9. Simplify file path (Unix) — O(n) time
function simplifyPath(path) {
  const stack = [] ;
  for (const part of path.split("/")) {
    if (part === "" || part === ".") continue ;
    if (part === "..") stack.pop() ;
    else stack.push(part) ;
  }
  return "/" + stack.join("/") ;
}
console.log(simplifyPath("/a/./b/../../c/")) ; // "/c"

// 10. Implement a queue using two stacks — amortized O(1)
class QueueWithTwoStacks {
  constructor() {
    this.inStack = [] ;
    this.outStack = [] ;
  }
  enqueue(x) {
    this.inStack.push(x) ;
  }
  dequeue() {
    if (!this.outStack.length) {
      while (this.inStack.length) this.outStack.push(this.inStack.pop()) ;
    }
    return this.outStack.pop() ;
  }
  peek() {
    if (!this.outStack.length) {
      while (this.inStack.length) this.outStack.push(this.inStack.pop()) ;
    }
    return this.outStack[this.outStack.length - 1] ;
  }
  isEmpty() {
    return this.inStack.length === 0 && this.outStack.length === 0 ;
  }
}
const q = new QueueWithTwoStacks() ;
q.enqueue(1) ; q.enqueue(2) ; q.enqueue(3) ;
console.log(q.dequeue()) ; // 1
console.log(q.peek()) ;    // 2

//---------------- Stack & Backtracking (DFS) -----------------
// Iterative DFS uses an explicit stack (replaces the call stack)
function dfsIterative(graph, start) {
  const visited = new Set() ;
  const stack = [start] ;
  while (stack.length) {
    const node = stack.pop() ;
    if (visited.has(node)) continue ;
    visited.add(node) ;
    console.log(node) ;
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) stack.push(neighbor) ;
    }
  }
}

// Backtracking with an explicit path stack (recursive uses call stack)
function subsetsIterative(nums) {
  const result = [] ;
  const stack = [[]] ;   // start with empty subset
  while (stack.length) {
    const current = stack.pop() ;
    result.push(current) ;
    // expand by adding each remaining element (order handled by index tracking)
    for (let i = 0; i < nums.length; i++) {
      if (current.length === 0 || i > current[current.length - 1]) {
        stack.push([...current, nums[i]]) ;
      }
    }
  }
  return result ;
}

//---------------- Undo/Redo (real-world stack application) -----------------
class UndoRedo {
  constructor() {
    this.undoStack = [] ;
    this.redoStack = [] ;
  }
  execute(action) {                    // new action clears redo history
    this.undoStack.push(action) ;
    this.redoStack = [] ;
  }
  undo() {
    if (!this.undoStack.length) return null ;
    const action = this.undoStack.pop() ;
    this.redoStack.push(action) ;
    return action ;
  }
  redo() {
    if (!this.redoStack.length) return null ;
    const action = this.redoStack.pop() ;
    this.undoStack.push(action) ;
    return action ;
  }
}

//---------------- Complexity Summary -----------------
// OPERATION      | TIME COMPLEXITY
// ---------------|------------------
// push()         | O(1) amortized (array) / O(1) worst (linked)
// pop()          | O(1) amortized (array) / O(1) worst (linked)
// peek()         | O(1)
// isEmpty()      | O(1)
// size()         | O(1) if tracked
// contains(x)    | O(n)
// search         | O(n)
// clear()        | O(1) array (length = 0) / O(1) linked (top = null)
// toArray()      | O(n)
// Space          | O(n) for n elements

//---------------- Common Pitfalls -----------------
// 1. Using shift()/unshift() as stack operations — those are O(n) queue ops
// 2. Forgetting to check isEmpty() before pop()/peek() -> undefined, silent bugs
// 3. Confusing stack top with array front — top is ALWAYS the array END
// 4. Exposing the underlying array -> callers can index/insert anywhere (breaks abstraction)
// 5. Recursion depth exceeding the JS call stack -> RangeError; convert to explicit stack
// 6. Popping from an empty stack in brackets problems -> check `stack.pop() !== expected` guards it
// 7. Monotonic stack: forgetting to resolve remaining indices after the loop (they stay 0/-1)
// 8. Two-stack queue: forgetting to transfer inStack to outStack only when outStack is empty
// 9. Mutating elements inside the stack (for objects) — the stack doesn't clone
// 10. Assuming stack.pop() returns the node vs the value — decide and document
// 11. clear(): reassigning `this.items = []` vs `this.items.length = 0` — the latter preserves references
// 12. Stack overflow from recursion is NOT the same as "stack data structure" — naming trap

//---------------- When to Use Stacks in JS -----------------
// 1. Bracket/parsing validation — parentheses, HTML tags, JSON (conceptually)
// 2. Undo/redo, browser back/forward, text editor history
// 3. Expression evaluation — postfix, infix conversion, calculators
// 4. DFS traversal (graph/tree) — iterative version
// 5. Backtracking state — explicit path stack
// 6. Monotonic stack problems — next greater, daily temperatures, largest rectangle
// 7. Function call management — the JS engine itself
// 8. LRU/queue implementations — via doubly linked list or two-stack queue
// 9. Interpreter/compiler — parsing nested structures, syntax trees
// 10. Reversing data / recursive-to-iterative conversion