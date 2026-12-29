//----------------------------------------------------------------------------------------------
//-------------------------- Linked Lists in JavaScript -----------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Linked Lists =========================================

// A linked list is a LINEAR data structure of NODES, where each node holds:
//   1. DATA (value)
//   2. POINTER (reference) to the NEXT node
// Unlike arrays, elements are NOT stored contiguously in memory
// Access is SEQUENTIAL — you must walk from the head to reach an index: O(n)
// Insertion/deletion at a known node is O(1) — no shifting (unlike arrays)
// JavaScript has NO built-in linked list — you must implement it yourself
// (JS arrays are dynamic, so linked lists are rarely needed in app code,
//  but they are fundamental in interviews, LRU caches, and graph structures)

//---------------- Why Linked Lists? (vs Arrays) -----------------
// Arrays:  O(1) index access, O(n) insert/delete at start, contiguous memory
// Linked:  O(n) index access, O(1) insert/delete at known node, scattered memory
// Arrays are cache-friendly (contiguous); linked lists are NOT (pointer chasing)
// Use linked lists when: frequent insert/delete at head, unknown size, no random access
// Use arrays when: frequent index access, iteration, smaller memory footprint

//---------------- Node Structure -----------------
// A node is just an object with `val` and `next`
// The last node's `next` is `null` (end of list)
// The list is referenced by its `head` (first node)

class ListNode {
  constructor(val, next = null) {
    this.val = val ;
    this.next = next ;
  }
}

// Manual construction: 1 -> 2 -> 3 -> null
const n1 = new ListNode(1) ;
const n2 = new ListNode(2) ;
const n3 = new ListNode(3) ;
n1.next = n2 ;
n2.next = n3 ;
// head = n1

//---------------- Singly Linked List (full implementation) -----------------
class LinkedList {
  constructor() {
    this.head = null ;   // first node
    this.tail = null ;   // last node (kept for O(1) append)
    this.size = 0 ;      // number of nodes
  }

  // ---- ADD ----

  // addFirst(val) — O(1)
  addFirst(val) {
    const node = new ListNode(val, this.head) ;
    this.head = node ;
    if (!this.tail) this.tail = node ;   // list was empty
    this.size++ ;
    return this ;
  }

  // addLast(val) — O(1) because we track tail
  addLast(val) {
    const node = new ListNode(val) ;
    if (!this.head) {
      this.head = this.tail = node ;     // empty list
    } else {
      this.tail.next = node ;
      this.tail = node ;
    }
    this.size++ ;
    return this ;
  }

  // addAt(index, val) — O(n) to find position
  addAt(index, val) {
    if (index < 0 || index > this.size) throw new RangeError("Index out of bounds") ;
    if (index === 0) return this.addFirst(val) ;
    if (index === this.size) return this.addLast(val) ;

    const node = new ListNode(val) ;
    let prev = this.head ;
    for (let i = 0; i < index - 1; i++) prev = prev.next ; // walk to index-1
    node.next = prev.next ;
    prev.next = node ;
    this.size++ ;
    return this ;
  }

  // ---- REMOVE ----

  // removeFirst() — O(1)
  removeFirst() {
    if (!this.head) return null ;
    const removed = this.head ;
    this.head = this.head.next ;
    if (!this.head) this.tail = null ;   // list became empty
    removed.next = null ;                // detach
    this.size-- ;
    return removed.val ;
  }

  // removeLast() — O(n) for singly linked list (must find second-to-last)
  removeLast() {
    if (!this.head) return null ;
    if (!this.head.next) {               // single node
      const val = this.head.val ;
      this.head = this.tail = null ;
      this.size-- ;
      return val ;
    }
    let prev = this.head ;
    while (prev.next.next) prev = prev.next ; // walk to second-to-last
    const val = prev.next.val ;
    prev.next = null ;
    this.tail = prev ;
    this.size-- ;
    return val ;
  }

  // removeAt(index) — O(n)
  removeAt(index) {
    if (index < 0 || index >= this.size) throw new RangeError("Index out of bounds") ;
    if (index === 0) return this.removeFirst() ;
    if (index === this.size - 1) return this.removeLast() ;

    let prev = this.head ;
    for (let i = 0; i < index - 1; i++) prev = prev.next ;
    const removed = prev.next ;
    prev.next = removed.next ;
    removed.next = null ;
    this.size-- ;
    return removed.val ;
  }

