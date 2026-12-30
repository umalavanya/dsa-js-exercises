//----------------------------------------------------------------------------------------------
//-------------------------- Hashing in JavaScript ---------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. WHAT IS HASHING =========================================

// HASHING is the process of mapping a KEY of arbitrary size to a fixed-size INTEGER
// (the hash value / hash code) using a HASH FUNCTION, and then using that integer
// as an index into a fixed-size array (the HASH TABLE).
//
// Formally:
//   hash:  U  ->  {0, 1, ..., m-1}
//   where U is the universe of keys, m is the table size.
//
// A HASH TABLE is an array of m slots (buckets). Each key k is stored at slot
//   index = hash(k) % m
// If two keys map to the same index, a COLLISION occurs — resolved by chaining or
// open addressing (Sections 9–12).
//
// KEY PROPERTIES:
//   - Deterministic:  same key always produces the same hash
//   - Fast:           O(1) computation
//   - Uniform:        distributes keys evenly across slots
//   - Consistent:     if a === b, then hash(a) === hash(b)
//
// HASHING IS NOT ENCRYPTION:
//   - Hashing is ONE-WAY (cannot recover the key from the hash) — by design
//   - Hashing is NOT reversible; encryption IS reversible (with a key)
//   - Cryptographic hashes (SHA-256, MD5) are designed to be collision-resistant
//     and are used for integrity, passwords, signatures — NOT for hash tables
//   - Hash table hashes (MurmurHash, SipHash, polynomial) are FAST and uniform,
//     but NOT cryptographically secure
//
// HASHING IS NOT SORTING:
//   - Hashing destroys order — you cannot do range/predecessor/successor queries
//   - Hashing gives O(1) AVERAGE exact-match lookups, which sorting cannot
//   - Sorted structures give O(log n) + order queries, which hashing cannot
//
// HASHING IS NOT A SEARCH ALGORITHM PER SE:
//   - Hashing is a TECHNIQUE for implementing a symbol table (dictionary)
//   - The "search" is O(1) average because the hash function computes the location
//     directly — no comparisons needed (in the ideal case)
//   - Linear/binary search compare keys; hashing COMPUTES the position
//
// HISTORICAL NOTE:
//   - Hashing was invented in the 1950s (Hans Peter Luhn, IBM, 1953)
//   - The term "hash" (from "hache" — French for "chop") suggests chopping/mixing
//   - The birthday paradox explains why collisions are inevitable (Section 8)
//   - Universal hashing (Carter-Wegman, 1979) gave theoretical guarantees
//   - Cuckoo hashing (2001) gave O(1) WORST-CASE lookups
//   - Robin Hood hashing (1986) improved open-addressing performance


//============= 2. HASH TABLE ADT (ABSTRACT DATA TYPE) =========================================

// The HASH TABLE ADT (also called Dictionary, Map, Associative Array, Symbol Table)
// defines the OPERATIONS, independent of implementation:
//
//   put(key, value)    — insert or update the value for key
//   get(key)           — return the value for key (or "not found")
//   delete(key)        — remove the key–value pair
//   contains(key)      — membership test (boolean)
//   size()             — number of entries
//   isEmpty()          — whether the table is empty
//   keys()             — iterate all keys (unordered)
//   values()           — iterate all values
//   entries()          — iterate all (key, value) pairs
//   clear()            — remove all entries
//
// INVARIANTS (for a correct implementation):
//   - Keys are UNIQUE: put(k, v1) then put(k, v2) leaves only v2
//   - get(k) after put(k, v) returns v (unless overwritten/deleted)
//   - delete(k) makes contains(k) false
//   - size() equals the number of distinct keys currently stored
//
// A HASH TABLE is ONE IMPLEMENTATION of this ADT — using a hash function to map
// keys to array indices. Other implementations: BST, trie, skip list, sorted array.
//
// CONTRACT:
//   - get/put/delete: O(1) AVERAGE (expected), O(n) WORST (all collide)
//   - No ordering guarantees (iteration order is implementation-defined)
//   - Keys must be HASHABLE (provide a hash function consistent with equality)
//
// IN JAVASCRIPT:
//   - Map    — the standard hash table ADT implementation (any key type)
//   - Object — a string-keyed hash-table-like structure (with prototype caveats)
//   - Set    — hash-set (keys only, no values)
//   - WeakMap/WeakSet — GC-friendly variants (object keys only)


//============= 3. UNDERSTANDING HASHING =========================================

// THE CORE IDEA:
//   Instead of SEARCHING for a key (comparing it against stored keys one by one),
//   COMPUTE its location directly from the key.
//
// ANALOGY — A LIBRARY:
//   - Linear search: walk every shelf looking for "Moby Dick" — O(n)
//   - Sorted + binary search: shelves sorted, binary search — O(log n)
//   - Hashing: a magical formula "shelf = hash(title) % numShelves" tells you the
//     exact shelf in O(1) — no searching, just computing.
//
// ANALOGY — A PHONE BOOK:
//   - The name is the KEY; the phone number is the VALUE.
//   - Hashing maps the name to a page number via a formula.
//   - If two names land on the same page, that's a COLLISION — you scan that page.
//
// THE HASH FUNCTION IS THE HEART OF HASHING:
//   - Good hash function: uniform distribution -> few collisions -> O(1) average
//   - Bad hash function: clustering -> many collisions -> O(n) worst
//   - The hash function must be FAST (O(1)) and DETERMINISTIC
//
// THE BIRTHDAY PARADOX (why collisions are inevitable):
//   With n keys in m slots, the expected number of collisions is roughly n²/(2m).
//   Even with 23 keys in 365 slots, there's a ~50% chance of a collision.
//   So for n keys, you need m >> n to keep collisions low — but not TOO large
//   (memory cost). The LOAD FACTOR α = n/m balances this (Section 6).
//
// THE TWO FUNDAMENTAL OPERATIONS:
//   1. HASH:   compute index = hash(key) % m
//   2. PROBE/CHAIN: handle collisions (if another key is already at index)
//
// THE MAGIC OF O(1):
//   - In the IDEAL case (no collisions), get/put/delete take O(1) — one hash
//     computation + one array access.
//   - In the REAL case (with collisions), the AVERAGE case is O(1 + α) — still O(1)
//     when α is bounded (α = load factor).
//   - The WORST case (all keys collide) is O(n) — but with a good hash function
//     and reasonable α, this is astronomically unlikely for random keys.
//
// HASHING TRADES:
//   - SPACE for TIME:     the table is usually 1.5–2× the number of entries
//   - ORDER for SPEED:    no sorted iteration, no range queries
//   - WORST-CASE for AVERAGE-CASE: O(1) average, O(n) worst
//   - DETERMINISM for RANDOMNESS: hash functions must be deterministic,
//     but randomized hashing (SipHash) can prevent adversarial collisions


//============= 4. COMPONENTS OF HASHING =========================================

// A hash table consists of FOUR components:
//
// 1. KEY UNIVERSE (U):
//    The set of all possible keys. Can be infinite (all strings), large (all 64-bit
//    integers), or small (a fixed set of enums).
//
// 2. HASH FUNCTION (h):
//    Maps a key k in U to an integer in [0, m-1] (or to a large hash code that is
//    then reduced mod m). Must be deterministic, fast, and uniform.
//
// 3. TABLE (T):
//    An array of m slots (buckets). Each slot holds either:
//      - One (key, value) pair (open addressing)
//      - A list/array of (key, value) pairs (separate chaining)
//      - A pointer to a linked list of entries (separate chaining)
//
// 4. COLLISION RESOLUTION STRATEGY:
//    Determines what happens when two keys hash to the same slot.
//    - Separate chaining: each slot holds a list of entries
//    - Open addressing: probe for the next free slot
//    - Cuckoo hashing: use two hash functions and two tables
//    - Robin Hood hashing: open addressing with displacement-based ordering
//    - Hopscotch hashing: open addressing with a neighborhood bitmap
//
// ADDITIONAL COMPONENTS (implementation details):
//   - LOAD FACTOR (α = n/m):  threshold for resizing/rehashing
//   - RESIZE/REHASH:          double the table and re-insert all entries
//   - EQUALITY FUNCTION:      how to compare keys (===, SameValueZero, custom)
//   - ITERATION STRUCTURE:    linked list of entries (for iteration in chaining)
//                             or scan the array (open addressing)


//============= 5. HASH TABLE =========================================

// A HASH TABLE is the concrete data structure: an array of slots + a hash function
// + a collision resolution strategy.
//
// SIMPLE MODEL (separate chaining):
//   - table = Array(m) of buckets
//   - Each bucket is an array (or linked list) of {key, value} entries
//   - put(k, v):  idx = hash(k) % m;  find k in table[idx];  update or append
//   - get(k):     idx = hash(k) % m;  find k in table[idx];  return value or undefined
//   - delete(k):  idx = hash(k) % m;  remove k from table[idx]
//
// SIMPLE MODEL (open addressing):
//   - table = Array(m) of slots (each holds a key or is empty)
//   - put(k, v):  idx = hash(k) % m;  probe until empty or matching key;  place
//   - get(k):     idx = hash(k) % m;  probe until empty or matching key;  return
//   - delete(k):  idx = hash(k) % m;  probe until matching key;  mark DELETED
//
// SIZE / CAPACITY:
//   - m = capacity (number of slots)
//   - n = size (number of entries)
//   - α = n / m = load factor
//   - Rehash when α exceeds a threshold (0.75 for chaining, 0.5–0.7 for open addressing)
//
// RESIZING:
//   - Allocate a new array of size 2m
//   - Re-insert every entry using the new hash % 2m
//   - O(n) per resize, but AMORTIZED O(1) per insert (geometric growth)
//
// A SIMPLE HASH TABLE IN JAVASCRIPT (separate chaining):

class SimpleHashTable {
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
      if (entry.key === key) { entry.value = value ; return ; }   // update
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
  _resize() {
    const old = this.buckets ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.buckets = Array.from({ length: this.capacity }, () => []) ;
    for (const bucket of old) {
      for (const entry of bucket) this.put(entry.key, entry.value) ;
    }
  }
}
const ht = new SimpleHashTable() ;
ht.put("alice", 30) ;
ht.put("bob", 25) ;
console.log(ht.get("alice")) ;  // 30
console.log(ht.delete("bob")) ; // true
console.log(ht.size) ;          // 1


//============= 6. HASH FUNCTION =========================================

