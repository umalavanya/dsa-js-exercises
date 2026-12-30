//----------------------------------------------------------------------------------------------
//-------------------------- Symbol Tables in JavaScript --------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. WHAT ARE SYMBOL TABLES =========================================

// A SYMBOL TABLE is a data structure that stores KEY–VALUE PAIRS and supports:
//   put(key, value)    — insert or update
//   get(key)           — retrieve value for key (or "not found")
//   delete(key)        — remove a key–value pair
//   contains(key)      — membership test
//   size()             — number of entries
//   keys() / values()  — iterate
//
// It is the fundamental "dictionary" or "associative array" abstraction — the
// backbone of compilers, interpreters, databases, caches, and nearly every
// programming language runtime.
//
// FORMAL DEFINITION:
//   A symbol table maps keys from a universe U to values in a set V.
//   Operations: put, get, delete, contains, size, isEmpty, keys, values.
//   A key is UNIQUE — put(k, v) replaces the previous value for k.
//
// DIFFERENT NAMES FOR THE SAME CONCEPT:
//   Symbol table   — compilers, interpreters
//   Dictionary     — Python, .NET, general CS
//   Map / HashMap  — Java, C++, JS
//   Associative array — PHP, general CS
//   Lookup table   — general CS
//   Index          — databases
//   Registry       — Windows, general systems
//   Environment    — interpreters, Lisp, JS
//
// WHY THE NAME "SYMBOL TABLE"?
//   In a compiler/interpreter, the source code contains IDENTIFIERS (variable names,
//   function names, class names) — these are SYMBOLS. The compiler maintains a
//   symbol table mapping each symbol to its ATTRIBUTES (type, scope, memory address,
//   value, etc.). This is the canonical use case, and the name carried over to the
//   general key–value abstraction.
//
// TWO FAMILIES OF IMPLEMENTATIONS:
//   1. ORDERED (comparison-based) — keys have a total order; supports min, max, range,
//      predecessor, successor, floor, ceiling, rank, select. Implemented as sorted arrays,
//      BSTs (AVL, Red-Black), B-trees, tries, skip lists.
//   2. UNORDERED (hash-based) — keys are hashed; supports only put/get/delete/contains.
//      O(1) average, but NO order. Implemented as hash tables (chaining, open addressing).
//
// KEY DISTINCTION:
//   - If you need RANGE / ORDER queries: use an ORDERED symbol table (BST, B-tree, trie).
//   - If you need ONLY exact match: use a HASH-BASED symbol table (hash map/set).
//   - Ordered symbol tables are O(log n) per op; hash tables are O(1) average.
//
// SYMBOL TABLES IN JAVASCRIPT:
//   - Object        — string/symbol keys, insertion-order-ish (integer keys sorted)
//   - Map           — any key type, preserves insertion order, O(1) average
//   - Set           — unique values, O(1) average
//   - WeakMap       — object keys only, garbage-collectable
//   - WeakSet       — object values only, garbage-collectable
//   - No built-in ordered symbol table (no sorted Map with range queries)
//
// NOTE: "Symbol" in JavaScript (ES6 Symbol type) is a DIFFERENT concept — it's a
//   unique primitive value used as a property key. "Symbol table" in this file means
//   the general key–value dictionary abstraction, NOT the JS Symbol type.


//============= 2. WHY ARE SYMBOL TABLES NECESSARY =========================================

// Symbol tables are the most ubiquitous data structure in software. Nearly every
// system-level operation is a symbol table lookup in disguise.
//
// 1.  COMPILERS / INTERPRETERS — resolve identifier names to types, scopes, addresses
// 2.  DATABASES               — index lookup (key -> row pointer), B-tree indexes
// 3.  CACHES                  — memoization, LRU caches (hash map + linked list)
// 4.  NETWORKING              — DNS resolution (hostname -> IP), routing tables
// 5.  OPERATING SYSTEMS       — file systems (path -> inode), process tables (PID -> PCB)
// 6.  LANGUAGE RUNTIMES       — JS objects, Python dicts, Java HashMaps, environment maps
// 7.  CONFIGURATION           — environment variables, config files (key -> value)
// 8.  INVERTED INDEXES        — search engines: term -> list of document IDs
// 9.  GIT                     — content-addressed store: SHA -> object
// 10. BLOCKCHAIN              — address -> balance, transaction hash -> block
// 11. MEMOIZATION / DP        — cache computed subproblem results
// 12. XML / JSON / DOM        — attribute maps, element property maps
// 13. GRAPH REPRESENTATIONS   — adjacency lists (node -> neighbors)
// 14. COUNTING / FREQUENCY    — character/word frequency maps
// 15. SPAM / DEDUPLICATION    — set of seen message hashes, blocklists
// 16. SESSION / USER STORES   — session ID -> user data
// 17. ROUTING                 — URL path -> handler (web frameworks)
// 18. SYMBOL RESOLUTION       — linker maps symbol names to addresses (ELF, PE)
// 19. VERSION CONTROL         — branch/tag name -> commit hash
// 20. CLOUD INFRASTRUCTURE    — resource ID -> metadata, DNS records
//
// Real-world examples:
//   - `const user = { name: "Alice", age: 30 }` — object is a symbol table
//   - `new Map([["a", 1], ["b", 2]])` — Map is a symbol table
//   - `process.env.PATH` — environment symbol table
//   - `document.getElementById("app")` — DOM lookup by ID
//   - `cache.set(url, response)` — HTTP cache symbol table
//   - `db.collection("users").find({ _id: 42 })` — database index symbol table
//   - `git cat-file -p <sha>` — git object store lookup
//   - `dns.lookup("example.com")` — DNS symbol table
//
// WITHOUT SYMBOL TABLES:
//   - Every lookup would require linear scan — O(n)
//   - Compilers couldn't resolve variable names efficiently
//   - Databases couldn't find rows in O(log n)
//   - Caches wouldn't exist as we know them
//   - JavaScript objects would be unusable


//============= 3. CLASSIFICATION OF SYMBOL TABLE IMPLEMENTATIONS =========================================

//---------------- 3.1 By Ordering -----------------
// UNORDERED (hash-based):
//   - Hash table (separate chaining)    — O(1) avg get/put/delete
//   - Hash table (open addressing)      — O(1) avg, cache-friendly
//   - Bloom filter (membership only)    — O(k), false positives possible
//   - Cuckoo hash table                 — O(1) WORST for get, O(1) avg for put
//   - Robin Hood hashing                — O(1) avg, better clustering behavior
//   - NO order queries (no range, min, max, predecessor, successor)
//
// ORDERED (comparison-based):
//   - Unsorted array / linked list      — O(n) get, O(1) put
//   - Sorted array                      — O(log n) get, O(n) put (shift)
//   - Binary search tree (BST)          — O(log n) avg, O(n) worst
//   - AVL tree                          — O(log n) guaranteed
//   - Red-Black tree                    — O(log n) guaranteed
//   - Splay tree                        — O(log n) amortized
//   - B-tree / B+ tree                  — O(log n) per op, high fan-out (disk)
//   - Skip list                         — O(log n) expected, simpler than balanced BST
//   - Trie (prefix tree)                — O(L) where L = key length; ordered lexicographically
//   - Fenwick tree (BIT)                — O(log n) for integer keys in range
//   - Supports min, max, floor, ceiling, rank, select, range queries

//---------------- 3.2 By Key Type -----------------
// STRING KEYS:     hash (Map/Object), trie, sorted array + binary search
// INTEGER KEYS:    hash, direct-address table (O(1)), Fenwick tree, balanced BST
// OBJECT KEYS:     Map (JS), WeakMap (object-only), hash by identity
// COMPOSITE KEYS:  serialized string, tuple, or custom hash
// GENERIC KEYS:    any hashable type (Map, hash table with custom hash)

//---------------- 3.3 By Memory Model -----------------
// IN-MEMORY:       hash table, BST, trie, skip list — O(n) space
// ON-DISK:         B-tree / B+ tree (databases, file systems) — high fan-out to minimize I/O
// DISTRIBUTED:     consistent hashing (DHT), sharded hash tables — O(1) per node
// STREAMING:       Bloom filter, count-min sketch — O(1) memory, approximate

//---------------- 3.4 By Concurrency -----------------
// SINGLE-THREADED:  standard hash table / BST
// CONCURRENT:       concurrent hash map (lock striping, CAS), concurrent skip list
// LOCK-FREE:        CAS-based hash table, Harris's lock-free linked list
// (JS is single-threaded — no concurrency concerns in the language itself,
//  but Node.js clusters / worker threads share nothing by default)