  // removeValue(val) — removes FIRST occurrence, O(n)
  removeValue(val) {
    if (!this.head) return false ;
    if (this.head.val === val) { this.removeFirst() ; return true ; }

    let prev = this.head ;
    while (prev.next) {
      if (prev.next.val === val) {
        const removed = prev.next ;
        prev.next = removed.next ;
        if (removed === this.tail) this.tail = prev ;
        removed.next = null ;
        this.size-- ;
        return true ;
      }
      prev = prev.next ;
    }
    return false ;
  }

  // ---- ACCESS ----

  // get(index) — O(n)
  get(index) {
    if (index < 0 || index >= this.size) return undefined ;
    let cur = this.head ;
    for (let i = 0; i < index; i++) cur = cur.next ;
    return cur.val ;
  }

  // indexOf(val) — O(n)
  indexOf(val) {
    let cur = this.head ;
    let i = 0 ;
    while (cur) {
      if (cur.val === val) return i ;
      cur = cur.next ;
      i++ ;
    }
    return -1 ;
  }

  // contains(val) — O(n)
  contains(val) {
    return this.indexOf(val) !== -1 ;
  }

  // ---- UTILITY ----

  // isEmpty() — O(1)
  isEmpty() {
    return this.size === 0 ;
  }

  // toArray() — O(n), good for printing/debugging
  toArray() {
    const arr = [] ;
    let cur = this.head ;
    while (cur) {
      arr.push(cur.val) ;
      cur = cur.next ;
    }
    return arr ;
  }

  // reverse() — O(n) time, O(1) space (in-place pointer reversal)
  reverse() {
    let prev = null ;
    let cur = this.head ;
    this.tail = this.head ;          // old head becomes new tail
    while (cur) {
      const next = cur.next ;        // save next
      cur.next = prev ;              // reverse pointer
      prev = cur ;                   // advance prev
      cur = next ;                   // advance cur
    }
    this.head = prev ;               // new head is old tail
    return this ;
  }

  // [Symbol.iterator] — makes the list iterable with for...of
  *[Symbol.iterator]() {
    let cur = this.head ;
    while (cur) {
      yield cur.val ;
      cur = cur.next ;
    }
  }

  // print() — human-readable
  print() {
    console.log(this.toArray().join(" -> ") + " -> null") ;
  }
}

//---------------- Usage Example -----------------
const list = new LinkedList() ;
list.addLast(1).addLast(2).addLast(3) ;
list.addFirst(0) ;
console.log(list.toArray()) ;    // [0, 1, 2, 3]
list.print() ;                   // 0 -> 1 -> 2 -> 3 -> null
console.log(list.get(2)) ;       // 2
console.log(list.removeAt(1)) ;  // 1
console.log(list.toArray()) ;    // [0, 2, 3]
for (const v of list) console.log(v) ; // 0, 2, 3 (via iterator)

//---------------- Doubly Linked List -----------------
// Each node has BOTH `next` and `prev` pointers
// Allows O(1) deletion of a known node (no need to find predecessor)
// Costs extra memory (two pointers per node)
// Used by: LRU caches, browser history, deque implementations

class DoublyNode {
  constructor(val, prev = null, next = null) {
    this.val = val ;
    this.prev = prev ;
    this.next = next ;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null ;
    this.tail = null ;
    this.size = 0 ;
  }

  addLast(val) {                     // O(1)
    const node = new DoublyNode(val, this.tail, null) ;
    if (this.tail) this.tail.next = node ;
    else this.head = node ;
    this.tail = node ;
    this.size++ ;
    return this ;
  }

  addFirst(val) {                    // O(1)
    const node = new DoublyNode(val, null, this.head) ;
    if (this.head) this.head.prev = node ;
    else this.tail = node ;
    this.head = node ;
    this.size++ ;
    return this ;
  }

  removeLast() {                     // O(1) — because of `prev` pointer!
    if (!this.tail) return null ;
    const val = this.tail.val ;
    this.tail = this.tail.prev ;
    if (this.tail) this.tail.next = null ;
    else this.head = null ;
    this.size-- ;
    return val ;
  }