// A HASH FUNCTION maps a key of arbitrary size to a fixed-size integer (a "hash code"
// or "hash value"), which is then reduced modulo the table size to get an index.
//
// TWO STAGES:
//   1. Hash code:  hash(key) -> large integer (e.g., 32-bit or 64-bit)
//   2. Index:      index = hashCode % m  (or hashCode & (m-1) if m is a power of 2)
//
// REQUIREMENTS FOR A GOOD HASH FUNCTION:
//   - DETERMINISTIC:   same key -> same hash, always
//   - FAST:            O(1) — ideally a few arithmetic/logical operations
//   - UNIFORM:         distributes keys evenly across [0, m-1]
//   - CONSISTENT:      a === b => hash(a) === hash(b)
//   - AVALANCHE:       small change in key -> large change in hash (flip half the bits)
//   - COLLISION-RESISTANT (for cryptographic hashes, not hash tables)
//
// BAD HASH FUNCTION EXAMPLES:
//   - hash(k) = 0               — everything collides — O(n) lookup!
//   - hash(k) = k % 10          — for multiples of 10, all collide — O(n)!
//   - hash(k) = k               — for keys > m, all collide modulo m!
//   - hash(s) = s.length        — all strings of equal length collide — O(n)!
//   - hash(k) = k % m where m = 2^p — only low p bits matter; clustered keys collide!
//
// GOOD HASH FUNCTION TECHNIQUES:
//   1. DIVISION METHOD:        h(k) = k % m, with m a PRIME (not a power of 2)
//   2. MULTIPLICATION METHOD:  h(k) = floor(m * (k * A mod 1)), A = 0.6180339887...
//   3. MID-SQUARE METHOD:      square the key, take middle digits
//   4. FOLDING METHOD:         split key into parts, add/multiply them
//   5. POLYNOMIAL ROLLING:     for strings: h = h*31 + c (djb2, Java String.hashCode)
//   6. FNV-1a:                 Fowler-Noll-Vo — fast, good distribution
//   7. MurmurHash3:            fast, excellent distribution, widely used
//   8. SipHash:                DoS-resistant, used by V8 for strings in Map/Set
//   9. CRC32:                  fast, used for checksums (not cryptographic)
//  10. SHA-256 / MD5:          CRYPTOGRAPHIC — slow, collision-resistant — NOT for hash tables
//
// HASH FUNCTION FOR COMMON KEY TYPES:
//   - Integer:        multiply by a large odd constant, shift/mask (splitmix64, Murmur)
//   - String:         polynomial rolling hash: h = h * 31 + charCode
//   - Object:         identity hash (V8 stores a random hidden hash on the object)
//   - Composite:      combine hashes of components: h = h * 31 + hash(component)
//   - Float:          reinterpret bits as integer, then hash as integer
//   - Boolean:        0 or 1
//   - null/undefined: fixed constants
//
// DEMO — POLYNOMIAL ROLLING HASH (djb2 style):
function djb2Hash(str) {
  let h = 5381 ;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h + str.charCodeAt(i)) >>> 0 ;   // h * 33 + c
  }
  return h ;
}
console.log(djb2Hash("hello")) ;   // 261238937 (example; actual value depends on unsigned math)

// DEMO — FNV-1a HASH (32-bit):
function fnv1aHash(str) {
  let h = 0x811c9dc5 ;   // FNV offset basis
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i) ;
    h = Math.imul(h, 0x01000193) >>> 0 ;   // FNV prime
  }
  return h ;
}
console.log(fnv1aHash("hello")) ;   // 1335831723

// DEMO — MURMUR3-INSPIRED MIXING (for integers):
function mixInt(x) {
  x = (x ^ (x >>> 16)) >>> 0 ;
  x = Math.imul(x, 0x85ebca6b) >>> 0 ;
  x = (x ^ (x >>> 13)) >>> 0 ;
  x = Math.imul(x, 0xc2b2ae35) >>> 0 ;
  x = (x ^ (x >>> 16)) >>> 0 ;
  return x ;
}
console.log(mixInt(42)) ;   // some well-distributed 32-bit value

// DEMO — HASH FOR OBJECTS (identity hash via WeakMap):
const identityHashes = new WeakMap() ;
let nextId = 1 ;
function identityHash(obj) {
  if (!identityHashes.has(obj)) identityHashes.set(obj, nextId++) ;
  return identityHashes.get(obj) ;
}
const obj1 = {} ;
const obj2 = {} ;
console.log(identityHash(obj1)) ;   // 1
console.log(identityHash(obj2)) ;   // 2

// DEMO — COMPOSITE HASH (combine field hashes):
function hashPair(a, b) {
  return ((djb2Hash(String(a)) * 31) ^ djb2Hash(String(b))) >>> 0 ;
}

// HASHING STRINGS — WHY 31?
//   - 31 is prime and odd — good distribution
//   - 31 * i = (i << 5) - i — cheap to compute (shift + subtract)
//   - Java uses 31 for String.hashCode; .NET uses similar constants
//   - Too small (2, 3): poor distribution
//   - Too large: overflow (in fixed-width languages), but JS uses 32-bit >>> 0
//
// WHY PRIME TABLE SIZE WITH DIVISION METHOD?
//   - If m is a power of 2 (e.g., 16), h(k) = k % 16 only depends on the low 4 bits.
//     Keys that differ only in high bits (e.g., 32, 64, 96, ...) all collide!
//   - If m is prime (e.g., 17), h(k) = k % 17 uses all bits of k (roughly).
//   - ALTERNATIVE: use a power-of-2 table size with a MIXING hash function
//     (MurmurHash, splitmix) — then h(k) & (m-1) is fast AND well-distributed.
//     This is what most modern hash tables do (Java HashMap, V8).
//
// WHY POWERS OF 2 WITH MIXING ARE FAST:
//   - index = hash & (m - 1) — bitwise AND, faster than division
//   - Rehashing on resize: m doubles, and the new index is either the old index
//     or old index + old m (one bit test) — very fast
//   - But ONLY safe with a GOOD mixing hash function — not just k % m!


//============= 7. LOAD FACTOR =========================================

// LOAD FACTOR (α) = n / m  where:
//   n = number of entries currently in the table
//   m = number of slots (capacity)
//
// α measures how full the table is:
//   - α = 0:       empty
//   - α = 0.5:     half full
//   - α = 1.0:     full (for open addressing — table is completely full, lookups fail)
//   - α > 1:       only possible with chaining (more entries than slots)
//
// IMPACT ON PERFORMANCE:
//   SEPARATE CHAINING:
//     - Average chain length = α
//     - get/put/delete: O(1 + α) average
//     - α can exceed 1 (chains just get longer)
//     - Typical threshold: rehash when α > 0.75 or α > 1.0
//     - At α = 1:  ~1/2 hits are first in chain; ~1/2 need a few comparisons
//     - At α = 2:  average 2 comparisons per lookup — still fast
//
//   OPEN ADDRESSING:
//     - α MUST be < 1 (table must have at least one empty slot)
//     - As α -> 1, the number of probes grows rapidly
//     - Linear probing: average probes ~ (1/2)(1 + 1/(1-α)) for successful search
//       -> α = 0.5: ~1.5 probes;  α = 0.9: ~5.5 probes;  α = 0.99: ~50 probes
//     - Quadratic/double hashing: ~ 1/(1-α) probes
//     - Typical threshold: rehash when α > 0.5–0.7
//     - MUST keep α < 1; at α = 1 the table is FULL and probing loops forever
//
// RESIZING / REHASHING:
//   - When α exceeds threshold, allocate a new table of size 2m (or next prime > 2m)
//   - Re-insert every entry using the new hash % 2m
//   - Cost: O(n) per resize
//   - AMORTIZED COST: O(1) per insert — because resizes happen geometrically
//     (after 1, 2, 4, 8, ... inserts), the total resize cost is
//     1 + 2 + 4 + ... + n = O(n), spread over n inserts = O(1) amortized.
//   - GEOMETRIC GROWTH IS ESSENTIAL — if you grow by a constant (m + 1),
//     the amortized cost becomes O(n) per insert!
//
// LOAD FACTOR IN JAVASCRIPT:
//   - V8's Map/Set:  rehash when size > capacity * ~0.75 (implementation detail)
//   - Java HashMap:  default capacity 16, load factor 0.75, doubles on resize
//   - Python dict:   load factor 2/3 (resize when 2/3 full)
//   - Redis:         load factor 1.0 for the main hash table (chaining)
//
// TRADE-OFF:
//   - Low α (e.g., 0.25):  fast lookups, but 4× memory overhead
//   - High α (e.g., 0.9):  less memory, but slower lookups (more collisions)
//   - Sweet spot:          α ∈ [0.5, 0.75] for open addressing; [0.75, 1.0] for chaining
//
// LOAD FACTOR + COLLISION RESOLUTION:
//   - Chaining:    more tolerant of high α; rehash at 0.75–1.0
//   - Open addr.:  must be < 1; rehash at 0.5–0.7 (before performance degrades)
//   - Cuckoo:      must be < 0.5 (two tables, each with α < 0.25–0.5)
//   - Robin Hood:  can push to 0.9 with good performance (backward-shift deletion)


//============= 8. COLLISIONS =========================================

// A COLLISION occurs when two distinct keys k1 ≠ k2 map to the same hash value
// or the same table index: hash(k1) % m === hash(k2) % m.
//
// WHY COLLISIONS ARE INEVITABLE:
//   - THE PIGEONHOLE PRINCIPLE: if |U| > m (more possible keys than slots),
//     by pigeonhole, two keys MUST map to the same slot.
//   - For strings (infinite universe) and finite m, collisions are guaranteed.
//   - THE BIRTHDAY PARADOX: even with |U| ≈ m, collisions are LIKELY much sooner
//     than you'd expect. With n keys in m slots, the expected number of collisions
//     is ~ n²/(2m). For n = √m, collisions start appearing (~50% chance at n ≈ 1.18√m).
//   - Example: with 365 days and 23 people, ~50% chance of a shared birthday.
//   - Example: with a 1,000,000-slot table and 1,000 keys, expected collisions ~ 0.5.
//     With 10,000 keys, expected collisions ~ 50!
//
// TYPES OF COLLISIONS:
//   1. HASH COLLISION:    hash(k1) === hash(k2) — same hash code
//   2. INDEX COLLISION:   hash(k1) % m === hash(k2) % m — same slot (different hash codes)
//   3. FULL COLLISION:    all keys map to the same index (adversarial / bad hash)
//
// COLLISION HANDLING IS THE CORE ENGINEERING CHALLENGE OF HASH TABLES:
//   - A collision is NOT an error — it is EXPECTED and must be RESOLVED
//   - Every hash table must have a collision resolution strategy
//   - The strategy determines worst-case and average-case performance
//   - Two main strategies: SEPARATE CHAINING and OPEN ADDRESSING (Section 9)
//
// THE COST OF COLLISIONS:
//   - With chaining:   lookup scans the chain — O(1 + α) average, O(n) worst
//   - With open addr.: lookup probes slots — O(1/(1-α)) average, O(n) worst
//   - With adversarial collisions (hash flooding): O(n) per lookup — DoS risk
//     -> MITIGATION: randomized hashing (SipHash, universal hashing)
//
// HASH FLOODING (DoS ATTACK):
//   - Attacker crafts keys that all hash to the same slot (knowing the hash function)
//   - Lookup becomes O(n) — service becomes unresponsive
//   - Real-world attacks: 2011 PHP hash collision DoS, 2011 ASP.NET DoS, 2012 Java DoS
//   - MITIGATION: use a RANDOMIZED hash function (random seed per run) —
//     SipHash (used by V8 for strings), or universal hashing
//   - In JavaScript: V8 uses randomized hashing for strings in Map/Set — DoS-resistant
//
// COLLISION RESOLUTION IS A TRADE-OFF:
//   - Chaining:    simple, tolerant of high α, but pointer-chasing (cache-unfriendly)
//   - Open addr.:  cache-friendly, but clustering and deletion complexity
//   - Cuckoo:      O(1) WORST-CASE lookup, but complex insertion and rehashing
//   - Robin Hood:  better average probe length, but requires backward-shift deletion
//   - Hopscotch:   good locality, but complex neighborhood management