//---------------- 3.5 By Operation Complexity -----------------
// ALGORITHM           | GET (avg) | GET (worst) | PUT (avg) | PUT (worst) | DELETE | ORDER | SPACE
// --------------------|-----------|-------------|-----------|-------------|--------|-------|-------
// Unsorted array      | O(n)      | O(n)        | O(1)      | O(1)        | O(n)   | no    | O(n)
// Sorted array        | O(log n)  | O(log n)    | O(n)      | O(n)        | O(n)   | yes   | O(n)
// Linked list         | O(n)      | O(n)        | O(1)      | O(1)        | O(n)   | no    | O(n)
// Hash (chaining)     | O(1)      | O(n)        | O(1)      | O(n)        | O(1)   | no    | O(n)
// Hash (open addr.)   | O(1)      | O(n)        | O(1)      | O(n)        | O(1)   | no    | O(n)
// Bloom filter        | O(k)      | O(k)        | O(k)      | O(k)        | no     | no    | O(m)
// BST (plain)         | O(log n)  | O(n)        | O(log n)  | O(n)        | O(log n)| yes  | O(n)
// AVL tree            | O(log n)  | O(log n)    | O(log n)  | O(log n)    | O(log n)| yes  | O(n)
// Red-Black tree      | O(log n)  | O(log n)    | O(log n)  | O(log n)    | O(log n)| yes  | O(n)
// B-tree              | O(log n)  | O(log n)    | O(log n)  | O(log n)    | O(log n)| yes  | O(n)
// Skip list           | O(log n)  | O(n)*       | O(log n)  | O(n)*       | O(log n)| yes  | O(n)
// Trie                | O(L)      | O(L)        | O(L)      | O(L)        | O(L)   | yes   | O(nL)
// Fenwick (int keys)  | O(log n)  | O(log n)    | O(log n)  | O(log n)    | O(log n)| yes  | O(maxKey)
// Direct-address      | O(1)      | O(1)        | O(1)      | O(1)        | O(1)   | yes   | O(U)
//
// (* skip list worst case is probabilistic; with high probability O(log n))
//
// KEY OBSERVATIONS:
// - Hash tables win for EXACT-MATCH lookups: O(1) average
// - Balanced BSTs win for ORDERED operations: O(log n) guaranteed + order queries
// - Tries win for PREFIX / STRING operations: O(L) regardless of n
// - B-trees win for DISK: high fan-out minimizes disk reads (databases)
// - Bloom filters win for MEMORY: O(1) per key, approximate membership
// - Direct-address tables win when key universe is SMALL and INTEGER
// - Skip lists are simpler than balanced BSTs but probabilistic
// - Sorted arrays are great for STATIC data (build once, binary search many)
//   but terrible for dynamic data (O(n) insert/delete)
// - Fenwick trees are great for integer keys with order-statistic queries

//---------------- 3.6 Which Symbol Table Implementation to Use? -----------------
// - Default in JS:            Map (any keys, O(1) average, insertion order)
// - String keys, simple:      Object (O(1) average, but integer keys sorted)
// - Object keys, no leaks:    WeakMap (GC-friendly)
// - Need order + exact match: balanced BST (no JS built-in; use "sorted-btree" lib)
// - Need range queries:       B-tree / AVL / Red-Black / skip list
// - Need prefix search:       trie
// - Need min/max/floor/ceil:  ordered symbol table (BST, B-tree, skip list)
// - Disk-backed, huge data:   B-tree / B+ tree
// - Memory-constrained set:   Bloom filter (approximate)
// - Integer keys, small range: direct-address array
// - Static data, many queries: sorted array + binary search
// - Dynamic, many queries:    hash table (no order) or balanced BST (order)
// - Frequent insert/delete:   hash table (O(1) avg) or balanced BST (O(log n))
// - Caching with eviction:    LRU = hash map + doubly linked list
// - Concurrent access:        concurrent hash map (not needed in JS)
// - Order statistics (k-th):  order-statistics tree / Fenwick tree


//============= 4. UNSORTED ARRAY / LINKED LIST SYMBOL TABLE =========================================

// The simplest symbol table: store (key, value) pairs in an array or linked list.
// put:  O(1) — append
// get:  O(n) — linear scan
// delete: O(n) — find and remove
// PRACTICAL: only for tiny collections (< ~32 entries); useful as a teaching baseline.
//            JSON objects with few keys are effectively this.

class UnsortedArraySymbolTable {
  constructor() {
    this.entries = [] ;   // array of { key, value }
  }
  put(key, value) {
    for (const entry of this.entries) {
      if (entry.key === key) { entry.value = value ; return ; }   // update
    }
    this.entries.push({ key, value }) ;
  }
  get(key) {
    for (const entry of this.entries) {
      if (entry.key === key) return entry.value ;
    }
    return undefined ;
  }
  delete(key) {
    for (let i = 0; i < this.entries.length; i++) {
      if (this.entries[i].key === key) {
        this.entries.splice(i, 1) ;
        return true ;
      }
    }
    return false ;
  }
  contains(key) { return this.get(key) !== undefined ; }
  size() { return this.entries.length ; }
  isEmpty() { return this.entries.length === 0 ; }
  keys() { return this.entries.map(e => e.key) ; }
  values() { return this.entries.map(e => e.value) ; }
}
const ust = new UnsortedArraySymbolTable() ;
ust.put("alice", 30) ;
ust.put("bob", 25) ;
console.log(ust.get("alice")) ;  // 30
console.log(ust.delete("bob")) ; // true
console.log(ust.size()) ;        // 1


//============= 5. SORTED ARRAY SYMBOL TABLE =========================================

// Store (key, value) pairs sorted by key.
// get:    O(log n) — binary search
// put:    O(n) — find insertion point (binary search) + shift elements
// delete: O(n) — find + shift elements
// PRACTICAL: excellent for STATIC or READ-HEAVY data (build once, query many).
//            Bad for dynamic data with frequent inserts.
//            Supports ORDERED operations: min, max, floor, ceiling, range, rank, select.
//            This is the "indexed array" model used by databases for small tables.

class SortedArraySymbolTable {
  constructor() {
    this.keys = [] ;     // sorted keys
    this.values = [] ;   // parallel values array
  }
  _binarySearch(key) {
    let lo = 0, hi = this.keys.length - 1 ;
    while (lo <= hi) {
      const mid = lo + ((hi - lo) >> 1) ;
      if (this.keys[mid] === key) return mid ;
      if (this.keys[mid] < key) lo = mid + 1 ;
      else hi = mid - 1 ;
    }
    return -1 ;   // not found; insertion point is lo
  }
  _lowerBound(key) {
    let lo = 0, hi = this.keys.length ;
    while (lo < hi) {
      const mid = lo + ((hi - lo) >> 1) ;
      if (this.keys[mid] < key) lo = mid + 1 ;
      else hi = mid ;
    }
    return lo ;
  }
  put(key, value) {
    const idx = this._binarySearch(key) ;
    if (idx !== -1) { this.values[idx] = value ; return ; }
    const pos = this._lowerBound(key) ;
    this.keys.splice(pos, 0, key) ;     // O(n)
    this.values.splice(pos, 0, value) ;
  }
  get(key) {
    const idx = this._binarySearch(key) ;
    return idx !== -1 ? this.values[idx] : undefined ;
  }
  delete(key) {
    const idx = this._binarySearch(key) ;
    if (idx === -1) return false ;
    this.keys.splice(idx, 1) ;
    this.values.splice(idx, 1) ;
    return true ;
  }
  contains(key) { return this._binarySearch(key) !== -1 ; }
  size() { return this.keys.length ; }
  isEmpty() { return this.keys.length === 0 ; }
  // ORDERED operations
  min() { return this.keys.length ? { key: this.keys[0], value: this.values[0] } : undefined ; }
  max() {
    const n = this.keys.length ;
    return n ? { key: this.keys[n - 1], value: this.values[n - 1] } : undefined ;
  }
  floor(key) {   // largest key <= given key
    const idx = this._lowerBound(key) ;
    if (idx < this.keys.length && this.keys[idx] === key) return { key, value: this.values[idx] } ;
    return idx > 0 ? { key: this.keys[idx - 1], value: this.values[idx - 1] } : undefined ;
  }
  ceiling(key) {   // smallest key >= given key
    const idx = this._lowerBound(key) ;
    return idx < this.keys.length ? { key: this.keys[idx], value: this.values[idx] } : undefined ;
  }
  range(lo, hi) {   // all keys in [lo, hi]
    const start = this._lowerBound(lo) ;
    const end = this._lowerBound(hi + 1) ;   // assumes numeric keys; for strings use upperBound
    const result = [] ;
    for (let i = start; i < end; i++) result.push({ key: this.keys[i], value: this.values[i] }) ;
    return result ;
  }
  keysInOrder() { return [...this.keys] ; }
}
const sast = new SortedArraySymbolTable() ;
sast.put("alice", 30) ;
sast.put("bob", 25) ;
sast.put("carol", 35) ;
console.log(sast.get("bob")) ;        // 25
console.log(sast.min()) ;             // { key: "alice", value: 30 }
console.log(sast.max()) ;             // { key: "carol", value: 35 }
console.log(sast.keysInOrder()) ;     // ["alice", "bob", "carol"]
console.log(sast.range("alice", "bob")) ;  // [{alice,30},{bob,25}]