  removeFirst() {                    // O(1)
    if (!this.head) return null ;
    const val = this.head.val ;
    this.head = this.head.next ;
    if (this.head) this.head.prev = null ;
    else this.tail = null ;
    this.size-- ;
    return val ;
  }

  // removeNode(node) — O(1) if you already have the node reference
  removeNode(node) {
    if (!node) return false ;
    if (node.prev) node.prev.next = node.next ;
    else this.head = node.next ;
    if (node.next) node.next.prev = node.prev ;
    else this.tail = node.prev ;
    node.prev = node.next = null ;
    this.size-- ;
    return true ;
  }

  toArray() {
    const arr = [] ;
    let cur = this.head ;
    while (cur) { arr.push(cur.val) ; cur = cur.next ; }
    return arr ;
  }
}

//---------------- Circular Linked List -----------------
// Last node's `next` points back to the HEAD (no null terminator)
// Used by: round-robin schedulers, Josephus problem, game turn order
// Often implemented as a singly circular list; traversal must stop when back at head

class CircularLinkedList {
  constructor() {
    this.head = null ;
    this.size = 0 ;
  }

  addLast(val) {
    const node = new ListNode(val) ;
    if (!this.head) {
      this.head = node ;
      node.next = this.head ;       // self-loop
    } else {
      let cur = this.head ;
      while (cur.next !== this.head) cur = cur.next ; // walk to tail
      cur.next = node ;
      node.next = this.head ;
    }
    this.size++ ;
    return this ;
  }

  toArray() {
    if (!this.head) return [] ;
    const arr = [] ;
    let cur = this.head ;
    do {
      arr.push(cur.val) ;
      cur = cur.next ;
    } while (cur !== this.head) ;   // stop when back at head
    return arr ;
  }
}

const circ = new CircularLinkedList() ;
circ.addLast(1).addLast(2).addLast(3) ;
console.log(circ.toArray()) ;  // [1, 2, 3]

//---------------- Core Traversal Patterns -----------------
// 1. Walk with a while loop (most common)
function printList(head) {
  let cur = head ;
  while (cur) {
    console.log(cur.val) ;
    cur = cur.next ;
  }
}

// 2. Two-pointer (slow/fast) — find middle in O(n) one pass
function findMiddle(head) {
  let slow = head, fast = head ;
  while (fast && fast.next) {
    slow = slow.next ;
    fast = fast.next.next ;
  }
  return slow ;
}

// 3. Two-pointer — detect cycle (Floyd's tortoise & hare) O(n) time, O(1) space
function hasCycle(head) {
  let slow = head, fast = head ;
  while (fast && fast.next) {
    slow = slow.next ;
    fast = fast.next.next ;
    if (slow === fast) return true ;   // pointers met -> cycle
  }
  return false ;
}

// 4. Find cycle start node — O(n) time, O(1) space
function detectCycleStart(head) {
  let slow = head, fast = head ;
  while (fast && fast.next) {
    slow = slow.next ;
    fast = fast.next.next ;
    if (slow === fast) {
      slow = head ;                    // reset one pointer to head
      while (slow !== fast) {
        slow = slow.next ;
        fast = fast.next ;
      }
      return slow ;                    // both meet at cycle start
    }
  }
  return null ;
}

// 5. Recursive traversal — O(n) time, O(n) stack space
function printRecursive(node) {
  if (!node) return ;
  console.log(node.val) ;
  printRecursive(node.next) ;
}

//---------------- Classic Problems -----------------

// 1. Reverse a singly linked list — O(n) time, O(1) space
function reverseList(head) {
  let prev = null, cur = head ;
  while (cur) {
    const next = cur.next ;
    cur.next = prev ;
    prev = cur ;
    cur = next ;
  }
  return prev ;                        // new head
}

// 2. Merge two sorted lists — O(m + n) time, O(1) space
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0) ;
  let tail = dummy ;
  while (l1 && l2) {
    if (l1.val <= l2.val) { tail.next = l1 ; l1 = l1.next ; }
    else                  { tail.next = l2 ; l2 = l2.next ; }
    tail = tail.next ;
  }
  tail.next = l1 || l2 ;               // attach remaining
  return dummy.next ;
}