//============= 9. COLLISION RESOLUTION TECHNIQUES =========================================

// Two families:
//
// A. SEPARATE CHAINING (also called "open hashing" or "closed addressing" — confusing
//    terminology; "separate chaining" is unambiguous):
//    - Each slot holds a LIST (array or linked list) of entries
//    - Colliding entries are appended to the list
//    - Lookup scans the list
//    - α can exceed 1
//    - Simple to implement and delete (just remove from list)
//    - POINTER-CHASING: cache-unfriendly (each node in a linked list is a separate allocation)
//
// B. OPEN ADDRESSING (also called "closed hashing" or "open addressing" — again
//    confusing terminology; "open addressing" is standard):
//    - Each slot holds ONE entry
//    - Collisions are resolved by PROBING for the next free slot
//    - α must be < 1 (table cannot be full)
//    - Cache-friendly (entries are contiguous in memory)
//    - Deletion is tricky (must use tombstones or backward-shift)
//    - Variants: linear probing, quadratic probing, double hashing, Robin Hood,
//      cuckoo, hopscotch, Swiss table (Google's modern design)
//
// OTHER TECHNIQUES (less common, advanced):
//    - CUCKOO HASHING:     two hash functions, two tables, "kick" entries to alternate position
//                          O(1) WORST-CASE lookup; O(1) amortized insert (rehash if cycles)
//    - ROBIN HOOD HASHING: open addressing where entries "steal" slots from richer entries;
//                          reduces variance in probe lengths
//    - HOPSCOTCH HASHING:  open addressing with a neighborhood bitmap; good locality
//    - SWISS TABLE:        open addressing with SIMD SIMD-friendly control bytes
//                          (used by Abseil, Rust hashbrown, Python 3.11+)
//    - PERFECT HASHING:    static keys — build a collision-free hash function offline
//    - UNIVERSAL HASHING:  family of hash functions; pick one randomly at runtime
//                          (provably low collision probability)
//    - CONSISTENT HASHING: distributed hash tables — minimize remapping when nodes join/leave


//============= 10. SEPARATE CHAINING =========================================

// Each slot of the hash table is a BUCKET — a container (linked list or dynamic array)
// of entries. Colliding entries are appended to the bucket.
//
// GET(k):
//   1. idx = hash(k) % m
//   2. Scan bucket[idx] for an entry with key === k
//   3. Return its value (or undefined if not found)
//
// PUT(k, v):
//   1. idx = hash(k) % m
//   2. Scan bucket[idx] for an entry with key === k
//   3. If found: update value
//   4. If not found: append {key, value} to bucket[idx]; size++
//   5. If load factor > threshold: rehash
//
// DELETE(k):
//   1. idx = hash(k) % m
//   2. Find entry with key === k in bucket[idx]
//   3. Remove it (splice / unlink); size--
//   4. Return true if removed, false if not found
//
// COMPLEXITY:
//   - Average: O(1 + α) per operation — α = average chain length
//   - Worst:   O(n) — all keys in one chain
//   - Space:   O(n + m) — n entries + m bucket headers
//
// PROS:
//   - Simple to implement
//   - Deletion is straightforward (just remove from list)
//   - α can exceed 1 (chains just get longer)
//   - No tombstone issues
//   - Performance degrades GRACEFULLY as α increases
//   - Works well with high α (e.g., α = 2 is still okay)
//   - Iteration is easy (walk each bucket)
//
// CONS:
//   - POINTER CHASING: each chain node is a separate allocation — cache-unfriendly
//   - Extra memory for pointers (8 bytes per node in 64-bit)
//   - Separate allocations slow down allocation/deallocation
//   - Cache misses dominate lookup time for long chains
//   - Not ideal for small tables (bucket array overhead)
//
// OPTIMIZATION: USE A DYNAMIC ARRAY PER BUCKET (instead of linked list):
//   - Better cache locality
//   - Simpler to implement in JS
//   - Slightly more memory (arrays have capacity overhead)
//   - Deletion is O(chain length) with splice — same as linked list scan
//
// OPTIMIZATION: STORE HASH CODE IN EACH ENTRY:
//   - Avoids recomputing hash on lookup — compare hash first, then key
//   - In Java, HashMap stores hash; in JS, bucket scan is short enough that
//     this optimization rarely matters
//
// DEMO — SEPARATE CHAINING WITH ARRAY BUCKETS:

class ChainingHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.buckets = Array.from({ length: capacity }, () => []) ;
  }
  _hash(key) {
    const s = String(key) ;
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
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
  _resize() {
    const old = this.buckets ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.buckets = Array.from({ length: this.capacity }, () => []) ;
    for (const bucket of old) {
      for (const entry of bucket) this.put(entry.key, entry.value) ;
    }
  }
  *[Symbol.iterator]() {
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
console.log(cht.size) ;          // 1

// DEMO — SEPARATE CHAINING WITH LINKED LIST BUCKETS (for comparison):
class ChainNode {
  constructor(key, value) { this.key = key ; this.value = value ; this.next = null ; }
}
class ChainingLinkedHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.buckets = new Array(capacity).fill(null) ;
  }
  _hash(key) {
    const s = String(key) ;
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  put(key, value) {
    const idx = this._hash(key) ;
    let node = this.buckets[idx] ;
    while (node) {
      if (node.key === key) { node.value = value ; return ; }
      node = node.next ;
    }
    const newNode = new ChainNode(key, value) ;
    newNode.next = this.buckets[idx] ;
    this.buckets[idx] = newNode ;
    this.size++ ;
    if (this.size / this.capacity > 0.75) this._resize() ;
  }
  get(key) {
    let node = this.buckets[this._hash(key)] ;
    while (node) {
      if (node.key === key) return node.value ;
      node = node.next ;
    }
    return undefined ;
  }
  delete(key) {
    const idx = this._hash(key) ;
    let node = this.buckets[idx], prev = null ;
    while (node) {
      if (node.key === key) {
        if (prev) prev.next = node.next ;
        else this.buckets[idx] = node.next ;
        this.size-- ;
        return true ;
      }
      prev = node ;
      node = node.next ;
    }
    return false ;
  }
  _resize() {
    const old = this.buckets ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.buckets = new Array(this.capacity).fill(null) ;
    for (const head of old) {
      let node = head ;
      while (node) {
        const next = node.next ;   // save before put() overwrites
        this.put(node.key, node.value) ;
        node = next ;
      }
    }
  }
}
const clht = new ChainingLinkedHashTable() ;
clht.put("alice", 30) ;
clht.put("bob", 25) ;
console.log(clht.get("alice")) ;  // 30


//============= 11. OPEN ADDRESSING =========================================

// Each slot holds ONE entry. Collisions are resolved by PROBING (searching for the
// next free slot according to a probe sequence).
//
// PROBE SEQUENCE: h0(k), h1(k), h2(k), ... — must eventually visit every slot
// (for correctness when the table is not full).
//
// BASIC OPERATIONS (with a probe sequence):
//   GET(k):
//     1. idx = hash(k) % m
//     2. Probe: while slot[idx] is occupied and slot[idx].key !== k:
//        idx = next_probe(idx)
//     3. If slot[idx] is empty: return undefined (key not present)
//     4. If slot[idx].key === k: return slot[idx].value
//
//   PUT(k, v):
//     1. idx = hash(k) % m
//     2. Probe: while slot[idx] is occupied and slot[idx].key !== k:
//        idx = next_probe(idx)
//     3. If slot[idx] is occupied (key === k): update value
//     4. If slot[idx] is empty: insert {key, value}; size++; maybe rehash
//
//   DELETE(k):
//     1. Find the slot with key === k (probe)
//     2. Mark it as DELETED (tombstone) — NOT empty!
//     3. size--
//
// WHY TOMBSTONES? If you just set the slot to empty, a subsequent lookup for a key
// that was inserted AFTER this slot (via probing) would stop at the now-empty slot
// and incorrectly report "not found". Tombstones preserve the probe chain.
//
// ALTERNATIVE: BACKWARD-SHIFT DELETION (Robin Hood / Knuth):
//   - When deleting, shift subsequent entries backward to fill the gap
//   - No tombstones needed
//   - More complex, but avoids tombstone accumulation
//   - Used by Robin Hood hashing and some implementations
//
// PROBE SEQUENCE VARIANTS:
//
// 11.1 LINEAR PROBING:
//      next_probe(i) = (i + 1) % m
//      - Simplest
//      - CACHE-FRIENDLY (sequential access)
//      - PRIMARY CLUSTERING: contiguous blocks of occupied slots form, and grow
//        (once a block forms, new keys hashing anywhere in the block extend it)
//      - Average probes for successful search: ~ (1/2)(1 + 1/(1-α))
//      - For α = 0.5: ~1.5 probes;  α = 0.9: ~5.5 probes;  α = 0.99: ~50 probes
//      - MUST keep α < ~0.7 to avoid long clusters
//
// 11.2 QUADRATIC PROBING:
//      next_probe(i, step) = (i + step²) % m   where step = 1, 2, 3, ...
//      - Reduces PRIMARY clustering (blocks don't form as easily)
//      - SECONDARY CLUSTERING still occurs (keys with the same initial hash follow
//        the same probe sequence)
//      - May not visit all slots (depends on m and quadratic residues)
//        -> choose m prime and α < 0.5 for guaranteed coverage
//      - Average probes: ~ 1/(1-α) for successful search
//
// 11.3 DOUBLE HASHING:
//      next_probe(i, step) = (i + step * hash2(k)) % m
//      - Uses a SECOND hash function to determine the step size
//      - Eliminates primary AND secondary clustering
//      - Best distribution among open addressing variants
//      - Must ensure hash2(k) is coprime with m (m prime, hash2(k) in [1, m-1])
//      - Average probes: ~ 1/(1-α) — same as random probing
//      - More computation per probe (extra hash)
//
// 11.4 ROBIN HOOD HASHING:
//      - Linear probing + "steal" slots from entries with shorter probe distance
//      - Each entry stores its probe distance (or can be computed)
//      - On insert: if the new entry has traveled farther than the occupant,
//        SWAP them and continue probing (the displaced entry continues)
//      - Reduces VARIANCE of probe lengths — worst case becomes O(log n) instead
//        of O(n) for random keys
//      - Requires backward-shift deletion (no tombstones)
//      - Used by Rust's HashMap (hashbrown), some C++ implementations
//
// 11.5 CUCKOO HASHING:
//      - TWO tables, TWO hash functions per key
//      - Each key can be at hash1(k) in table1 OR hash2(k) in table2
//      - Insert: try table1[hash1(k)]; if occupied, KICK the occupant to its
//        alternate position; continue until empty slot found or cycle detected
//      - If cycle: rehash (new hash functions) — rare, amortized O(1)
//      - GET: check table1[hash1(k)] and table2[hash2(k)] — O(1) WORST CASE!
//      - Load factor must be < 0.5 (two tables, each ~25% full)
//      - Space overhead: ~2× (two tables)
//      - Used by some network switches, cryptographic implementations
//
// 11.6 HOPSCOTCH HASHING:
//      - Linear probing + neighborhood bitmap (H bits) per bucket
//      - Each key is stored within H slots of its home bucket
//      - Bitmap records which of the next H slots are occupied by keys that
//        "belong" to this bucket
//      - GET: check the H slots indicated by the bitmap — O(1) expected
//      - Insert: may "hop" entries within the neighborhood
//      - Good locality (H consecutive slots) — cache-friendly
//      - Used by some concurrent hash maps
//
// 11.7 SWISS TABLE (Google Abseil, Rust hashbrown, Python 3.11+):
//      - Open addressing with a SEPARATE CONTROL BYTE ARRAY
//      - Each control byte stores 7 bits of hash + 1 bit (empty/deleted/full)
//      - SIMD instructions scan 16 control bytes at once (SSE2/NEON)
//      - Extremely fast lookups (fewer cache misses)
//      - Uses SIMD-friendly grouped probing
//      - This is the modern state-of-the-art hash table design

// DEMO — LINEAR PROBING OPEN ADDRESSING:

class LinearProbingHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.keys = new Array(capacity).fill(null) ;
    this.values = new Array(capacity).fill(null) ;
    this.DELETED = Symbol("deleted") ;
  }
  _hash(key) {
    const s = String(key) ;
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  put(key, value) {
    if (this.size / this.capacity > 0.6) this._resize() ;
    let idx = this._hash(key) ;
    while (this.keys[idx] !== null && this.keys[idx] !== this.DELETED && this.keys[idx] !== key) {
      idx = (idx + 1) % this.capacity ;   // LINEAR PROBE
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
        this.keys[idx] = this.DELETED ;    // TOMBSTONE
        this.values[idx] = null ;
        this.size-- ;
        return true ;
      }
      idx = (idx + 1) % this.capacity ;
    }
    return false ;
  }
  contains(key) { return this.get(key) !== undefined ; }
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
const lph = new LinearProbingHashTable() ;
lph.put("alice", 30) ;
lph.put("bob", 25) ;
console.log(lph.get("alice")) ;  // 30
console.log(lph.delete("bob")) ; // true