//============= 6. HASH TABLE SYMBOL TABLE =========================================

// Hash tables map keys to array indices via a hash function.
// get/put/delete: O(1) average, O(n) worst (all keys collide)
// NO ORDER: no min, max, floor, ceiling, range, rank, select.
// PRACTICAL: the default symbol table for exact-match lookups.
//            Most languages' built-in Map/Dict/HashMap is this.
//
// TWO COLLISION RESOLUTION STRATEGIES:
//   SEPARATE CHAINING — each bucket holds a linked list (or array) of entries.
//                       Simple; load factor can exceed 1; resize/rehash at α ≈ 0.75–1.
//   OPEN ADDRESSING   — probe for next free slot (linear, quadratic, double hashing).
//                       Cache-friendly; α must be < 1; resize at α ≈ 0.5–0.7.

//---------------- 6.1 Hash Table with Separate Chaining -----------------
class ChainingHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.buckets = Array.from({ length: capacity }, () => []) ;
  }
  _hash(key) {
    // Simple polynomial string hash (demo; real impls use SipHash/MurmurHash)
    const s = String(key) ;
    let h = 0 ;
    for (let i = 0; i < s.length; i++) {
      h = (h * 31 + s.charCodeAt(i)) >>> 0 ;
    }
    return h % this.capacity ;
  }
  put(key, value) {
    const idx = this._hash(key) ;
    const bucket = this.buckets[idx] ;
    for (const entry of bucket) {
      if (entry.key === key) { entry.value = value ; return ; }
    }
    bucket.push({ key, value }) ;
    this.size++ ;
    if (this.size / this.capacity > 0.75) this._resize() ;
  }
  get(key) {
    const bucket = this.buckets[this._hash(key)] ;
    for (const entry of bucket) {
      if (entry.key === key) return entry.value ;
    }
    return undefined ;
  }
  delete(key) {
    const bucket = this.buckets[this._hash(key)] ;
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1) ;
        this.size-- ;
        return true ;
      }
    }
    return false ;
  }
  contains(key) { return this.get(key) !== undefined ; }
  sizeOf() { return this.size ; }
  isEmpty() { return this.size === 0 ; }
  _resize() {
    const old = this.buckets ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.buckets = Array.from({ length: this.capacity }, () => []) ;
    for (const bucket of old) {
      for (const entry of bucket) this.put(entry.key, entry.value) ;
    }
  }
  *[Symbol.iterator]() {   // iterate all entries
    for (const bucket of this.buckets) {
      for (const entry of bucket) yield entry ;
    }
  }
}
const cht = new ChainingHashTable() ;
cht.put("alice", 30) ;
cht.put("bob", 25) ;
console.log(cht.get("alice")) ;  // 30
console.log(cht.delete("bob")) ; // true
console.log(cht.sizeOf()) ;      // 1

//---------------- 6.2 Hash Table with Open Addressing (Linear Probing) -----------------
class OpenAddressingHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.keys = new Array(capacity).fill(null) ;
    this.values = new Array(capacity).fill(null) ;
    this.DELETED = Symbol("deleted") ;
  }
  _hash(key) {
    const s = String(key) ;
    let h = 0 ;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  put(key, value) {
    if (this.size / this.capacity > 0.6) this._resize() ;
    let idx = this._hash(key) ;
    while (this.keys[idx] !== null && this.keys[idx] !== this.DELETED && this.keys[idx] !== key) {
      idx = (idx + 1) % this.capacity ;     // linear probe
    }
    if (this.keys[idx] === null || this.keys[idx] === this.DELETED) this.size++ ;
    this.keys[idx] = key ;
    this.values[idx] = value ;
  }
  get(key) {
    let idx = this._hash(key) ;
    while (this.keys[idx] !== null) {
      if (this.keys[idx] === key) return this.values[idx] ;
      idx = (idx + 1) % this.capacity ;
    }
    return undefined ;
  }
  delete(key) {
    let idx = this._hash(key) ;
    while (this.keys[idx] !== null) {
      if (this.keys[idx] === key) {
        this.keys[idx] = this.DELETED ;     // tombstone
        this.values[idx] = null ;
        this.size-- ;
        return true ;
      }
      idx = (idx + 1) % this.capacity ;
    }
    return false ;
  }
  _resize() {
    const oldK = this.keys, oldV = this.values ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.keys = new Array(this.capacity).fill(null) ;
    this.values = new Array(this.capacity).fill(null) ;
    for (let i = 0; i < oldK.length; i++) {
      if (oldK[i] !== null && oldK[i] !== this.DELETED) this.put(oldK[i], oldV[i]) ;
    }
  }
}
const oaht = new OpenAddressingHashTable() ;
oaht.put("alice", 30) ;
oaht.put("bob", 25) ;
console.log(oaht.get("alice")) ;  // 30

//---------------- 6.3 Hash Function Notes -----------------
// A GOOD HASH FUNCTION: deterministic, fast O(1), uniform distribution,
//   consistent with equality (a === b => hash(a) === hash(b)).
//
// COMMON HASH FUNCTIONS:
//   Integer:     key % tableSize (prime table size), or mix(key) % tableSize
//   String:      polynomial rolling hash (h = h*31 + c), djb2, FNV-1a, MurmurHash3,
//                SipHash (DoS-resistant, used by V8 for strings in Map/Set)
//   Object:      identity hash (V8 stores a hidden random hash on objects)
//   Composite:   combine hashes of components (e.g., h = h1 * 31 + h2)
//
// HASHING PITFALLS:
//   - Worst case O(n): adversarial keys all collide (hash flooding / DoS)
//     -> V8 uses randomized hashing (SipHash-like) for strings to prevent this
//   - No order: cannot do range/predecessor/successor queries
//   - Mutable keys: changing a key's hash after insertion makes it unreachable
//   - Memory overhead: ~1.5–2× a plain array
//   - Poor hash (e.g., key % 10 for multiples of 10) -> all in one bucket


//============= 7. BINARY SEARCH TREE SYMBOL TABLE =========================================

// A BST is an ORDERED symbol table: left subtree < node < right subtree.
// get/put/delete: O(log n) average (balanced), O(n) worst (degenerate — sorted input).
// Supports ORDERED operations: min, max, floor, ceiling, rank, select, range.
// PRACTICAL: the basis for ordered symbol tables; must be BALANCED (AVL, Red-Black)
//            for guaranteed O(log n). Plain BST degrades to O(n) on sorted input.

class BSTNode {
  constructor(key, value) {
    this.key = key ;
    this.value = value ;
    this.left = null ;
    this.right = null ;
    this.size = 1 ;   // subtree size — for rank/select (optional)
  }
}

class BSTSymbolTable {
  constructor() {
    this.root = null ;
  }
  _size(node) { return node ? node.size : 0 ; }
  _updateSize(node) { node.size = 1 + this._size(node.left) + this._size(node.right) ; }

  put(key, value) {
    this.root = this._put(this.root, key, value) ;
  }
  _put(node, key, value) {
    if (!node) return new BSTNode(key, value) ;
    if (key < node.key) node.left = this._put(node.left, key, value) ;
    else if (key > node.key) node.right = this._put(node.right, key, value) ;
    else node.value = value ;   // update
    this._updateSize(node) ;
    return node ;
  }
  get(key) {
    let node = this.root ;
    while (node) {
      if (key < node.key) node = node.left ;
      else if (key > node.key) node = node.right ;
      else return node.value ;
    }
    return undefined ;
  }
  delete(key) {
    this.root = this._delete(this.root, key) ;
  }
  _delete(node, key) {
    if (!node) return null ;
    if (key < node.key) node.left = this._delete(node.left, key) ;
    else if (key > node.key) node.right = this._delete(node.right, key) ;
    else {
      // found node — remove it
      if (!node.left) return node.right ;
      if (!node.right) return node.left ;
      // two children — replace with successor (min of right subtree)
      const succ = this._minNode(node.right) ;
      node.key = succ.key ;
      node.value = succ.value ;
      node.right = this._deleteMin(node.right) ;
    }
    this._updateSize(node) ;
    return node ;
  }
  _minNode(node) { while (node.left) node = node.left ; return node ; }
  _deleteMin(node) {
    if (!node.left) return node.right ;
    node.left = this._deleteMin(node.left) ;
    this._updateSize(node) ;
    return node ;
  }
  contains(key) { return this.get(key) !== undefined ; }
  size() { return this._size(this.root) ; }
  isEmpty() { return this.root === null ; }