// 3. Remove Nth node from end — O(n) time, O(1) space (two pointers)
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head) ;
  let fast = dummy, slow = dummy ;
  for (let i = 0; i <= n; i++) fast = fast.next ; // advance fast by n+1
  while (fast) {                       // move both until fast hits null
    fast = fast.next ;
    slow = slow.next ;
  }
  slow.next = slow.next.next ;         // skip the target node
  return dummy.next ;
}

// 4. Remove duplicates from sorted list — O(n) time, O(1) space
function removeDuplicates(head) {
  let cur = head ;
  while (cur && cur.next) {
    if (cur.val === cur.next.val) cur.next = cur.next.next ; // skip duplicate
    else cur = cur.next ;
  }
  return head ;
}

// 5. Find intersection of two lists — O(m + n) time, O(1) space
function getIntersectionNode(headA, headB) {
  let a = headA, b = headB ;
  while (a !== b) {
    a = a ? a.next : headB ;           // switch to other list at end
    b = b ? b.next : headA ;
  }
  return a ;                           // null if no intersection
}

// 6. Palindrome check — O(n) time, O(1) space (reverse second half)
function isPalindromeList(head) {
  if (!head || !head.next) return true ;
  let slow = head, fast = head ;
  while (fast.next && fast.next.next) { // find middle
    slow = slow.next ;
    fast = fast.next.next ;
  }
  let secondHalf = reverseList(slow.next) ; // reverse second half
  let p1 = head, p2 = secondHalf ;
  while (p2) {
    if (p1.val !== p2.val) return false ;
    p1 = p1.next ;
    p2 = p2.next ;
  }
  return true ;
}

// 7. Rotate list by k — O(n) time, O(1) space
function rotateRight(head, k) {
  if (!head || !head.next || k === 0) return head ;
  let length = 1, tail = head ;
  while (tail.next) { tail = tail.next ; length++ ; }
  k = k % length ;                     // k can exceed length
  if (k === 0) return head ;
  tail.next = head ;                   // make it circular
  for (let i = 0; i < length - k; i++) tail = tail.next ; // walk to new tail
  const newHead = tail.next ;
  tail.next = null ;                   // break the circle
  return newHead ;
}

// 8. Add two numbers (digits stored in reverse order) — O(n) time
function addTwoNumbers(l1, l2) {
  const dummy = new ListNode(0) ;
  let p = l1, q = l2, cur = dummy, carry = 0 ;
  while (p || q || carry) {
    const sum = (p ? p.val : 0) + (q ? q.val : 0) + carry ;
    carry = Math.floor(sum / 10) ;
    cur.next = new ListNode(sum % 10) ;
    cur = cur.next ;
    if (p) p = p.next ;
    if (q) q = q.next ;
  }
  return dummy.next ;
}

// 9. Copy list with random pointers — O(n) time, O(n) space (hash map)
function copyRandomList(head) {
  if (!head) return null ;
  const map = new Map() ;
  let cur = head ;
  while (cur) {                        // first pass: clone nodes
    map.set(cur, new RandomNode(cur.val)) ;
    cur = cur.next ;
  }
  cur = head ;
  while (cur) {                        // second pass: wire pointers
    const clone = map.get(cur) ;
    clone.next = cur.next ? map.get(cur.next) : null ;
    clone.random = cur.random ? map.get(cur.random) : null ;
    cur = cur.next ;
  }
  return map.get(head) ;
}

//---------------- The Dummy Node Technique -----------------
// A dummy (sentinel) node simplifies insertion/deletion at the head
// Use it whenever you might modify the head pointer
// dummy.next is always the real head

// Example: remove all nodes with value == target
function removeElements(head, target) {
  const dummy = new ListNode(0, head) ;
  let prev = dummy ;
  while (prev.next) {
    if (prev.next.val === target) prev.next = prev.next.next ; // skip
    else prev = prev.next ;
  }
  return dummy.next ;
}