// DEMO — QUADRATIC PROBING:
// Modified probe: idx = (idx + step*step) % capacity, step starts at 1
class QuadraticProbingHashTable {
  constructor(capacity = 17) {   // prime capacity for quadratic coverage
    this.capacity = capacity ;
    this.size = 0 ;
    this.keys = new Array(capacity).fill(null) ;
    this.values = new Array(capacity).fill(null) ;
    this.DELETED = Symbol("deleted") ;
  }
  _hash(key) {
    const s = String(key) ;
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  put(key, value) {
    if (this.size / this.capacity > 0.5) this._resize() ;
    const base = this._hash(key) ;
    let step = 0 ;
    let idx = base ;
    while (this.keys[idx] !== null && this.keys[idx] !== this.DELETED && this.keys[idx] !== key) {
      step++ ;
      idx = (base + step * step) % this.capacity ;
      if (step > this.capacity) { this._resize() ; step = 0 ; }
    }
    if (this.keys[idx] === null || this.keys[idx] === this.DELETED) this.size++ ;
    this.keys[idx] = key ;
    this.values[idx] = value ;
  }
  get(key) {
    const base = this._hash(key) ;
    let step = 0 ;
    let idx = base ;
    while (this.keys[idx] !== null) {
      if (this.keys[idx] === key) return this.values[idx] ;
      step++ ;
      idx = (base + step * step) % this.capacity ;
      if (step > this.capacity) return undefined ;
    }
    return undefined ;
  }
  _resize() {
    const oldK = this.keys, oldV = this.values ;
    this.capacity = this._nextPrime(this.capacity * 2) ;
    this.size = 0 ;
    this.keys = new Array(this.capacity).fill(null) ;
    this.values = new Array(this.capacity).fill(null) ;
    for (let i = 0; i < oldK.length; i++) {
      if (oldK[i] !== null && oldK[i] !== this.DELETED) this.put(oldK[i], oldV[i]) ;
    }
  }
  _nextPrime(n) {
    const isPrime = (x) => {
      if (x < 2) return false ;
      for (let i = 2; i * i <= x; i++) if (x % i === 0) return false ;
      return true ;
    } ;
    while (!isPrime(n)) n++ ;
    return n ;
  }
}
const qph = new QuadraticProbingHashTable() ;
qph.put("alice", 30) ;
qph.put("bob", 25) ;
console.log(qph.get("alice")) ;  // 30

// DEMO — DOUBLE HASHING:
class DoubleHashingHashTable {
  constructor(capacity = 17) {   // prime capacity
    this.capacity = capacity ;
    this.size = 0 ;
    this.keys = new Array(capacity).fill(null) ;
    this.values = new Array(capacity).fill(null) ;
    this.DELETED = Symbol("deleted") ;
  }
  _hash1(key) {
    const s = String(key) ;
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  _hash2(key) {
    const s = String(key) ;
    let h = 2166136261 ;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0 ;
    return 1 + (h % (this.capacity - 1)) ;   // in [1, capacity-1]
  }
  put(key, value) {
    if (this.size / this.capacity > 0.6) this._resize() ;
    const base = this._hash1(key) ;
    const step = this._hash2(key) ;
    let idx = base ;
    while (this.keys[idx] !== null && this.keys[idx] !== this.DELETED && this.keys[idx] !== key) {
      idx = (idx + step) % this.capacity ;
    }
    if (this.keys[idx] === null || this.keys[idx] === this.DELETED) this.size++ ;
    this.keys[idx] = key ;
    this.values[idx] = value ;
  }
  get(key) {
    const base = this._hash1(key) ;
    const step = this._hash2(key) ;
    let idx = base ;
    while (this.keys[idx] !== null) {
      if (this.keys[idx] === key) return this.values[idx] ;
      idx = (idx + step) % this.capacity ;
    }
    return undefined ;
  }
  _resize() {
    const oldK = this.keys, oldV = this.values ;
    this.capacity = this._nextPrime(this.capacity * 2) ;
    this.size = 0 ;
    this.keys = new Array(this.capacity).fill(null) ;
    this.values = new Array(this.capacity).fill(null) ;
    for (let i = 0; i < oldK.length; i++) {
      if (oldK[i] !== null && oldK[i] !== this.DELETED) this.put(oldK[i], oldV[i]) ;
    }
  }
  _nextPrime(n) {
    const isPrime = (x) => {
      if (x < 2) return false ;
      for (let i = 2; i * i <= x; i++) if (x % i === 0) return false ;
      return true ;
    } ;
    while (!isPrime(n)) n++ ;
    return n ;
  }
}
const dhh = new DoubleHashingHashTable() ;
dhh.put("alice", 30) ;
dhh.put("bob", 25) ;
console.log(dhh.get("alice")) ;  // 30

// DEMO — ROBIN HOOD HASHING (with backward-shift deletion):
// Each entry stores its probe distance; on insert, steal from richer entries.
class RobinHoodHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.keys = new Array(capacity).fill(null) ;
    this.values = new Array(capacity).fill(null) ;
    this.distances = new Array(capacity).fill(0) ;   // probe distance
  }
  _hash(key) {
    const s = String(key) ;
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  put(key, value) {
    if (this.size / this.capacity > 0.7) this._resize() ;
    let idx = this._hash(key) ;
    let dist = 0 ;
    let currentKey = key, currentValue = value ;
    while (true) {
      if (this.keys[idx] === null) {
        this.keys[idx] = currentKey ;
        this.values[idx] = currentValue ;
        this.distances[idx] = dist ;
        this.size++ ;
        return ;
      }
      if (this.keys[idx] === currentKey) {
        this.values[idx] = currentValue ;
        return ;
      }
      // Robin Hood: if our distance > occupant's distance, swap
      if (dist > this.distances[idx]) {
        [this.keys[idx], currentKey] = [currentKey, this.keys[idx]] ;
        [this.values[idx], currentValue] = [currentValue, this.values[idx]] ;
        [this.distances[idx], dist] = [dist, this.distances[idx]] ;
      }
      idx = (idx + 1) % this.capacity ;
      dist++ ;
    }
  }
  get(key) {
    let idx = this._hash(key) ;
    let dist = 0 ;
    while (this.keys[idx] !== null) {
      if (this.keys[idx] === key) return this.values[idx] ;
      if (dist > this.distances[idx]) return undefined ;   // early exit — Robin Hood property
      idx = (idx + 1) % this.capacity ;
      dist++ ;
    }
    return undefined ;
  }
  _resize() {
    const oldK = this.keys, oldV = this.values ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.keys = new Array(this.capacity).fill(null) ;
    this.values = new Array(this.capacity).fill(null) ;
    this.distances = new Array(this.capacity).fill(0) ;
    for (let i = 0; i < oldK.length; i++) {
      if (oldK[i] !== null) this.put(oldK[i], oldV[i]) ;
    }
  }
}
const rhh = new RobinHoodHashTable() ;
rhh.put("alice", 30) ;
rhh.put("bob", 25) ;
console.log(rhh.get("alice")) ;  // 30

// DEMO — CUCKOO HASHING (two tables, two hash functions):
class CuckooHashTable {
  constructor(capacity = 8) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.table1 = new Array(capacity).fill(null) ;
    this.table2 = new Array(capacity).fill(null) ;
  }
  _hash1(key) {
    const s = String(key) ;
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  _hash2(key) {
    const s = String(key) ;
    let h = 2166136261 ;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0 ;
    return h % this.capacity ;
  }
  put(key, value) {
    if (this.size >= this.capacity) { this._resize() ; return this.put(key, value) ; }
    let currentKey = key, currentValue = value ;
    let table = this.table1, hash = this._hash1.bind(this) ;
    const maxKicks = this.capacity * 2 ;
    let kicks = 0 ;
    while (true) {
      const idx = hash(currentKey) ;
      if (table[idx] === null) {
        table[idx] = { key: currentKey, value: currentValue } ;
        this.size++ ;
        return ;
      }
      // Kick the occupant to the other table
      const displaced = table[idx] ;
      table[idx] = { key: currentKey, value: currentValue } ;
      currentKey = displaced.key ;
      currentValue = displaced.value ;
      table = table === this.table1 ? this.table2 : this.table1 ;
      hash = hash === this._hash1.bind(this) ? this._hash2.bind(this) : this._hash1.bind(this) ;
      kicks++ ;
      if (kicks > maxKicks) { this._resize() ; return this.put(currentKey, currentValue) ; }
    }
  }
  get(key) {
    const i1 = this._hash1(key) ;
    const e1 = this.table1[i1] ;
    if (e1 && e1.key === key) return e1.value ;
    const i2 = this._hash2(key) ;
    const e2 = this.table2[i2] ;
    if (e2 && e2.key === key) return e2.value ;
    return undefined ;   // O(1) WORST CASE — only two lookups!
  }
  _resize() {
    const old1 = this.table1, old2 = this.table2 ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.table1 = new Array(this.capacity).fill(null) ;
    this.table2 = new Array(this.capacity).fill(null) ;
    for (const entry of old1) if (entry) this.put(entry.key, entry.value) ;
    for (const entry of old2) if (entry) this.put(entry.key, entry.value) ;
  }
}
const cu = new CuckooHashTable() ;
cu.put("alice", 30) ;
cu.put("bob", 25) ;
console.log(cu.get("alice")) ;  // 30


//============= 12. COMPARISON OF COLLISION RESOLUTION TECHNIQUES =========================================

// TECHNIQUE         | GET (avg)      | GET (worst) | PUT (avg)      | DELETE    | CACHE  | SPACE     | NOTES
// ------------------|----------------|-------------|----------------|-----------|--------|-----------|-------------------------
// Separate chaining | O(1 + α)       | O(n)        | O(1 + α)       | O(1 + α)  | poor   | O(n + m)  | simple; α can > 1
// Linear probing    | O(1 + 1/(1-α)²)| O(n)        | O(1 + 1/(1-α)²)| O(1 + 1/(1-α)²) | GOOD | O(m)  | primary clustering
// Quadratic probing | O(1 + 1/(1-α)) | O(n)        | O(1 + 1/(1-α)) | O(1 + 1/(1-α)) | good | O(m)    | secondary clustering
// Double hashing    | O(1 + 1/(1-α)) | O(n)        | O(1 + 1/(1-α)) | O(1 + 1/(1-α)) | fair | O(m)    | best open addressing
// Robin Hood        | O(1 + 1/(1-α)) | O(log n)*   | O(1 + 1/(1-α)) | O(1 + 1/(1-α)) | GOOD | O(m)    | low variance; no tombstones
// Cuckoo hashing    | O(1)           | O(1)        | O(1) amortized | O(1)      | good   | O(2m)     | two tables; α < 0.5
// Hopscotch         | O(1 + H)       | O(n)        | O(1 + H)       | O(1 + H)  | GOOD   | O(m)      | neighborhood bitmap
// Swiss table       | O(1 + 1/(1-α)) | O(n)        | O(1 + 1/(1-α)) | O(1 + 1/(1-α)) | BEST | O(m)  | SIMD; 16-way group
//
// (* Robin Hood worst case O(log n) for random keys; deterministic worst O(n))
//
// COMPARISON SUMMARY:
//
// SEPARATE CHAINING vs OPEN ADDRESSING:
//   - Chaining:    simple, tolerant of high α, easy deletion, but pointer-chasing (cache misses)
//   - Open addr.:  cache-friendly (contiguous), but tombstones and clustering
//   - For SMALL entries and cache-sensitive workloads: open addressing WINS
//   - For large entries or high churn (many deletes):  chaining is simpler
//
// LINEAR vs QUADRATIC vs DOUBLE HASHING:
//   - Linear:      fastest constant factor (bitwise operations), primary clustering
//   - Quadratic:   fewer clusters, but may not cover all slots, needs prime capacity
//   - Double:      best distribution, more computation per probe, needs prime capacity
//   - For small α (< 0.5): all are fast; linear often wins in practice due to cache
//
// ROBIN HOOD vs LINEAR:
//   - Robin Hood:  lower variance in probe lengths, O(log n) worst for random keys
//   - Robin Hood:  needs backward-shift deletion (no tombstones) — more complex
//   - Linear:      simpler, but worst-case probe length can be O(n)
//   - For heavy deletes: linear with tombstones is simpler; Robin Hood needs care
//
// CUCKOO vs OTHER:
//   - Cuckoo:      O(1) WORST-CASE lookup (only two table accesses!)
//   - Cuckoo:      α must be < 0.5, uses 2× space, insertion can cycle (rehash)
//   - Cuckoo:      great for lookup-heavy workloads (routers, caches)
//   - For insert-heavy: open addressing / chaining is simpler
//
// SWISS TABLE vs CLASSIC:
//   - Swiss table:  SIMD scanning — ~2-5× faster in practice
//   - Swiss table:  complex implementation (SIMD intrinsics, control bytes)
//   - Used by:      Abseil (C++), hashbrown (Rust), Python 3.11+
//   - For JS:       not directly applicable (no SIMD in pure JS; use typed arrays + manual)
//
// DECISION GUIDE:
//   General-purpose hash table:       separate chaining OR Swiss table
//   Memory-sensitive, small entries:  open addressing (linear probing)
//   Cache-sensitive, lookup-heavy:    Robin Hood or Swiss table
//   O(1) WORST-CASE lookup:           cuckoo hashing
//   Many deletes:                     chaining (easy) or Robin Hood (backward-shift)
//   Distributed / concurrent:         consistent hashing / concurrent skip list
//   Adversarial input (security):     SipHash (randomized) + chaining
//   High α (α > 0.75):                chaining (open addressing degrades fast)
//   Low α (α < 0.5):                  open addressing (faster, cache-friendly)
//
// IN JAVASCRIPT:
//   - V8's Map/Set:  Swiss-table-like (actually a combination of hash table + order list)
//     Uses randomized hashing (SipHash-like) for strings to prevent DoS.
//   - Object:        hidden classes (shapes) + property backing store
//     Not a classic hash table for fixed-shape objects; falls back to dictionary mode
//     for dynamic keys (which is a hash table).
//   - No built-in ordered hash table; no built-in cuckoo/robin-hood.
//   - For custom needs: implement chaining or linear probing (simplest).


//============= 13. HOW HASHING GETS O(1) COMPLEXITY =========================================

// THE CLAIM: hash table get/put/delete are O(1) AVERAGE.
// Why? Because the hash function COMPUTES the location directly — no searching.
//
// DETAILED ANALYSIS:
//
// 13.1 IDEAL CASE (NO COLLISIONS):
//   - get(k):  compute hash(k), access table[hash(k) % m] — ONE operation!
//   - Time:    O(1) — constant time, independent of n
//   - This is the "dream" — no comparisons, no searching
//
// 13.2 REALISTIC CASE (WITH COLLISIONS — SEPARATE CHAINING):
//   - Suppose the hash function distributes keys UNIFORMLY across m slots.
//   - With n keys, the expected number of keys per slot is n/m = α (load factor).
//   - A lookup scans the chain at hash(k) % m — expected length α.
//   - Time: O(1 + α) — hash computation O(1) + chain scan O(α).
//   - If α is bounded (e.g., α ≤ 0.75), then O(1 + α) = O(1) — CONSTANT!
//   - The "1" is the constant work: hash computation + array access.
//   - The "α" is the expected chain scan — also constant when α is bounded.
//   - So the AVERAGE is O(1), even though each individual operation may scan a chain.
//
// 13.3 REALISTIC CASE (OPEN ADDRESSING):
//   - Average probes for a successful search (linear probing): ~ (1/2)(1 + 1/(1-α))
//   - Average probes for an unsuccessful search: ~ (1/2)(1 + 1/(1-α)²)
//   - When α is bounded (e.g., α ≤ 0.5), these are CONSTANTS (~1.5 and ~2.5).
//   - So O(1) average, with a constant that depends on α.
//   - When α → 1, probes grow to ∞ — hence the need to rehash before α gets too high.
//
// 13.4 WHY THE AVERAGE IS O(1) — THE FORMAL ARGUMENT:
//   - Assume SIMPLE UNIFORM HASHING (SUHA): each key is equally likely to hash to
//     any of the m slots, independently.
//   - Under SUHA, the expected chain length is α = n/m.
//   - The expected number of comparisons in a lookup is 1 + α/2 (for a hit) or
//     α (for a miss) — both O(1) when α is bounded.
//   - SUHA is an IDEALIZATION (real hash functions aren't perfectly uniform),
//     but good hash functions approximate it well.
//   - UNIVERSAL HASHING provides a family of hash functions where, for any pair
//     of distinct keys, the probability of collision is ≤ 1/m.
//     This gives provable O(1) expected time without assuming SUHA.
//
// 13.5 WHY THE WORST CASE IS O(n):
//   - If ALL n keys collide to the same slot, the chain has length n — lookup O(n).
//   - This can happen with:
//     * A bad hash function (e.g., h(k) = 0, or h(k) = k % 10 for multiples of 10)
//     * ADVERSARIAL input (attacker crafts colliding keys — hash flooding)
//     * Extreme bad luck (astronomically unlikely for good hashes)
//   - MITIGATION:
//     * GOOD hash function (uniform, avalanche)
//     * RANDOMIZED hashing (SipHash, random seed per run) — prevents adversarial
//     * Rehashing when α exceeds threshold — keeps chains short
//     * CUCKOO hashing gives O(1) WORST CASE (two tables, two hashes)
//
// 13.6 AMORTIZED ANALYSIS OF RESIZING:
//   - When α exceeds threshold, resize to 2m and rehash all n entries — O(n).
//   - This is expensive for ONE insert, but happens only every ~n/2 inserts.
//   - Total resize cost over n inserts: O(1 + 2 + 4 + ... + n) = O(n).
//   - Amortized per insert: O(n)/n = O(1).
//   - GEOMETRIC growth (doubling) is essential — linear growth (m+1) would be
//     O(n) per insert amortized.
//
// 13.7 SUMMARY — WHY O(1):
//   - The HASH FUNCTION computes the location directly — no search needed.
//   - COLLISIONS are handled in O(1) expected time (bounded chain / probe length).
//   - RESIZING is amortized O(1) per operation (geometric growth).
//   - WORST CASE is O(n) (adversarial), but AVERAGE is O(1) with good hash.
//   - CUCKOO hashing achieves O(1) WORST CASE for lookups.
//   - This is the magic of hashing: TIME (O(1)) bought with SPACE (m > n) and
//     LOSS OF ORDER (no sorted iteration).
//
// 13.8 WHAT BREAKS O(1):
//   - Bad hash function (clustering, adversarial collisions) -> O(n)
//   - Load factor too high (α → 1 for open addressing) -> O(n)
//   - Poor collision resolution (all keys in one chain) -> O(n)
//   - Mutable keys (hash changes after insertion) -> keys become unreachable
//   - No resizing (table fills up, probes loop forever) -> O(n)
//   - Hash flooding (DoS) -> use randomized hashing
//   - Cuckoo cycles (insertion fails) -> rehash; amortized O(1) still holds
//   - Hash collisions in cryptographic hashes (MD5, SHA-1 broken) -> not a hash-table issue,
//     but shows hash functions can be attacked; for hash tables, use SipHash


//============= 14. HASHING TECHNIQUES =========================================

// "HASHING TECHNIQUES" in textbooks usually refers to the HASH FUNCTION METHODS
// (division, multiplication, mid-square, folding) AND/OR the COLLISION RESOLUTION
// techniques (already covered in Sections 10–12). Here are the HASH FUNCTION METHODS:
//
// 14.1 DIVISION METHOD:
//   h(k) = k % m
//   - Choose m to be a PRIME not close to a power of 2
//   - Simple, fast (modulo operation)
//   - Works well when keys are uniformly distributed
//   - BAD for keys that are multiples of m (all hash to 0)
//   - BAD when m is a power of 2 (only low bits matter)
//   - Example: m = 17, k = 42 -> h(42) = 42 % 17 = 8
//
// 14.2 MULTIPLICATION METHOD:
//   h(k) = floor(m * ((k * A) mod 1))   where 0 < A < 1
//   - A = (√5 - 1)/2 ≈ 0.6180339887... (Knuth's golden ratio recommendation)
//   - Works for ANY m (doesn't need prime)
//   - Good for keys with patterns (e.g., sequential integers)
//   - Example: m = 16, A = 0.618, k = 42:
//     k*A = 25.9568, mod 1 = 0.9568, m*0.9568 = 15.3088, floor = 15
//   - In practice: h(k) = ((k * 2654435769) >>> 0) % m with m = power of 2
//     (the constant is 2^32 * golden ratio)
//
// 14.3 MID-SQUARE METHOD:
//   h(k) = middle digits of k²
//   - Square the key, extract middle digits as the hash
//   - Good distribution for keys with many leading/trailing zeros
//   - Rarely used in modern hash tables (slower than division/multiplication)
//   - Example: k = 1234, k² = 1522756, middle 3 digits = 227
//
// 14.4 FOLDING METHOD:
//   - Split the key into equal-sized parts, ADD or MULTIPLY them
//   - Example: k = 123456789, parts = [123, 456, 789], sum = 1368 -> h = 368
//   - Good for large keys (e.g., credit card numbers, IDs)
//   - Simple and fast
//
// 14.5 POLYNOMIAL ROLLING HASH (for strings):
//   h(s) = (s[0]*p^(L-1) + s[1]*p^(L-2) + ... + s[L-1]*p^0) mod m
//   - p = 31 (or 33, 37, 131) — prime, odd
//   - Works for variable-length strings
//   - Rolling: h(s[i+1..]) can be updated in O(1) from h(s[i..]) — used by Rabin-Karp
//   - Example: "abc" -> 97*31² + 98*31 + 99 = 97*961 + 3038 + 99 = 93217 + 3038 + 99 = 96354
//   - In JS: h = (h * 31 + c) >>> 0
//
// 14.6 DJB2 HASH (Bernstein):
//   h = 5381;  for each c: h = h * 33 + c
//   - Simple, fast, good distribution for most strings
//   - Used by many implementations
//   - Variant: djb2a (XOR instead of add) — better distribution
//
// 14.7 FNV-1a HASH:
//   h = 2166136261;  for each c: h = (h ^ c) * 16777619
//   - Fast, excellent distribution
//   - Used by many systems (e.g., DNS servers, hash tables)
//   - 32-bit and 64-bit variants
//
// 14.8 MURMURHASH:
//   - Fast, non-cryptographic hash function
//   - Excellent distribution, avalanche property
//   - Variants: MurmurHash2, MurmurHash3 (32/128-bit)
//   - Used by: Cassandra, Hadoop, Redis (for dict hashing), many databases
//   - NOT cryptographically secure (but that's fine for hash tables)
//
// 14.9 SIPHASH:
//   - Cryptographically secure (keyed) hash function
//   - Designed by Aumasson and Bernstein (2012)
//   - 64-bit and 128-bit variants
//   - Used by: V8 (for strings in Map/Set), Redis, Rust (std)
//   - Resistant to hash flooding (attacker can't predict collisions without the key)
//   - Slower than MurmurHash but still fast (~1 GB/s)
//
// 14.10 CRC32:
//   - Cyclic redundancy check — fast checksum
//   - Good for integrity (detect bit flips), NOT for hash tables (poor distribution)
//   - Used in: ZIP, Ethernet, PNG
//
// 14.11 CRYPTOGRAPHIC HASHES (SHA-256, SHA-512, BLAKE2, MD5):
//   - Collision-resistant, one-way
//   - Used for: password storage, digital signatures, integrity, blockchain
//   - NOT for hash tables — too slow, overkill
//   - MD5 and SHA-1 are broken (collisions found) — don't use for security
//   - SHA-256 is the current standard; BLAKE2/BLAKE3 are faster alternatives
//
// 14.12 UNIVERSAL HASHING:
//   - A FAMILY H of hash functions such that for any two distinct keys k1 ≠ k2,
//     the probability over a random h ∈ H that h(k1) === h(k2) is ≤ 1/m.
//   - Pick a random h from the family at runtime — prevents adversarial collisions.
//   - Example family: h_{a,b}(k) = ((a*k + b) mod p) mod m, with p prime > |U|
//   - Provably O(1) expected time even for adversarial input.
//   - Used in: theoretical analysis, some practical randomized hash tables.
//
// 14.13 CONSISTENT HASHING (distributed systems):
//   - Distributes keys across a dynamic set of nodes (servers).
//   - When a node joins/leaves, only ~1/n keys are remapped (not all keys).
//   - Uses a hash ring (keys and nodes hashed onto a circle).
//   - Used by: DynamoDB, Cassandra, CDNs, distributed caches.
//   - NOT a hash table for single-machine use — it's for SHARDING across nodes.
//
// 14.14 PERFECT HASHING:
//   - For STATIC keys (known in advance), build a hash function with NO collisions.
//   - Two-level hashing: first hash to a bucket, second hash within the bucket.
//   - Time: O(1) WORST CASE for lookup; O(n) to build.
//   - Used by: compilers (keyword lookup), network routers, some embedded systems.
//   - Variants: FKS perfect hashing (Fredman-Komlós-Szemerédi, 1984).
//
// 14.15 RABIN-KARP ROLLING HASH (for strings / pattern matching):
//   - Uses a rolling hash to compare pattern with each window in O(1) per shift.
//   - h(s[i..i+m-1]) = (s[i]*p^(m-1) + ... + s[i+m-1]) mod q
//   - Next window: h' = (h - s[i]*p^(m-1)) * p + s[i+m]  (O(1) update)
//   - Verify on hash match to avoid false positives.
//   - Used in: string searching, plagiarism detection, rsync.
//
// DEMO — DIVISION METHOD:
function hashDivision(k, m) { return k % m ; }
console.log(hashDivision(42, 17)) ;  // 8

// DEMO — MULTIPLICATION METHOD:
function hashMultiplication(k, m) {
  const A = 0.6180339887498949 ;   // golden ratio conjugate
  return Math.floor(m * ((k * A) % 1)) ;
}
console.log(hashMultiplication(42, 16)) ;  // 15

// DEMO — MID-SQUARE:
function hashMidSquare(k) {
  const sq = k * k ;
  const s = String(sq) ;
  const mid = Math.floor(s.length / 2) ;
  return parseInt(s.slice(Math.max(0, mid - 1), mid + 2), 10) % 1000 ;
}
console.log(hashMidSquare(1234)) ;  // 227

// DEMO — FOLDING:
function hashFolding(k, size = 1000) {
  const s = String(k) ;
  let sum = 0 ;
  for (let i = 0; i < s.length; i += 3) {
    sum += parseInt(s.slice(i, i + 3), 10) ;
  }
  return sum % size ;
}
console.log(hashFolding(123456789)) ;  // 368

// DEMO — POLYNOMIAL ROLLING HASH (djb2):
function hashDjb2(s) {
  let h = 5381 ;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
  return h ;
}
console.log(hashDjb2("hello")) ;   // 261238937

// DEMO — FNV-1a:
function hashFnv1a(s) {
  let h = 0x811c9dc5 ;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i) ;
    h = Math.imul(h, 0x01000193) >>> 0 ;
  }
  return h ;
}
console.log(hashFnv1a("hello")) ;   // 1335831723