  // ORDERED operations
  min() { return this.root ? this._minNode(this.root).key : undefined ; }
  max() {
    if (!this.root) return undefined ;
    let node = this.root ;
    while (node.right) node = node.right ;
    return node.key ;
  }
  floor(key) {   // largest key <= given
    let node = this.root, best = undefined ;
    while (node) {
      if (node.key === key) return node.key ;
      if (node.key < key) { best = node.key ; node = node.right ; }
      else node = node.left ;
    }
    return best ;
  }
  ceiling(key) {   // smallest key >= given
    let node = this.root, best = undefined ;
    while (node) {
      if (node.key === key) return node.key ;
      if (node.key > key) { best = node.key ; node = node.left ; }
      else node = node.right ;
    }
    return best ;
  }
  // rank(key): number of keys < key — O(log n) if balanced
  rank(key) { return this._rank(this.root, key) ; }
  _rank(node, key) {
    if (!node) return 0 ;
    if (key < node.key) return this._rank(node.left, key) ;
    if (key > node.key) return 1 + this._size(node.left) + this._rank(node.right, key) ;
    return this._size(node.left) ;
  }
  // select(k): k-th smallest key (0-indexed) — O(log n) if balanced
  select(k) {
    let node = this.root ;
    while (node) {
      const leftSize = this._size(node.left) ;
      if (k < leftSize) node = node.left ;
      else if (k > leftSize) { k -= leftSize + 1 ; node = node.right ; }
      else return node.key ;
    }
    return undefined ;
  }
  // range(lo, hi): all keys in [lo, hi] — O(log n + k) where k = result size
  range(lo, hi) {
    const result = [] ;
    this._range(this.root, lo, hi, result) ;
    return result ;
  }
  _range(node, lo, hi, result) {
    if (!node) return ;
    if (node.key > lo) this._range(node.left, lo, hi, result) ;
    if (node.key >= lo && node.key <= hi) result.push(node.key) ;
    if (node.key < hi) this._range(node.right, lo, hi, result) ;
  }
  keysInOrder() {
    const result = [] ;
    this._inorder(this.root, result) ;
    return result ;
  }
  _inorder(node, result) {
    if (!node) return ;
    this._inorder(node.left, result) ;
    result.push(node.key) ;
    this._inorder(node.right, result) ;
  }
}
const bst = new BSTSymbolTable() ;
["carol", "alice", "bob", "dave"].forEach((k, i) => bst.put(k, i)) ;
console.log(bst.get("bob")) ;           // 2
console.log(bst.min()) ;                // "alice"
console.log(bst.max()) ;                // "dave"
console.log(bst.floor("bb")) ;          // "bob" (or "alice"? — depends: "bb" > "bob"?)
console.log(bst.ceiling("bb")) ;        // "carol"
console.log(bst.rank("carol")) ;        // 2 (alice, bob < carol)
console.log(bst.select(1)) ;            // "bob" (2nd smallest)
console.log(bst.keysInOrder()) ;        // ["alice", "bob", "carol", "dave"]
console.log(bst.range("bob", "dave")) ; // ["bob", "carol", "dave"]

// NOTE: Plain BST degrades to O(n) on sorted input (degenerate to linked list).
//       For guaranteed O(log n), use a SELF-BALANCING BST (AVL / Red-Black).
//       See the Sorting file for AVL rotation code — it applies here verbatim.


//============= 8. BALANCED BST SYMBOL TABLE (AVL) =========================================

// An AVL tree is a self-balancing BST: after every insert/delete, rotations restore
// the height-balanced invariant |height(left) - height(right)| <= 1.
// get/put/delete: O(log n) GUARANTEED (no worst-case O(n)).
// Supports all ordered operations: min, max, floor, ceiling, rank, select, range.
// PRACTICAL: the standard ordered symbol table when you need guarantees.
//            Red-Black trees (Java TreeMap, C++ std::map) are similar with slightly
//            different trade-offs (fewer rotations, slightly taller trees).
//            In JS, use a library (e.g., "sorted-btree") — implementing AVL is
//            tedious but instructive.

class AVLNode {
  constructor(key, value) {
    this.key = key ;
    this.value = value ;
    this.left = null ;
    this.right = null ;
    this.height = 1 ;
    this.size = 1 ;
  }
}
class AVLSymbolTable {
  constructor() { this.root = null ; }
  _height(n) { return n ? n.height : 0 ; }
  _size(n) { return n ? n.size : 0 ; }
  _update(n) {
    n.height = 1 + Math.max(this._height(n.left), this._height(n.right)) ;
    n.size = 1 + this._size(n.left) + this._size(n.right) ;
  }
  _balanceFactor(n) { return this._height(n.left) - this._height(n.right) ; }
  _rotateRight(y) {
    const x = y.left ;
    y.left = x.right ;
    x.right = y ;
    this._update(y) ;
    this._update(x) ;
    return x ;
  }
  _rotateLeft(x) {
    const y = x.right ;
    x.right = y.left ;
    y.left = x ;
    this._update(x) ;
    this._update(y) ;
    return y ;
  }
  _rebalance(n) {
    this._update(n) ;
    const bf = this._balanceFactor(n) ;
    if (bf > 1) {
      if (this._balanceFactor(n.left) < 0) n.left = this._rotateLeft(n.left) ;
      return this._rotateRight(n) ;
    }
    if (bf < -1) {
      if (this._balanceFactor(n.right) > 0) n.right = this._rotateRight(n.right) ;
      return this._rotateLeft(n) ;
    }
    return n ;
  }
  put(key, value) { this.root = this._put(this.root, key, value) ; }
  _put(node, key, value) {
    if (!node) return new AVLNode(key, value) ;
    if (key < node.key) node.left = this._put(node.left, key, value) ;
    else if (key > node.key) node.right = this._put(node.right, key, value) ;
    else { node.value = value ; return node ; }
    return this._rebalance(node) ;
  }
  get(key) {
    let node = this.root ;
    while (node) {
      if (key < node.key) node = node.left ;
      else if (key > node.key) node = node.right ;
      else return node.value ;
    }
    return undefined ;
  }
  delete(key) { this.root = this._delete(this.root, key) ; }
  _delete(node, key) {
    if (!node) return null ;
    if (key < node.key) node.left = this._delete(node.left, key) ;
    else if (key > node.key) node.right = this._delete(node.right, key) ;
    else {
      if (!node.left || !node.right) return node.left || node.right ;
      const succ = this._minNode(node.right) ;
      node.key = succ.key ;
      node.value = succ.value ;
      node.right = this._deleteMin(node.right) ;
    }
    return this._rebalance(node) ;
  }
  _minNode(node) { while (node.left) node = node.left ; return node ; }
  _deleteMin(node) {
    if (!node.left) return node.right ;
    node.left = this._deleteMin(node.left) ;
    return this._rebalance(node) ;
  }
  contains(key) { return this.get(key) !== undefined ; }
  size() { return this._size(this.root) ; }
  min() { return this.root ? this._minNode(this.root).key : undefined ; }
  max() {
    if (!this.root) return undefined ;
    let node = this.root ;
    while (node.right) node = node.right ;
    return node.key ;
  }
  rank(key) { return this._rank(this.root, key) ; }
  _rank(node, key) {
    if (!node) return 0 ;
    if (key < node.key) return this._rank(node.left, key) ;
    if (key > node.key) return 1 + this._size(node.left) + this._rank(node.right, key) ;
    return this._size(node.left) ;
  }
  select(k) {
    let node = this.root ;
    while (node) {
      const ls = this._size(node.left) ;
      if (k < ls) node = node.left ;
      else if (k > ls) { k -= ls + 1 ; node = node.right ; }
      else return node.key ;
    }
    return undefined ;
  }
  keysInOrder() {
    const result = [] ;
    this._inorder(this.root, result) ;
    return result ;
  }
  _inorder(node, result) {
    if (!node) return ;
    this._inorder(node.left, result) ;
    result.push(node.key) ;
    this._inorder(node.right, result) ;
  }
}
const avl = new AVLSymbolTable() ;
["carol", "alice", "bob", "dave"].forEach((k, i) => avl.put(k, i)) ;
console.log(avl.get("bob")) ;          // 2
console.log(avl.min()) ;               // "alice"
console.log(avl.max()) ;               // "dave"
console.log(avl.rank("carol")) ;       // 2
console.log(avl.select(1)) ;           // "bob"
console.log(avl.keysInOrder()) ;       // ["alice", "bob", "carol", "dave"]