//---------------- Complexity Summary -----------------
// SINGLY LINKED LIST (with head + tail pointers):
//   addFirst      O(1)
//   addLast       O(1)   (O(n) without tail pointer)
//   addAt(index)  O(n)
//   removeFirst   O(1)
//   removeLast    O(n)   (O(1) only for doubly linked list)
//   removeAt      O(n)
//   get(index)    O(n)
//   indexOf       O(n)
//   contains      O(n)
//   reverse       O(n) time, O(1) space
//   traverse      O(n)
//   size          O(1) if tracked
//
// DOUBLY LINKED LIST:
//   removeLast    O(1)   <-- advantage over singly
//   removeNode    O(1)   <-- if you have the node reference
//   everything else same as singly, but 2× memory per node

//---------------- Linked List vs Array (quick comparison) -----------------
// OPERATION            | ARRAY      | SINGLY LL   | DOUBLY LL
// ---------------------|------------|-------------|------------
// Access by index      | O(1)       | O(n)        | O(n)
// Insert at head       | O(n)       | O(1)        | O(1)
// Insert at tail       | O(1)*      | O(1)**      | O(1)
// Delete at head       | O(n)       | O(1)        | O(1)
// Delete at tail       | O(1)*      | O(n)        | O(1)
// Delete known node    | O(n)       | O(n)        | O(1)
// Search by value      | O(n)       | O(n)        | O(n)
// Memory per element   | 1 slot     | 2 slots     | 3 slots
// Cache friendliness   | high       | low         | low
// (* amortized, ** with tail pointer)

//---------------- Common Pitfalls -----------------
// 1. Losing the head reference -> the whole list becomes unreachable (GC'd)
// 2. Not saving `next` before reversing a pointer -> infinite loop
// 3. Forgetting to update `tail` when removing the last node
// 4. Dangling pointers: setting `cur.next = null` while still referencing it
// 5. Off-by-one errors in addAt/removeAt (index bounds: 0..size)
// 6. Cycle detection without checking `fast && fast.next` -> TypeError
// 7. In a circular list, `while (cur)` never terminates — use `do...while (cur !== head)`
// 8. Comparing node VALUES instead of node REFERENCES for identity checks
// 9. Mutating shared nodes (e.g., merging lists) — can corrupt both lists
// 10. Recursion on a long list overflows the call stack — use iteration
// 11. Forgetting `size--` on removal -> wrong size
// 12. In doubly linked list, forgetting to update `prev` on both sides
// 13. Dummy node: always return `dummy.next`, never `dummy` or `head`
// 14. Pointer equality (===) checks reference, not value — use `.val`

//---------------- When to Use Linked Lists in JS -----------------
// 1. Implementing other structures: stacks, queues, deques, LRU cache
// 2. LRU cache: doubly linked list + hash map (O(1) get/put)
// 3. Graph adjacency lists
// 4. Frequency/interview problems (always test pointer manipulation skills)
// 5. Streaming data where size is unknown and head inserts dominate
// Generally: JS arrays are faster for most app code (V8 optimizes them well)
// Linked lists shine when you need O(1) head ops or node-level deletion

//---------------- LRU Cache (classic linked list application) -----------------
// Doubly linked list + Map: O(1) get and put
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity ;
    this.map = new Map() ;             // key -> DoublyNode
    this.head = new DoublyNode(0) ;    // dummy head (most recent)
    this.tail = new DoublyNode(0) ;    // dummy tail (least recent)
    this.head.next = this.tail ;
    this.tail.prev = this.head ;
  }

  _remove(node) {
    node.prev.next = node.next ;
    node.next.prev = node.prev ;
  }

  _addFront(node) {
    node.next = this.head.next ;
    node.prev = this.head ;
    this.head.next.prev = node ;
    this.head.next = node ;
  }

  get(key) {
    if (!this.map.has(key)) return -1 ;
    const node = this.map.get(key) ;
    this._remove(node) ;
    this._addFront(node) ;             // move to front (most recent)
    return node.val ;
  }

  put(key, val) {
    if (this.map.has(key)) {
      this._remove(this.map.get(key)) ;
    } else if (this.map.size === this.capacity) {
      const lru = this.tail.prev ;     // evict least recently used
      this._remove(lru) ;
      this.map.delete(lru.key) ;
    }
    const node = new DoublyNode(val) ;
    node.key = key ;
    this._addFront(node) ;
    this.map.set(key, node) ;
  }
}