// DEMO — UNIVERSAL HASHING FAMILY (h_{a,b}(k) = ((a*k + b) mod p) mod m):
function makeUniversalHash(p, m) {
  const a = 1 + Math.floor(Math.random() * (p - 1)) ;
  const b = Math.floor(Math.random() * p) ;
  return (k) => ((a * k + b) % p) % m ;
}
const uh = makeUniversalHash(1_000_000_007, 1024) ;
console.log(uh(42), uh(43), uh(44)) ;   // well-distributed random-looking values

// DEMO — CONSISTENT HASHING RING (simplified):
class ConsistentHashRing {
  constructor(nodes = [], replicas = 3) {
    this.ring = new Map() ;
    this.sortedKeys = [] ;
    this.replicas = replicas ;
    nodes.forEach(n => this.addNode(n)) ;
  }
  _hash(str) {
    let h = 5381 ;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0 ;
    return h ;
  }
  addNode(node) {
    for (let i = 0; i < this.replicas; i++) {
      const key = this._hash(`${node}:${i}`) ;
      this.ring.set(key, node) ;
      this.sortedKeys.push(key) ;
    }
    this.sortedKeys.sort((a, b) => a - b) ;
  }
  getNode(key) {
    const h = this._hash(key) ;
    const idx = this._upperBound(h) ;
    const ringKey = this.sortedKeys[idx % this.sortedKeys.length] ;
    return this.ring.get(ringKey) ;
  }
  _upperBound(target) {
    let lo = 0, hi = this.sortedKeys.length ;
    while (lo < hi) {
      const mid = (lo + hi) >> 1 ;
      if (this.sortedKeys[mid] < target) lo = mid + 1 ;
      else hi = mid ;
    }
    return lo ;
  }
}
const ring = new ConsistentHashRing(["server1", "server2", "server3"]) ;
console.log(ring.getNode("user:42")) ;   // some server — deterministic
console.log(ring.getNode("user:43")) ;   // maybe same, maybe different