//============= 9. SKIP LIST SYMBOL TABLE =========================================

// A skip list is a probabilistic ordered symbol table — a hierarchy of sorted linked
// lists where each level skips more elements. Simpler to implement than balanced BSTs
// and gives O(log n) EXPECTED time for get/put/delete.
// get/put/delete: O(log n) expected (with high probability)
// Supports ORDERED operations: min, max, floor, ceiling, range.
// PRACTICAL: Java's ConcurrentSkipListMap, Redis sorted sets (zset), LevelDB memtable.
//            Great when you want a simpler-than-AVL ordered map.
//            Probabilistic — worst case O(n) but exponentially unlikely.

class SkipListNode {
  constructor(key, value, level) {
    this.key = key ;
    this.value = value ;
    this.forward = new Array(level + 1).fill(null) ;
  }
}
class SkipListSymbolTable {
  constructor(maxLevel = 16, probability = 0.5) {
    this.maxLevel = maxLevel ;
    this.probability = probability ;
    this.level = 0 ;
    this.header = new SkipListNode(-Infinity, null, maxLevel) ;
  }
  _randomLevel() {
    let level = 0 ;
    while (Math.random() < this.probability && level < this.maxLevel) level++ ;
    return level ;
  }
  put(key, value) {
    const update = new Array(this.maxLevel + 1).fill(null) ;
    let current = this.header ;
    for (let i = this.level; i >= 0; i--) {
      while (current.forward[i] && current.forward[i].key < key) {
        current = current.forward[i] ;
      }
      update[i] = current ;
    }
    current = current.forward[0] ;
    if (current && current.key === key) { current.value = value ; return ; }
    const newLevel = this._randomLevel() ;
    if (newLevel > this.level) {
      for (let i = this.level + 1; i <= newLevel; i++) update[i] = this.header ;
      this.level = newLevel ;
    }
    const newNode = new SkipListNode(key, value, newLevel) ;
    for (let i = 0; i <= newLevel; i++) {
      newNode.forward[i] = update[i].forward[i] ;
      update[i].forward[i] = newNode ;
    }
  }
  get(key) {
    let current = this.header ;
    for (let i = this.level; i >= 0; i--) {
      while (current.forward[i] && current.forward[i].key < key) {
        current = current.forward[i] ;
      }
    }
    current = current.forward[0] ;
    if (current && current.key === key) return current.value ;
    return undefined ;
  }
  delete(key) {
    const update = new Array(this.maxLevel + 1).fill(null) ;
    let current = this.header ;
    for (let i = this.level; i >= 0; i--) {
      while (current.forward[i] && current.forward[i].key < key) {
        current = current.forward[i] ;
      }
      update[i] = current ;
    }
    current = current.forward[0] ;
    if (!current || current.key !== key) return false ;
    for (let i = 0; i <= this.level; i++) {
      if (update[i].forward[i] === current) update[i].forward[i] = current.forward[i] ;
    }
    while (this.level > 0 && !this.header.forward[this.level]) this.level-- ;
    return true ;
  }
  contains(key) { return this.get(key) !== undefined ; }
  keysInOrder() {
    const result = [] ;
    let node = this.header.forward[0] ;
    while (node) { result.push(node.key) ; node = node.forward[0] ; }
    return result ;
  }
  min() { return this.header.forward[0] ? this.header.forward[0].key : undefined ; }
}
const sl = new SkipListSymbolTable() ;
["carol", "alice", "bob", "dave"].forEach((k, i) => sl.put(k, i)) ;
console.log(sl.get("bob")) ;          // 2
console.log(sl.keysInOrder()) ;       // ["alice", "bob", "carol", "dave"]
console.log(sl.delete("bob")) ;       // true
console.log(sl.keysInOrder()) ;       // ["alice", "carol", "dave"]


//============= 10. TRIE (PREFIX TREE) SYMBOL TABLE =========================================

// A trie (prefix tree) stores STRING keys by their CHARACTERS along tree paths.
// get/put/delete: O(L) where L = key length — INDEPENDENT of the number of keys!
// Supports PREFIX operations: find all keys with a given prefix (autocomplete),
//   longest common prefix, lexicographic order.
// PRACTICAL: autocomplete, spell check, IP routing (longest prefix match),
//            T9 predictive text, dictionary search.
// SPACE: O(total characters across all keys) — can be large for long keys.
//        Compressed tries (radix trees / Patricia tries) reduce space.

class TrieNode {
  constructor() {
    this.children = new Map() ;   // char -> TrieNode
    this.value = undefined ;      // non-undefined if this node ends a key
    this.isEnd = false ;
  }
}
class TrieSymbolTable {
  constructor() { this.root = new TrieNode() ; }
  put(key, value) {
    let node = this.root ;
    for (const ch of key) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode()) ;
      node = node.children.get(ch) ;
    }
    node.value = value ;
    node.isEnd = true ;
  }
  get(key) {
    let node = this.root ;
    for (const ch of key) {
      if (!node.children.has(ch)) return undefined ;
      node = node.children.get(ch) ;
    }
    return node.isEnd ? node.value : undefined ;
  }
  delete(key) {
    // Find path, then recursively prune empty nodes
    const path = [] ;
    let node = this.root ;
    for (const ch of key) {
      if (!node.children.has(ch)) return false ;
      path.push([node, ch]) ;
      node = node.children.get(ch) ;
    }
    if (!node.isEnd) return false ;
    node.isEnd = false ;
    node.value = undefined ;
    // Prune empty nodes bottom-up
    for (let i = path.length - 1; i >= 0; i--) {
      const [parent, ch] = path[i] ;
      const child = parent.children.get(ch) ;
      if (child.children.size === 0 && !child.isEnd) parent.children.delete(ch) ;
      else break ;
    }
    return true ;
  }
  contains(key) { return this.get(key) !== undefined ; }
  // PREFIX SEARCH — all keys starting with prefix
  searchPrefix(prefix) {
    let node = this.root ;
    for (const ch of prefix) {
      if (!node.children.has(ch)) return [] ;
      node = node.children.get(ch) ;
    }
    const result = [] ;
    this._collect(node, prefix, result) ;
    return result ;
  }
  _collect(node, prefix, result) {
    if (node.isEnd) result.push(prefix) ;
    for (const [ch, child] of node.children) {
      this._collect(child, prefix + ch, result) ;
    }
  }
  // All keys in lexicographic (sorted) order
  keysInOrder() {
    const result = [] ;
    this._collect(this.root, "", result) ;
    return result ;
  }
  // Longest common prefix of all keys
  longestCommonPrefix() {
    let node = this.root, prefix = "" ;
    while (node.children.size === 1 && !node.isEnd) {
      const [ch, child] = node.children.entries().next().value ;
      prefix += ch ;
      node = child ;
    }
    return prefix ;
  }
}
const trie = new TrieSymbolTable() ;
trie.put("apple", 1) ;
trie.put("app", 2) ;
trie.put("apricot", 3) ;
trie.put("banana", 4) ;
console.log(trie.get("app")) ;              // 2
console.log(trie.searchPrefix("ap")) ;      // ["app", "apple", "apricot"]
console.log(trie.keysInOrder()) ;           // ["app", "apple", "apricot", "banana"]
console.log(trie.longestCommonPrefix()) ;   // "" (apple/apricot/banana share none)
console.log(trie.delete("app")) ;           // true
console.log(trie.get("app")) ;              // undefined


//============= 11. JAVASCRIPT BUILT-IN SYMBOL TABLES =========================================

// JavaScript provides several built-in symbol table implementations:
//
// OBJECT — the original JS symbol table:
//   - Keys are STRINGS or SYMBOLS (numbers coerced to strings)
//   - Integer-like keys are iterated in ASCENDING NUMERIC order
//   - String keys are iterated in INSERTION order
//   - Prototype chain: inherited properties are visible via `in` and `for...in`
//   - O(1) average get/set/delete (V8 uses hidden classes / hash)
//   - Use Object.create(null) to avoid prototype pollution (no __proto__)
//
// MAP — ES6, a proper hash map:
//   - Any key type (objects, functions, NaN, etc.) — compared by SameValueZero
//   - Preserves INSERTION order (guaranteed by spec)
//   - O(1) average get/set/has/delete
//   - size property, iterable, forEach
//   - V8 uses SipHash-like hashing for strings (DoS-resistant)
//   - Preferred over Object for dynamic key-value stores
//
// SET — ES6, a unique-value collection:
//   - O(1) average has/add/delete
//   - Preserves insertion order
//
// WEAKMAP — ES6, object-keyed map with weak references:
//   - Keys MUST be objects (primitives throw)
//   - Entries are garbage-collected when key is unreachable
//   - NOT iterable (no size, no keys, no forEach)
//   - Use for attaching metadata to objects without memory leaks
//
// WEAKSET — ES6, weak object set:
//   - Values must be objects
//   - NOT iterable
//   - Use for tracking objects without preventing GC

//---------------- 11.1 Object as Symbol Table -----------------
const obj = {} ;
obj.alice = 30 ;
obj["bob"] = 25 ;
console.log(obj.alice) ;              // 30
console.log("bob" in obj) ;           // true
console.log(Object.keys(obj)) ;       // ["alice", "bob"]
console.log(Object.entries(obj)) ;    // [["alice",30],["bob",25]]
delete obj.alice ;

// Integer-like keys are SORTED — a subtle gotcha
const intKeys = { 10: "a", 2: "b", 1: "c" } ;
console.log(Object.keys(intKeys)) ;   // ["1", "2", "10"]  (numeric order!)

// Prototype pollution — use Object.create(null) for a clean map
const clean = Object.create(null) ;
clean.toString = "oops" ;             // no inherited toString to collide with
// (whereas on `{}`, `toString` is inherited and would shadow/conflict)

//---------------- 11.2 Map as Symbol Table -----------------
const map = new Map() ;
map.set("alice", 30) ;
map.set("bob", 25) ;
map.set(42, "answer") ;               // non-string key!
console.log(map.get("alice")) ;       // 30
console.log(map.get(42)) ;            // "answer"
console.log(map.has("carol")) ;       // false
console.log(map.size) ;               // 3
console.log([...map.keys()]) ;        // ["alice", "bob", 42] (insertion order)
console.log([...map.values()]) ;      // [30, 25, "answer"]
console.log([...map.entries()]) ;     // [["alice",30],["bob",25],[42,"answer"]]
map.delete("bob") ;
map.forEach((v, k) => console.log(k, v)) ;

// Map key equality — SameValueZero (NaN equals NaN, -0 equals +0)
map.set(NaN, "nan") ;
console.log(map.get(NaN)) ;           // "nan"  (unlike ===)
map.set({}, "obj1") ;
map.set({}, "obj2") ;                 // distinct objects — two entries
console.log(map.size) ;               // 5

//---------------- 11.3 Set as Symbol Table (set-only) -----------------
const set = new Set([1, 2, 2, 3]) ;
console.log(set.has(2)) ;             // true
console.log(set.size) ;               // 3
set.add(4) ;
set.delete(1) ;
console.log([...set]) ;               // [2, 3, 4]

//---------------- 11.4 WeakMap / WeakSet -----------------
const wm = new WeakMap() ;
const keyObj = { id: 1 } ;
wm.set(keyObj, "metadata") ;
console.log(wm.get(keyObj)) ;         // "metadata"
// When keyObj is no longer referenced elsewhere, the entry is GC'd automatically.
// wm.size, wm.keys(), wm.forEach() are NOT available (weak references).

const ws = new WeakSet() ;
ws.add(keyObj) ;
console.log(ws.has(keyObj)) ;         // true
// Not iterable, no size.

//---------------- 11.5 Built-in Comparison Summary -----------------
// FEATURE              | Object           | Map              | Set      | WeakMap
// ---------------------|------------------|------------------|----------|-----------
// Key types            | string/symbol    | ANY              | values   | objects only
// Key equality         | === (string)     | SameValueZero    | SVZ      | identity
// Insertion order      | integers sorted  | YES (guaranteed) | YES      | N/A
// Size                 | Object.keys()    | .size            | .size    | N/A
// Iterable             | for...in (incl.) | YES              | YES      | NO
// get/set/delete       | O(1) avg         | O(1) avg         | O(1) avg | O(1) avg
// GC-friendly          | no               | no               | no       | YES
// Prototype pollution  | yes (use null)   | no               | no       | no
// Keys coerced         | numbers -> string| no coercion      | no       | no
//
// RECOMMENDATION: use Map for dynamic key-value stores, Object for fixed-shape
// records (with known string keys), Set for membership, WeakMap for per-object
// metadata that should not leak memory.

//---------------- 11.6 Object vs Map: When to Use Which -----------------
// USE OBJECT:
//   - Fixed schema with known string keys: { name, age, email }
//   - JSON serialization (JSON.parse/stringify work natively)
//   - Property access via dot notation: user.name
//   - Struct-like records (most code)
//   - Performance: V8 optimizes object property access via hidden classes
//
// USE MAP:
//   - Dynamic keys (keys added/removed at runtime)
//   - Non-string keys (objects, numbers, symbols, functions)
//   - Need guaranteed insertion order
//   - Need size without counting
//   - Frequent delete operations (Object delete deoptimizes hidden classes)
//   - Key-value cache / memoization / registry
//   - Any key-value store where keys are not known ahead of time
//
// USE SET:
//   - Membership tests (has x been seen?)
//   - Deduplication: new Set(arr)
//   - Tracking visited nodes in graph traversal
//   - Any collection of unique values
//
// USE WEAKMAP:
//   - Attaching private metadata to objects (e.g., internal state, cache)
//   - Avoiding memory leaks when the key object is discarded
//   - Per-object caches where the object's lifetime dictates the cache lifetime


//============= 12. ORDERED SYMBOL TABLE OPERATIONS (RANK, SELECT, RANGE) =========================================

// An ORDERED symbol table supports all standard operations PLUS:
//   - min()      — smallest key
//   - max()      — largest key
//   - floor(k)   — largest key <= k
//   - ceiling(k) — smallest key >= k
//   - rank(k)    — number of keys < k  (0-indexed "position")
//   - select(r)  — key at rank r  (k-th smallest)
//   - range(lo, hi) — all keys in [lo, hi]
//   - keysInOrder() — all keys sorted
//   - deleteMin() / deleteMax()
//
// These operations are IMPOSSIBLE in a hash table — you need an ordered structure
// (BST, B-tree, skip list, trie, sorted array).
//
// RANK/SELECT are the foundation of ORDER-STATISTICS TREES — used for:
//   - k-th smallest in dynamic sets
//   - "how many elements are less than x?"
//   - percentiles / quartiles in dynamic data
//   - weighted sampling
//
// A BST augmented with SUBTREE SIZES supports rank/select in O(log n).
// A Fenwick tree (BIT) supports rank/select for integer keys in O(log n).

// All of these are implemented in the BST / AVL / SkipList / Trie classes above.
// Here's a quick usage tour with the AVL tree:

const ost = new AVLSymbolTable() ;
[50, 30, 70, 20, 40, 60, 80].forEach(k => ost.put(k, k * 10)) ;
console.log(ost.min()) ;           // 20
console.log(ost.max()) ;           // 80
console.log(ost.rank(50)) ;        // 3  (20, 30, 40 are < 50)
console.log(ost.select(3)) ;       // 50 (4th smallest, 0-indexed)
console.log(ost.keysInOrder()) ;   // [20, 30, 40, 50, 60, 70, 80]

// floor / ceiling on a BST (from the BSTSymbolTable class)
const ost2 = new BSTSymbolTable() ;
[50, 30, 70, 20, 40, 60, 80].forEach(k => ost2.put(k, k)) ;
console.log(ost2.floor(45)) ;      // 40
console.log(ost2.ceiling(45)) ;    // 50
console.log(ost2.range(30, 70)) ;  // [30, 40, 50, 60, 70]


//============= 13. COMPARISON OF SYMBOL TABLE IMPLEMENTATIONS =========================================