//============= 15. BLOOM FILTERS =========================================

// A BLOOM FILTER is a SPACE-EFFICIENT, PROBABILISTIC data structure for MEMBERSHIP
// testing: "is x in the set?" It uses a BIT ARRAY of m bits and k independent
// hash functions.
//
// OPERATIONS:
//   add(x):
//     for each of k hash functions h_i:
//       bits[h_i(x) % m] = 1
//
//   contains(x):
//     for each of k hash functions h_i:
//       if bits[h_i(x) % m] === 0: return FALSE (definitely not present)
//     return TRUE (MAYBE present — could be a false positive)
//
// KEY PROPERTIES:
//   - NO FALSE NEGATIVES:   if contains(x) === false, x is DEFINITELY not in the set
//   - FALSE POSITIVES:      if contains(x) === true, x MAY OR MAY NOT be in the set
//   - NO DELETION:          cannot remove elements (would require clearing bits that
//                           might be shared with other elements — see counting bloom filter)
//   - O(k) time per operation — independent of set size
//   - O(m) SPACE — independent of set size (bits, not entries)
//   - Cannot list/iterate elements (only membership queries)
//
// FALSE POSITIVE PROBABILITY:
//   p ≈ (1 - e^(-kn/m))^k
//   where n = number of inserted elements, m = bits, k = hash functions.
//   Optimal k = (m/n) * ln(2) ≈ 0.693 * (m/n)
//   At optimal k, false positive rate ≈ (0.6185)^(m/n) ≈ 2^(-0.693 * m/n)
//   Example: m/n = 10 bits/element -> p ≈ 0.8%
//            m/n = 20 bits/element -> p ≈ 0.006%
//            m/n = 30 bits/element -> p ≈ 0.00004%
//
// USE CASES:
//   - CACHE ADMISSION: "is this item in cache?" — a false positive wastes a cache miss
//     (costs little), a false negative would be catastrophic (so Bloom is ideal)
//   - DATABASE INDEXING: avoid disk reads for keys that don't exist (SSTables in
//     LevelDB, RocksDB, Cassandra)
//   - BLOCKLISTS: check if a URL/hash is in a malicious set — memory-efficient
//   - SPAM FILTERS: check if a message hash is known spam
//   - NETWORK ROUTING: check if a prefix is in the routing table
//   - DEDUPLICATION: "have I seen this URL before?" (with small error rate)
//   - BITCOIN: SPV clients use Bloom filters to request relevant transactions
//   - CRYPTOGRAPHIC: password breach check (Have I Been Pwned uses k-anonymity + Bloom-like)
//
// VARIANTS:
//   - COUNTING BLOOM FILTER:     each bit is a counter (supports deletion)
//   - SCALABLE BLOOM FILTER:     grows when full (multiple filters in sequence)
//   - CUCKOO FILTER:             better than Bloom (lower false positives, supports deletion)
//   - QUOTIENT FILTER:           space-efficient variant (used by RocksDB)
//   - XOR FILTER:                static variant (better space efficiency)
//   - BLOOMIER:                  per-element bit selection (better than Bloom)
//
// BLOOM FILTER vs HASH TABLE:
//   - Bloom:  O(m) bits, O(k) time, no false negatives, some false positives,
//             no deletion, no iteration, no values
//   - Hash:   O(n) entries, O(1) time, exact, supports delete, iterate, values
//   - Bloom is ~10× more space-efficient for membership-only workloads
//
// DEMO — BLOOM FILTER:

class BloomFilter {
  constructor(sizeBits = 1024, numHashes = 3) {
    this.size = sizeBits ;
    this.k = numHashes ;
    this.bits = new Uint8Array(sizeBits) ;   // m bits
  }
  _hashes(str) {
    // Generate k hash values via double hashing (h1 + i*h2)
    let h1 = 0, h2 = 0 ;
    for (let i = 0; i < str.length; i++) {
      h1 = (h1 * 31 + str.charCodeAt(i)) >>> 0 ;
      h2 = (h2 * 37 + str.charCodeAt(i) + 1) >>> 0 ;
    }
    const out = [] ;
    for (let i = 0; i < this.k; i++) {
      out.push((h1 + i * h2) % this.size) ;
    }
    return out ;
  }
  add(str) {
    for (const h of this._hashes(str)) this.bits[h] = 1 ;
  }
  contains(str) {
    for (const h of this._hashes(str)) {
      if (this.bits[h] === 0) return false ;   // definitely absent
    }
    return true ;   // MAYBE present (false positive possible)
  }
}
const bf = new BloomFilter(1024, 3) ;
["alice", "bob", "carol"].forEach(x => bf.add(x)) ;
console.log(bf.contains("alice")) ;   // true (definitely present — no false negatives)
console.log(bf.contains("bob")) ;     // true
console.log(bf.contains("dave")) ;    // false (probably absent; could be a false positive)

// DEMO — COUNTING BLOOM FILTER (supports deletion):
class CountingBloomFilter {
  constructor(sizeBits = 1024, numHashes = 3) {
    this.size = sizeBits ;
    this.k = numHashes ;
    this.counts = new Uint8Array(sizeBits) ;   // counters (0..255)
  }
  _hashes(str) {
    let h1 = 0, h2 = 0 ;
    for (let i = 0; i < str.length; i++) {
      h1 = (h1 * 31 + str.charCodeAt(i)) >>> 0 ;
      h2 = (h2 * 37 + str.charCodeAt(i) + 1) >>> 0 ;
    }
    const out = [] ;
    for (let i = 0; i < this.k; i++) out.push((h1 + i * h2) % this.size) ;
    return out ;
  }
  add(str) { for (const h of this._hashes(str)) this.counts[h]++ ; }
  delete(str) {
    for (const h of this._hashes(str)) {
      if (this.counts[h] > 0) this.counts[h]-- ;
    }
  }
  contains(str) {
    for (const h of this._hashes(str)) if (this.counts[h] === 0) return false ;
    return true ;
  }
}
const cbf = new CountingBloomFilter(1024, 3) ;
cbf.add("alice") ; cbf.add("bob") ;
console.log(cbf.contains("alice")) ;  // true
cbf.delete("alice") ;
console.log(cbf.contains("alice")) ;  // false (deletion works)

// DEMO — BLOOM FILTER FALSE POSITIVE RATE ESTIMATION:
function estimateFalsePositiveRate(m, k, n) {
  // p ≈ (1 - e^(-k*n/m))^k
  return Math.pow(1 - Math.exp(-k * n / m), k) ;
}
console.log(estimateFalsePositiveRate(1000, 3, 100)) ;   // ~0.023 (2.3%)
console.log(estimateFalsePositiveRate(1000, 7, 100)) ;   // ~0.008 (0.8%)
// Optimal k for m=1000, n=100: k = (1000/100) * ln(2) ≈ 6.93 -> k=7


//============= 16. HASHING IN JAVASCRIPT — BUILT-INS =========================================

// JAVASCRIPT'S BUILT-IN HASH-BASED STRUCTURES:
//
// 1. OBJECT:
//    - Keys: strings and symbols (numbers coerced to strings)
//    - Hidden classes (shapes) for fixed-shape objects (V8 optimization)
//    - Dictionary mode (hash table) for dynamic keys
//    - Integer-like keys iterated in ASCENDING order; strings in insertion order
//    - Prototype chain: inherited properties are visible
//    - Use Object.create(null) for a clean hash table (no prototype)
//
// 2. MAP:
//    - Any key type (objects, functions, NaN, etc.)
//    - Preserves insertion order (spec-guaranteed)
//    - O(1) average get/set/has/delete
//    - V8 uses SipHash-like randomized hashing for strings (DoS-resistant)
//    - SameValueZero equality: NaN === NaN (in Map), -0 === +0
//
// 3. SET:
//    - Unique values, any type
//    - O(1) average has/add/delete
//    - Preserves insertion order
//
// 4. WEAKMAP / WEAKSET:
//    - Keys/values MUST be objects
//    - Weak references — entries GC'd when key is unreachable
//    - NOT iterable (no size, keys, forEach)
//    - Use for per-object metadata without memory leaks
//
// 5. TYPED ARRAYS / ARRAY:
//    - Not hash tables — sequential arrays. O(n) indexOf/includes.
//    - For small n (< 32), linear scan may beat a hash table (constant factors).
//    - Use Set/Map for O(1) membership/lookup on large collections.
//
// 6. OBJECT vs MAP CHOICE:
//    - Fixed schema, known string keys: Object (V8 hidden classes optimize)
//    - Dynamic keys, any key type: Map
//    - JSON serialization: Object (JSON.stringify works natively)
//    - Membership only: Set
//    - Per-object metadata: WeakMap
//    - Frequent delete: Map (Object delete deoptimizes)
//    - Need .size: Map (Object needs Object.keys().length)
//
// PERFORMANCE NOTES:
//    - Map is generally faster than Object for dynamic keys
//    - Object is faster for fixed-shape records (V8 hidden classes)
//    - Set.has is O(1); Array.includes is O(n)
//    - Converting Array to Set for many lookups: new Set(arr)
//    - For integer keys in small range: a plain array indexed by the key is
//      the fastest "hash table" (direct-address table) — O(1) WORST case
//    - For object keys: Map uses identity; two different objects with identical
//      properties are different keys. Use a serializer for structural equality.
//
// DEMO — BUILT-IN MAP:
const map = new Map() ;
map.set("alice", 30) ;
map.set("bob", 25) ;
map.set(42, "answer") ;
console.log(map.get("alice")) ;     // 30
console.log(map.get(42)) ;          // "answer"
console.log(map.has("carol")) ;     // false
console.log(map.size) ;             // 3
console.log([...map.keys()]) ;      // ["alice", "bob", 42] (insertion order)

// DEMO — BUILT-IN SET:
const set = new Set([1, 2, 2, 3, 1]) ;
console.log(set.size) ;             // 3
console.log(set.has(2)) ;           // true
console.log([...set]) ;             // [1, 2, 3]

// DEMO — WEAKMAP (per-object metadata):
const privateData = new WeakMap() ;
const user = { id: 1, name: "Alice" } ;
privateData.set(user, { passwordHash: "...", sessionToken: "..." }) ;
console.log(privateData.get(user)) ;   // { passwordHash: "...", sessionToken: "..." }
// When user is discarded, the entry is GC'd — no memory leak.

// DEMO — DIRECT-ADDRESS TABLE (fastest for small integer keys):
const directTable = [] ;
directTable[42] = "answer" ;        // array as a sparse hash table
console.log(directTable[42]) ;      // "answer"
// For a DENSE integer universe [0, maxVal], a plain array is the fastest hash table
// (O(1) WORST case, no collisions!). Use when maxVal is small and bounded.

// DEMO — FREQUENCY COUNTING (classic hash table use):
function countFrequency(arr) {
  const freq = new Map() ;
  for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1) ;
  return freq ;
}
console.log([...countFrequency(["a", "b", "a", "c", "b", "a"])]) ;
// [["a",3],["b",2],["c",1]]

// DEMO — DEDUPLICATION:
const duplicates = [1, 2, 2, 3, 1, 4, 5, 5] ;
console.log([...new Set(duplicates)]) ;   // [1, 2, 3, 4, 5]