// ALGORITHM        | GET        | PUT        | DELETE     | MIN/MAX   | RANK/SELECT | RANGE    | SPACE  | ORDER | NOTES
// -----------------|------------|------------|------------|-----------|-------------|----------|--------|-------|-------------------------
// Unsorted array   | O(n)       | O(1)       | O(n)       | O(n)      | O(n)        | O(n)     | O(n)   | no    | simplest
// Sorted array     | O(log n)   | O(n)       | O(n)       | O(1)      | O(1)        | O(log n+k)| O(n)  | yes   | static/read-heavy
// Linked list      | O(n)       | O(1)       | O(n)       | O(n)      | O(n)        | O(n)     | O(n)   | no    | only for tiny n
// Hash (chaining)  | O(1)*      | O(1)*      | O(1)*      | O(n)      | O(n)        | O(n)     | O(n)   | no    | default for exact
// Hash (open addr.)| O(1)*      | O(1)*      | O(1)*      | O(n)      | O(n)        | O(n)     | O(n)   | no    | cache-friendly
// Bloom filter     | O(k)       | O(k)       | no         | no        | no          | no       | O(m)   | no    | approximate only
// BST (plain)      | O(log n)†  | O(log n)†  | O(log n)†  | O(log n)† | O(log n)†   | O(log n+k)| O(n)  | yes   | degrades to O(n)
// AVL tree         | O(log n)   | O(log n)   | O(log n)   | O(log n)  | O(log n)    | O(log n+k)| O(n)  | yes   | guaranteed
// Red-Black tree   | O(log n)   | O(log n)   | O(log n)   | O(log n)  | O(log n)    | O(log n+k)| O(n)  | yes   | guaranteed; Java TreeMap
// B-tree           | O(log n)   | O(log n)   | O(log n)   | O(log n)  | O(log n)    | O(log n+k)| O(n)  | yes   | disk-friendly
// Skip list        | O(log n)‡  | O(log n)‡  | O(log n)‡  | O(1)      | O(log n)‡   | O(log n+k)| O(n)  | yes   | simple; Redis zset
// Trie             | O(L)       | O(L)       | O(L)       | O(L)      | O(L)        | O(L+k)   | O(nL)  | yes   | prefix search
// Fenwick tree     | O(log n)   | O(log n)   | O(log n)   | O(log n)  | O(log n)    | O(log n+k)| O(U)  | yes   | integer keys only
// Direct-address   | O(1)       | O(1)       | O(1)       | O(U)      | O(1)        | O(U)     | O(U)   | yes   | small integer keys
//
// (* average; worst O(n) if all keys collide)
// († average; worst O(n) if tree is degenerate — sorted input)
// (‡ expected; probabilistic — worst O(n) but exponentially unlikely)
// (L = key length; U = key universe size; k = result size)
//
// KEY OBSERVATIONS:
// - Hash tables win for EXACT-MATCH: O(1) average, simplest
// - Balanced BSTs win for ORDERED operations: O(log n) + range/predecessor/successor
// - Tries win for PREFIX / STRING operations: O(L) regardless of n
// - B-trees win for DISK: high fan-out minimizes I/O — the standard for databases
// - Skip lists are simpler than balanced BSTs, probabilistic O(log n), great for concurrent use
// - Fenwick trees win for integer keys with order-statistic queries
// - Direct-address tables win for small integer universes: O(1) WORST
// - Sorted arrays win for STATIC data: build once O(n log n), query O(log n)
// - Bloom filters win for MEMORY-CONSTRAINED approximate membership
// - Unsorted arrays / linked lists: only for tiny n (< ~32)
//
// COMPARISON BY OPERATION:
//   - get (exact match):         hash O(1) < BST O(log n) < trie O(L) < sorted array O(log n) < unsorted O(n)
//   - put (dynamic):             hash O(1) < BST O(log n) < sorted array O(n)
//   - delete:                    hash O(1) < BST O(log n) < sorted array O(n)
//   - min / max:                 BST O(log n) (or O(1) if cached); hash O(n)
//   - predecessor / successor:   BST O(log n); hash O(n) (sort required)
//   - range [lo, hi]:            BST O(log n + k); hash O(n log n) (sort first)
//   - prefix match:              trie O(L + k); hash O(nL) (scan all)
//   - k-th smallest:             BST with sizes O(log n); hash O(n log n)
//   - iterate sorted:            BST O(n); hash O(n log n) (sort keys)
//   - iterate in insertion order: Map O(n); hash table (chaining) unordered
//
// DECISION GUIDE:
//   Exact-match lookups only:          Map / Object / hash table
//   Need order + range + k-th:         AVL / Red-Black / B-tree / skip list
//   Prefix search / autocomplete:      trie
//   Disk-backed, huge data:            B-tree / B+ tree
//   Static data, many queries:         sorted array + binary search
//   Dynamic data, many queries:        hash table (no order) or balanced BST (order)
//   Memory-constrained membership:     Bloom filter (approximate)
//   Small integer key range:           direct-address array
//   Concurrent access:                 concurrent skip list / concurrent hash map
//   Order statistics in dynamic set:   order-statistics tree / Fenwick tree
//   Caching with eviction:             LRU = hash map + doubly linked list
//   Per-object metadata (no leaks):    WeakMap
//   Serialization to JSON:             Object (JSON.stringify/parse)
//   Performance-critical hot path:     Map (V8 optimized) or Object (known keys)


//============= 14. SYMBOL TABLES IN COMPILERS / INTERPRETERS =========================================

// The CLASSIC use of symbol tables — compilers, interpreters, and language runtimes
// use them to resolve identifiers (variable names, function names, class names)
// to their attributes: type, scope, memory address, value, etc.
//
// TYPICAL COMPILER SYMBOL TABLE:
//   - Maps identifier (string) -> SymbolEntry { name, type, scope, address, ... }
//   - SCOPE-CHAINED: each scope (block, function, module) has its own symbol table;
//     lookup walks up the chain (inner scopes shadow outer ones)
//   - Usually implemented as a HASH TABLE (fast exact lookup) or a TREE (for debug)
//   - Some compilers use ordered symbol tables for debugging / error messages
//
// TYPICAL INTERPRETER ENVIRONMENT (e.g., JS):
//   - Global environment: Map<string, Binding>
//   - Function environments: chained (closure) — each has its own Map
//   - Lookup: walk the environment chain until found (or throw ReferenceError)
//   - Lexical scoping: inner can read outer; outer cannot read inner
//
// JAVASCRIPT ENGINE (V8) — HOW IT USES SYMBOL TABLES:
//   - Global object: hidden class + property store (a hash table for dynamic properties)
//   - Local variables: registers / stack slots (not symbol tables — resolved at parse time)
//   - Closures: context objects with property maps (hash tables)
//   - Object properties: hidden classes (shapes) + transition trees — NOT a plain hash
//     table, but conceptually a symbol table optimized for fixed-shape objects
//   - Map/Set: hash tables with SipHash-like string hashing (DoS-resistant)

// A simple lexical-scope symbol table (stack of maps)
class ScopeSymbolTable {
  constructor() {
    this.scopes = [new Map()] ;   // global scope at bottom
  }
  pushScope() { this.scopes.push(new Map()) ; }
  popScope() { this.scopes.pop() ; }
  define(name, entry) {
    // define in CURRENT scope (shadowing allowed)
    this.scopes[this.scopes.length - 1].set(name, entry) ;
  }
  lookup(name) {
    // walk up scopes — inner shadows outer
    for (let i = this.scopes.length - 1; i >= 0; i--) {
      if (this.scopes[i].has(name)) return this.scopes[i].get(name) ;
    }
    return undefined ;   // undefined symbol
  }
  update(name, entry) {
    // update nearest binding (or define in current scope if not found)
    for (let i = this.scopes.length - 1; i >= 0; i--) {
      if (this.scopes[i].has(name)) { this.scopes[i].set(name, entry) ; return ; }
    }
    this.define(name, entry) ;
  }
}
const env = new ScopeSymbolTable() ;
env.define("x", { type: "number", value: 1 }) ;
env.pushScope() ;
env.define("x", { type: "string", value: "shadowed" }) ;
env.define("y", { type: "boolean", value: true }) ;
console.log(env.lookup("x")) ;   // { type: "string", value: "shadowed" } — inner shadows outer
console.log(env.lookup("y")) ;   // { type: "boolean", value: true }
env.popScope() ;
console.log(env.lookup("x")) ;   // { type: "number", value: 1 } — outer visible again
console.log(env.lookup("y")) ;   // undefined


//============= 15. SYMBOL TABLES IN DATABASES (B-TREE INDEXES) =========================================