// DEMO — MEMOIZATION:
function memoize(fn) {
  const cache = new Map() ;
  return function(...args) {
    const key = JSON.stringify(args) ;
    if (cache.has(key)) return cache.get(key) ;
    const result = fn.apply(this, args) ;
    cache.set(key, result) ;
    return result ;
  } ;
}
const fib = memoize((n) => n <= 1 ? n : fib(n - 1) + fib(n - 2)) ;
console.log(fib(40)) ;   // 102334155 (fast, memoized)


//============= 17. COMMON PITFALLS (ALL HASHING) =========================================

// 1.  BAD HASH FUNCTION (e.g., h(k) = 0, h(k) = k % 10 for multiples of 10) -> O(n)
// 2.  HASH FUNCTION NOT DETERMINISTIC (e.g., includes Math.random()) -> lookups fail
// 3.  HASH FUNCTION INCONSISTENT WITH EQUALITY (a === b but hash(a) ≠ hash(b)) -> bugs
// 4.  MUTABLE KEYS: changing a key's fields after insertion breaks lookup
//     (in JS Map, keys are compared by identity — mutating fields is fine;
//      but in custom hash tables that hash fields, it breaks)
// 5.  OBJECT KEY COERCION: obj[1] and obj["1"] are the SAME key (numbers -> strings)
// 6.  OBJECT KEY COERCION: obj[{a:1}] -> obj["[object Object]"] — silent collision!
// 7.  PROTOTYPE POLLUTION: obj.toString is inherited — use Object.create(null) or Map
// 8.  INTEGER-LIKE OBJECT KEYS ARE SORTED: {10:"a",2:"b"}.keys() -> ["2","10"] (numeric!)
// 9.  MAP KEY EQUALITY: NaN === NaN in Map (SameValueZero), but NaN !== NaN with ===
// 10. MAP OBJECT KEYS: {a:1} and {a:1} are DIFFERENT keys (identity, not structural)
//     -> use a serializer or a custom key class
// 11. WEAKMAP KEYS MUST BE OBJECTS: weakMap.set("str", 1) throws TypeError
// 12. WEAKMAP NOT ITERABLE: no .size, no .keys(), no forEach
// 13. HASH TABLE LOAD FACTOR: MUST resize before α exceeds threshold (else O(n))
// 14. OPEN ADDRESSING: MUST keep α < 1 (table full -> infinite probe loop!)
// 15. OPEN ADDRESSING DELETE: MUST use tombstones (or backward-shift) — null breaks probe chains
// 16. TOMBSTONE ACCUMULATION: after many deletes, table fills with tombstones — rehash!
// 17. QUADRATIC PROBING: may not visit all slots — use prime capacity
// 18. DOUBLE HASHING: step must be coprime with m — use prime m, step in [1, m-1]
// 19. RESIZE REHASH: must re-insert ALL entries (not just copy arrays — indices change!)
// 20. RESIZE IN OPEN ADDRESSING: must skip tombstones when rehashing
// 21. HASH FLOODING (DoS): adversarial keys all collide -> O(n) lookup
//     -> use randomized hashing (SipHash) or universal hashing
// 22. CRYPTOGRAPHIC HASHES FOR HASH TABLES: SHA-256 is 1000× slower than MurmurHash
//     -> use fast non-cryptographic hashes (MurmurHash, SipHash, FNV)
// 23. MD5/SHA-1 BROKEN: collisions found — never use for security
// 24. BLOOM FILTER: false positives — contains() === true does NOT mean definitely present
// 25. BLOOM FILTER: NO false negatives — contains() === false means definitely absent
// 26. BLOOM FILTER: CANNOT DELETE (use counting Bloom filter)
// 27. BLOOM FILTER: size estimation — use m/n ≈ 10 bits/element for ~1% false positives
// 28. BLOOM FILTER: k too high -> slow; k too low -> high false positives
//     -> optimal k = (m/n) * ln(2)
// 29. CONSISTENT HASHING: virtual nodes (replicas) needed for balance
// 30. CUCKOO HASHING: α must be < 0.5; insertion can cycle -> rehash
// 31. ROBIN HOOD: backward-shift deletion is tricky — bugs cause lookup failures
// 32. SEPARATE CHAINING: linked list nodes are separate allocations — cache-unfriendly
// 33. SEPARATE CHAINING: bucket array can be memory-heavy for small n
// 34. LINEAR PROBING: primary clustering — long contiguous blocks form
// 35. LINEAR PROBING: worst-case probe length can be O(n) even at moderate α
// 36. SWISS TABLE: SIMD intrinsics not available in pure JS (use typed arrays + manual)
// 37. MAP/OBJECT ITERATION ORDER: Map preserves insertion order; Object integer keys sorted
// 38. JSON.STRINGIFY(Map): does NOT work — convert to array/object first
// 39. SET.HAS vs ARRAY.INCLUDES: Set is O(1), Array is O(n) — convert for many lookups
// 40. HASH TABLE vs SORTED STRUCTURE: hash gives O(1) exact, but NO range/order queries
//     -> if you need min/max/range/floor/ceiling, use a BST/B-tree/skip list instead
// 41. DIRECT-ADDRESS TABLE: O(U) space — only for small integer universes
// 42. HASH TABLE IN JS: Map is O(1) average, but worst case can be O(n) with adversarial
//     keys — V8 uses SipHash-like hashing to mitigate
// 43. DO NOT USE HASHING FOR ORDER STATISTICS: k-th smallest, median, range —
//     use selection algorithms or ordered structures
// 44. DO NOT USE HASHING FOR SORTING: hash tables don't sort — use sort or counting sort
// 45. HASHING IS NOT ENCRYPTION: never store passwords with a hash-table hash function
//     (use bcrypt/argon2/scrypt with salt for passwords)
// 46. HASH COLLISIONS IN CRYPTO: MD5/SHA-1 broken — SHA-256 or BLAKE2/BLAKE3 for security
// 47. BIRTHDAY PARADOX: with n keys, expected collisions ≈ n²/(2m) — size tables accordingly
// 48. AMORTIZED vs WORST: O(1) is AMORTIZED/AVERAGE — individual operations can be O(n)
//     (e.g., during a resize)
// 49. RESIZE COST: O(n) per resize, but geometric growth makes it O(1) amortized
//     -> linear growth (m+1) gives O(n) amortized — NEVER do this
// 50. HASH TABLE vs BLOOM FILTER: Bloom is for membership ONLY (no values), with
//     false positives — don't use Bloom when you need exact answers or values


//============= 18. QUICK REFERENCE: HASHING CONCEPTS =========================================

// CONCEPT                  | DEFINITION
// -------------------------|--------------------------------------------------------------
// Hashing                  | Mapping keys to fixed-size integers via a hash function
// Hash function            | Deterministic function h: U -> [0, m-1] (or large hash code)
// Hash table               | Array of m slots storing key-value pairs, indexed by hash
// Hash code                | The integer output of the hash function (before mod m)
// Load factor (α)          | n / m — ratio of entries to slots
// Collision                | Two distinct keys map to the same slot
// Collision resolution     | Strategy to handle collisions (chaining, open addressing)
// Separate chaining        | Each slot holds a list of entries (open hashing)
// Open addressing          | Each slot holds one entry; probe for next free slot (closed hashing)
// Linear probing           | Probe next slot (i+1) — primary clustering
// Quadratic probing        | Probe i + step² — secondary clustering
// Double hashing           | Probe i + step*hash2(k) — best distribution
// Robin Hood hashing       | Open addressing where entries steal slots from richer entries
// Cuckoo hashing           | Two tables, two hashes — O(1) worst-case lookup
// Hopscotch hashing        | Open addressing with neighborhood bitmap
// Swiss table              | SIMD-friendly open addressing (Abseil, hashbrown, Python 3.11+)
// Tombstone                | Marker for deleted slot in open addressing (preserves probe chain)
// Rehashing                | Re-inserting all entries into a new larger table
// Resize                   | Growing the table (usually 2×) when load factor exceeds threshold
// Universal hashing        | Family of hash functions with provable low collision probability
// Perfect hashing          | Static keys — collision-free hash function built offline
// Consistent hashing       | Distributed hashing — minimizes remapping when nodes change
// Hash flooding            | DoS attack: adversarial keys all collide -> O(n) lookup
// Bloom filter             | Bit array + k hashes — probabilistic membership, no false negatives
// Counting Bloom filter    | Bloom filter with counters — supports deletion
// Cuckoo filter            | Space-efficient membership filter — better than Bloom, supports delete
// SipHash                  | DoS-resistant keyed hash (V8, Redis, Rust std)
// MurmurHash               | Fast non-cryptographic hash (Cassandra, Hadoop, Redis)
// FNV-1a                   | Fast hash with good distribution (DNS, many hash tables)
// djb2                     | Simple string hash (h = h*33 + c)
// Cryptographic hash       | SHA-256, BLAKE2 — collision-resistant, one-way — NOT for hash tables
//
// HASH TABLE COMPLEXITY:
//   get/put/delete:  O(1) average, O(n) worst (all collide)
//   space:           O(n + m) = O(n) with bounded load factor
//   resize:          O(n) per resize, O(1) amortized per insert
//   iteration:       O(n + m) — scan all slots
//
// WHEN TO USE HASHING:
//   - Exact-match lookups (dictionary, cache, index)
//   - Membership testing (Set, Bloom filter)
//   - Counting/frequency (Map<key, count>)
//   - Deduplication (Set)
//   - Memoization (Map<cache key, result>)
//   - Graph adjacency lists (Map<node, neighbors>)
//   - Symbol tables (compilers, interpreters)
//   - Database indexes (hash index for equality)
//
// WHEN NOT TO USE HASHING:
//   - Range queries [lo, hi] — use BST/B-tree/skip list
//   - Min/max/floor/ceiling — use ordered structure
//   - Sorted iteration — use ordered structure
//   - k-th smallest / median — use selection algorithms
//   - Adversarial keys (untrusted input) — use randomized hashing (SipHash)
//   - Memory-constrained exact membership — use direct-address or sorted array
//   - Small n (< 32) — linear scan may be faster (constant factors)
//   - Need order AND exact match — balanced BST
//   - Password storage — use bcrypt/argon2/scrypt (NOT a hash-table hash)
//
// HASH TABLE DESIGN CHECKLIST:
//   [ ] Good hash function (uniform, avalanche, deterministic)
//   [ ] Randomized hashing for untrusted input (SipHash or universal)
//   [ ] Collision resolution strategy (chaining or open addressing)
//   [ ] Load factor threshold + geometric resize (2×)
//   [ ] Proper deletion (tombstones for open addressing, or backward-shift)
//   [ ] Equality function consistent with hash
//   [ ] Handle edge cases: empty table, all collisions, resize during iteration
//   [ ] Memory budget: m ≈ n / α (α = 0.5–0.75)