// Databases use B-TREE / B+ TREE indexes as disk-backed ordered symbol tables.
// WHY B-TREES (not BSTs or hash tables) for disk:
//   - Disk I/O is ~10,000× slower than RAM access — minimize the number of pages read
//   - B-trees have HIGH FAN-OUT (e.g., 100–1000 children per node) — tree height is
//     O(log_B n) — with B=1000 and n=10^9, height is only 3! (3 disk reads)
//   - BSTs have fan-out 2 — height log_2 n — too many disk reads
//   - Hash tables give O(1) for exact match but no ORDER — can't do range/SORT BY
//   - B+ trees store all values in LEAVES and link leaves — range scans are sequential
//
// TYPICAL DATABASE INDEX:
//   - B+ tree: internal nodes hold keys + child pointers; leaves hold keys + row IDs
//   - Order: O(log_B n) for get/put/delete, O(log_B n + k) for range
//   - Supports: WHERE x = v (equality), WHERE x BETWEEN a AND b (range),
//     ORDER BY x (scan in order), MIN/MAX (leftmost/rightmost leaf)
//   - Hash indexes: O(1) exact match only — no range, no ORDER BY
//
// INVERTED INDEX (search engines):
//   - Maps TERM -> list of document IDs (postings list)
//   - Usually a sorted array of postings (compressed) per term
//   - Symbol table: term -> postings (hash map for lookup, sorted for intersection)
//   - Supports: term lookup, boolean queries (AND/OR), phrase queries (positions)
//
// KEY-VALUE STORES (Redis, etc.):
//   - Redis: hash table for strings, SKIP LIST for sorted sets (zset)
//   - Memcached: hash table
//   - LevelDB/RocksDB: LSM tree (log-structured merge) + Bloom filters + sorted SSTables


//============= 16. COMMON PITFALLS (ALL SYMBOL TABLES) =========================================

// 1.  Using Object when you need non-string keys — use Map instead
// 2.  Object integer keys are iterated in NUMERIC order, not insertion order
//     -> Map preserves insertion order (use Map if order matters)
// 3.  Prototype pollution: `obj.toString` is inherited — use Object.create(null)
//     or Map for clean key-value stores
// 4.  Map key equality is SameValueZero: NaN === NaN (in Map), -0 === +0
//     (different from === for NaN: NaN !== NaN)
// 5.  Object key coercion: obj[1] and obj["1"] are the SAME key (numbers -> strings)
// 6.  Object key coercion: obj[{a:1}] becomes obj["[object Object]"] — silent bug!
// 7.  Map with object keys: two different objects {a:1} and {a:1} are DIFFERENT keys
//     (identity comparison, not structural) — use a key serializer if you need structural
// 8.  Mutable keys in hash table: changing a key after insertion breaks lookup
//     (e.g., object as key, then mutate it — Map uses identity, so it's fine,
//     but custom hash tables that hash the key's fields will break)
// 9.  WeakMap keys must be objects — primitives throw TypeError
// 10. WeakMap is not iterable — no size, no keys, no forEach
// 11. Hash table worst case O(n): adversarial keys all collide (hash flooding / DoS)
//     -> V8 uses SipHash-like hashing for strings to prevent this
// 12. Hash table no order: cannot do range/predecessor/successor queries
//     -> use an ordered symbol table (BST, B-tree, skip list, trie)
// 13. Sorted array insert O(n): bad for dynamic data — use a BST or hash
// 14. Plain BST degrades to O(n) on sorted input — use a BALANCED BST (AVL/RB)
// 15. BST delete with two children: must find successor/predecessor — common bug
// 16. BST rank/select requires SUBTREE SIZES — must maintain on every insert/delete/rotation
// 17. AVL rotation bugs: LL, LR, RL, RR cases — must update heights AND sizes
// 18. Skip list random level: use probability 0.5 (or 0.25) — too high wastes space, too low slows search
// 19. Trie space: O(total characters) — can be huge for long keys; use radix tree / compressed trie
// 20. Trie delete: must PRUNE empty nodes bottom-up — otherwise space leaks
// 21. Trie unicode: char-by-char works for BMP but not astral plane (emoji) — use code points
// 22. Hash function: must be DETERMINISTIC and CONSISTENT with equality (a === b => hash(a) === hash(b))
// 23. Hash function: poor distribution -> clustering -> O(n) lookup
// 24. Hash table load factor: resize (rehash) when α exceeds threshold (0.75 for chaining, 0.6 for open addressing)
// 25. Open addressing delete: must use TOMBSTONES (can't just null — breaks probe chains)
// 26. Open addressing: α must be < 1; at α = 1 the table is full and lookup loops forever
// 27. Map iteration during mutation: deleting/adding entries during forEach — behavior is
//     defined in JS (Map iterates safely) but other languages may throw ConcurrentModificationException
// 28. JSON.stringify(obj) does NOT serialize Map — convert to array/object first
// 29. Map vs Object performance: Map is faster for dynamic keys; Object is faster for
//     fixed-shape records (V8 hidden classes)
// 30. Set.has vs Array.includes: Set is O(1), Array is O(n) — convert for many lookups
// 31. Building a Map from an array: new Map(arr.map(x => [x, true])) — keys must be unique
//     (later duplicates overwrite earlier ones)
// 32. Map with objects as keys: cannot serialize/deserialize without custom handling
// 33. Ordered symbol table in JS: NO built-in — use a library ("sorted-btree", "js-sdsl")
//     or implement AVL/Red-Black/skip list
// 34. B-tree in JS: rarely needed (RAM is fast) — use a library for disk-backed stores
// 35. Bloom filter: false positives — contains() === true does NOT mean definitely present
// 36. Bloom filter: cannot delete (needs counting bloom filter)
// 37. Fenwick tree: keys must be non-negative integers in a known range [0, maxVal]
// 38. Direct-address table: O(U) space — U = key universe size; only for small U
// 39. Symbol table vs search: a symbol table maps key -> value; a search finds an element.
//     They overlap but a symbol table is a DATA STRUCTURE, a search is an OPERATION.
// 40. "Symbol" in JS (ES6) is NOT a symbol table — it's a unique primitive key type.
//     Don't confuse `Symbol("id")` (a key) with `symbolTable` (a data structure).

//============= 17. QUICK REFERENCE: WHEN TO USE WHAT =========================================

// REQUIREMENT                              | BEST IMPLEMENTATION         | COMPLEXITY
// -----------------------------------------|-----------------------------|------------------
// Exact-match get/put/delete               | Map / hash table            | O(1) avg
// Exact-match, string keys, simple         | Object / Map                | O(1) avg
// Exact-match, object keys, GC-safe        | WeakMap                     | O(1) avg
// Membership only                          | Set / Bloom filter          | O(1) / O(k)
// Ordered iteration (sorted keys)          | AVL / Red-Black / B-tree    | O(log n) ops
// Min / max                                | BST / B-tree / skip list    | O(log n) (or O(1) cached)
// Floor / ceiling (nearest key)            | BST / B-tree / skip list    | O(log n)
// Rank / select (k-th smallest)            | order-statistics tree       | O(log n)
// Range query [lo, hi]                     | BST / B-tree / skip list    | O(log n + k)
// Prefix search / autocomplete             | trie                        | O(L + k)
// Longest common prefix                    | trie                        | O(L)
// Disk-backed, huge data                   | B-tree / B+ tree            | O(log_B n) disk reads
// Static data, many queries                | sorted array + binary search | O(log n) query
// Dynamic data, many queries, NO order     | hash table                  | O(1) avg
// Dynamic data, many queries, WITH order   | balanced BST / skip list    | O(log n)
// Integer keys, small universe             | direct-address array        | O(1) worst
// Integer keys, order statistics           | Fenwick tree (BIT)          | O(log n)
// Concurrent access                        | concurrent skip list / CHM  | O(log n) / O(1)
// Approximate membership, low memory       | Bloom filter                | O(k), false positives
// Caching with eviction (LRU)              | hash map + doubly linked list | O(1) per op
// Compiler symbol table (lexical scopes)   | stack of hash maps          | O(1) per scope
// Inverted index (search engine)           | term -> postings (hash + sorted) | O(1) + intersect
// JSON serialization                       | Object                      | native
// Key-value store with dynamic keys        | Map                         | O(1) avg
// Key-value store with non-string keys     | Map                         | O(1) avg
// Per-object metadata without leaks        | WeakMap                     | O(1) avg
// Deduplication                            | Set                         | O(1) avg
// Frequency counting                       | Map (key -> count)          | O(1) avg
// Memoization cache                        | Map                         | O(1) avg
// Graph adjacency list                     | Map<node, Array<neighbor>>  | O(1) lookup
// Symbol resolution in interpreter         | scope-chained Map           | O(depth)
// Environment variables                    | Object (process.env)        | O(1) avg