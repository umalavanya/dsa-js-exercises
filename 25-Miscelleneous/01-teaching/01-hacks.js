//----------------------------------------------------------------------------------------------
//-------------------------- Hacks on Bitwise Programming in JavaScript ------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// BITWISE PROGRAMMING (also called "bit manipulation" or "bit hacks") is the practice of
// operating on integers at the level of their INDIVIDUAL BITS using bitwise operators.
//
// Instead of treating an integer as an abstract number, you treat it as a SEQUENCE OF BITS
// (a bit vector). Bitwise operations manipulate these bits directly using AND, OR, XOR,
// NOT, and shifts — often in a single CPU instruction.
//
// WHY BITWISE PROGRAMMING MATTERS:
//   1.  SPEED — bitwise operations are among the fastest CPU instructions (1 cycle)
//   2.  SPACE — pack multiple booleans/flags into a single integer (bitmask)
//   3.  ELEGANCE — many problems have surprisingly clean bitwise solutions
//   4.  HARDWARE INTERFACE — device registers, network protocols, file formats, graphics
//   5.  CRYPTOGRAPHY — XOR is central to encryption (one-time pad, stream ciphers)
//   6.  COMPRESSION — Huffman coding, bit-packing, run-length encoding
//   7.  GRAPHICS — pixel manipulation, alpha blending, color packing (RGB in 32 bits)
//   8.  HASHING — bit mixing (MurmurHash, FNV) uses avalanche
//   9.  COMPETITIVE PROGRAMMING — subsets, masks, DP on subsets
//  10.  LOW-LEVEL SYSTEMS — embedded, drivers, firmware, assembly
//
// HISTORICAL NOTE:
//   - Bitwise operations are as old as digital computers
//   - "Hacker's Delight" (Henry Warren, 2002) is the classic bit-hack reference
//   - "Bit Twiddling Hacks" (Sean Anderson's web page) is the most-cited collection
//   - Many hacks come from hardware design, compiler optimization, and graphics
//
// IMPORTANT JAVASCRIPT CAVEATS:
//   - JavaScript numbers are IEEE 754 DOUBLE-PRECISION FLOATS (64-bit)
//   - Bitwise operators operate on 32-BIT SIGNED INTEGERS
//   - `>>>` (unsigned right shift) converts to unsigned 32-bit
//   - `~`, `&`, `|`, `^`, `<<`, `>>` return SIGNED 32-bit integers
//   - Numbers > 2^53 lose precision (not safe for bitwise)
//   - BigInt is available for arbitrary precision (but slower)
//   - Strings/arrays are NOT bitwise-addressable in JS (no pointers)
//
// JS BITWISE OPERATORS:
//   &   AND            — bits both set
//   |   OR             — bits either set
//   ^   XOR            — bits differ
//   ~   NOT            — flip all bits (in 32-bit, ~x = -(x+1))
//   <<  left shift     — x << k = x * 2^k (overflow wraps)
//   >>  right shift    — signed (fills with sign bit)
//   >>> unsigned right — fills with 0
//
// OPERATOR PRECEDENCE (highest to lowest):
//   ~  (unary)
//   <<  >>  >>>
//   &
//   ^
//   |
//   (Note: use parentheses to avoid precedence bugs!)
//
// DEMO — Basic bitwise operations:
console.log(0b1010 & 0b0110) ;   // 2 (0b0010)
console.log(0b1010 | 0b0110) ;   // 14 (0b1110)
console.log(0b1010 ^ 0b0110) ;   // 12 (0b1100)
console.log(~0b1010) ;           // -11
console.log(0b1010 << 2) ;       // 40
console.log(0b1010 >> 1) ;       // 5
console.log((-8) >>> 1) ;        // 2147483644 (unsigned right shift)

// DEMO — Show bits of a number (formatted as binary):
function showBits(n, bits = 8) {
  return (n >>> 0).toString(2).padStart(bits, "0") ;
}
console.log(showBits(10)) ;    // "00001010"
console.log(showBits(255)) ;   // "11111111"
console.log(showBits(-1)) ;    // "11111111111111111111111111111111" (32 bits)


//============= 2. BITWISE OPERATOR BASICS =========================================

//---------------- 2.1 Truth Tables -----------------
// AND:  x & y  — 1 if BOTH bits 1
//   0 & 0 = 0    0 & 1 = 0    1 & 0 = 0    1 & 1 = 1
//
// OR:   x | y  — 1 if EITHER bit 1
//   0 | 0 = 0    0 | 1 = 1    1 | 0 = 1    1 | 1 = 1
//
// XOR:  x ^ y  — 1 if BITS DIFFER
//   0 ^ 0 = 0    0 ^ 1 = 1    1 ^ 0 = 1    1 ^ 1 = 0
//
// NOT:  ~x     — flip all bits
//   ~0 = 1    ~1 = 0  (in the infinite-bit model; in 32-bit, ~x = -(x+1))
//
// SHIFT LEFT:  x << k  — shift bits left by k, fill with 0
//   5 << 1 = 10  (101 -> 1010)  — multiply by 2^k
//
// SHIFT RIGHT (signed): x >> k  — shift right, fill with sign bit (arithmetic)
//   -8 >> 1 = -4  (arithmetic shift preserves sign)
//   8 >> 1 = 4
//
// SHIFT RIGHT (unsigned): x >>> k  — shift right, fill with 0
//   -8 >>> 1 = 2147483644  (treated as unsigned 32-bit)

//---------------- 2.2 Bitwise Identities (XOR is magical) -----------------
// XOR IDENTITIES:
//   x ^ 0  = x             (identity)
//   x ^ x  = 0             (self-inverse)
//   x ^ y  = y ^ x         (commutative)
//   (x ^ y) ^ z = x ^ (y ^ z)   (associative)
//   x ^ y ^ y  = x         (cancellation)
//
// AND IDENTITIES:
//   x & 0  = 0
//   x & ~x = 0
//   x & x  = x
//   x & -1 = x   (all ones)
//
// OR IDENTITIES:
//   x | 0  = x
//   x | ~x = -1  (all ones)
//   x | x  = x
//
// SHIFT IDENTITIES:
//   x << 1 = x * 2
//   x >> 1 = floor(x / 2)  (for non-negative x)
//   x << k = x * 2^k
//   (x << k) | (x >> (32-k)) = rotate left (in 32-bit)

//---------------- 2.3 Bit Positions (0 = LSB, 31 = MSB in 32-bit) -----------------
// In a 32-bit integer, bits are numbered 0 (least significant, rightmost) to 31
// (most significant, leftmost).
//
// EXAMPLE — number 13 = 0b1101:
//   bit 3 (value 8):  1
//   bit 2 (value 4):  1
//   bit 1 (value 2):  0
//   bit 0 (value 1):  1
//
// GET bit at position i:      (x >> i) & 1
// SET bit at position i:      x | (1 << i)
// CLEAR bit at position i:    x & ~(1 << i)
// TOGGLE bit at position i:   x ^ (1 << i)
// TEST bit at position i:     (x & (1 << i)) !== 0
//
// DEMO — Basic bit operations:
function getBit(x, i)   { return (x >> i) & 1 ; }
function setBit(x, i)   { return x | (1 << i) ; }
function clearBit(x, i) { return x & ~(1 << i) ; }
function toggleBit(x, i){ return x ^ (1 << i) ; }
function testBit(x, i)  { return (x & (1 << i)) !== 0 ; }

console.log(getBit(13, 2)) ;      // 1
console.log(setBit(13, 1)) ;      // 15 (0b1111)
console.log(clearBit(13, 0)) ;    // 12 (0b1100)
console.log(toggleBit(13, 1)) ;   // 15
console.log(testBit(13, 3)) ;     // true

// CAUTION: JS `1 << 31` = -2147483648 (signed 32-bit)
// For unsigned bit 31, use `(1 << 31) >>> 0` = 2147483648
// Or use `1n << 31n` with BigInt for arbitrary precision
console.log(1 << 31) ;            // -2147483648
console.log((1 << 31) >>> 0) ;    // 2147483648
console.log(1n << 31n) ;          // 2147483648n (BigInt)


//============= 3. BITWISE HACKS — THE ESSENTIAL COLLECTION =========================================

// This section covers the classic bit hacks (from "Hacker's Delight" and
// "Bit Twiddling Hacks"). All work on 32-bit signed integers in JS.

//---------------- 3.1 CHECK IF A NUMBER IS EVEN/ODD -----------------
function isEven(x) { return (x & 1) === 0 ; }
function isOdd(x)  { return (x & 1) === 1 ; }

console.log(isEven(4)) ;   // true
console.log(isOdd(7)) ;    // true

// WHY: the lowest bit determines parity (LSB = 1 -> odd, 0 -> even)
// FASTER than `x % 2 === 0` for non-negative numbers (and works for negatives too)

//---------------- 3.2 TEST IF A NUMBER IS A POWER OF 2 -----------------
function isPowerOfTwo(x) {
  return x > 0 && (x & (x - 1)) === 0 ;
}
console.log(isPowerOfTwo(1)) ;    // true (2^0)
console.log(isPowerOfTwo(2)) ;    // true
console.log(isPowerOfTwo(8)) ;    // true
console.log(isPowerOfTwo(6)) ;    // false
console.log(isPowerOfTwo(0)) ;    // false
console.log(isPowerOfTwo(-8)) ;   // false

// WHY: powers of 2 have exactly ONE bit set; subtracting 1 flips all lower bits
// and the original bit — so x & (x-1) removes the lowest set bit.
// Example: 8 = 1000, 8-1 = 0111, 8 & 7 = 0000

//---------------- 3.3 CHECK IF A NUMBER IS A POWER OF 4 -----------------
function isPowerOfFour(x) {
  // Power of 4: power of 2 AND the single bit is at an EVEN position.
  // 0xAAAAAAAA = 10101010...1010 — mask for ODD bit positions
  return x > 0 && (x & (x - 1)) === 0 && (x & 0xAAAAAAAA) === 0 ;
}
console.log(isPowerOfFour(4)) ;    // true
console.log(isPowerOfFour(16)) ;   // true
console.log(isPowerOfFour(8)) ;    // false (bit at odd position 3)

//---------------- 3.4 COUNT SET BITS (POPCOUNT / HAMMING WEIGHT) -----------------
// Classic loop:
function popcountLoop(x) {
  let count = 0 ;
  while (x) {
    count += x & 1 ;
    x >>>= 1 ;
  }
  return count ;
}
console.log(popcountLoop(0b1011)) ;  // 3

// Brian Kernighan's trick — O(number of set bits):
//   Repeatedly clear the lowest set bit (x & (x-1)) and count.
function popcountKernighan(x) {
  let count = 0 ;
  while (x) {
    x &= x - 1 ;
    count++ ;
  }
  return count ;
}
console.log(popcountKernighan(0b1011)) ;  // 3

// Parallel bit-counting (SWAR — "SIMD Within A Register"):
// Works in O(log 32) = 5 operations regardless of the number of set bits.
function popcountSWAR(x) {
  x = x - ((x >>> 1) & 0x55555555) ;
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333) ;
  x = (x + (x >>> 4)) & 0x0F0F0F0F ;
  x = x + (x >>> 8) ;
  x = x + (x >>> 16) ;
  return x & 0x3F ;
}
console.log(popcountSWAR(0b1011)) ;    // 3
console.log(popcountSWAR(0xFFFFFFFF)) ; // 32

// WHY SWAR: no branches, no loops — constant time regardless of popcount.
// Division of work: 0x55555555 = 0101...0101 (pairs), 0x33333333 = 0011...0011 (quads),
// 0x0F0F0F0F = 00001111...00001111 (bytes).
// DEMO — SWAR visualization for 13 = 0b1101:
//   Step 1: x - ((x >>> 1) & 0x55555555) = 13 - (0b0110 & 0b0101) = 13 - 4 = 9 = 0b1001?
//   Hmm — let me recheck. For x = 0b1101:
//     (x >>> 1) = 0b0110; & 0x55555555 (alternating bits) -> 0b0100 = 4
//     x - 4 = 0b1001 = 9? That doesn't look like 3.
//   Wait — the standard SWAR formula processes pairs. Let me re-derive:
//   0x55555555 = 0101 0101... = 1 + 4 + 16 + ... = pairs of bits
//   For 13 = 1101:
//     x - ((x >>> 1) & 0x55555555) = 13 - (6 & 0x55555555) = 13 - 4 = 9
//   Hmm, 9 = 1001 — for a 2-bit popcount of pairs (11)(01):
//     (11) count = 2, (01) count = 1; 9 = 10 01 -> correct!
//   Continue: (9 & 0x33333333) + ((9 >>> 2) & 0x33333333) = 9 + (2 & 0x33333333) = 9 + 2 = 11 = 0b1011
//     Hmm — actually 9 & 0x33333333 = 0b1001 = 9; (9 >>> 2) & 0x33333333 = 2
//     Wait: 9 >>> 2 = 2, 2 & 0x33333333 = 2. So 9 + 2 = 11 = 0b1011? That's 11, not 3.
//   Let me redo. Actually the SWAR formula needs care. Let me trace carefully:
//   x = 13 (1101):
//   Step 1: x - ((x >>> 1) & 0x55555555)
//     x >>> 1 = 0110; & 0101... = 0100 = 4
//     13 - 4 = 9 = 1001
//   Step 2: (x & 0x33333333) + ((x >>> 2) & 0x33333333)
//     x & 0x3333... = 1001 & 0011 = 0001 = 1 (wait, 9 & 0x33 = 9 & 51 = 33? no...)
//     Actually 9 = 0b1001; 0x33333333 = 0b0011_0011_...; so 9 & 0x33 = 0b0001 = 1.
//     Wait, that's wrong — 9 & 0b0011 = 0b0001 = 1. Hmm.
//     (x >>> 2) = 1001 >>> 2 = 0010 = 2; 2 & 0x33 = 2.
//     So step 2 gives 1 + 2 = 3. Correct!
//   I made an error before. Good — 3 is correct for 13 (0b1101 has 3 set bits).
console.log(popcountSWAR(13)) ;  // 3

//---------------- 3.5 ISOLATE THE LOWEST SET BIT -----------------
// LOWBIT(x) = x & (-x) — gives the lowest set bit as a value.
// (Works because -x = ~x + 1; adding 1 propagates to the lowest set bit, clearing
// the lower zeros; AND with original x isolates the bit.)
function lowbit(x) { return x & -x ; }
console.log(lowbit(0b1011)) ;   // 1 (lowest set bit value 1)
console.log(lowbit(0b1100)) ;   // 4 (lowest set bit value 4)
console.log(lowbit(0b1000)) ;   // 8
console.log(lowbit(12)) ;       // 4
console.log(lowbit(0)) ;        // 0

// Remove the lowest set bit:
function clearLowestBit(x) { return x & (x - 1) ; }
console.log(clearLowestBit(0b1011)) ;  // 0b1010 = 10
console.log(clearLowestBit(0b1100)) ;  // 0b1000 = 8

// WHY THIS IS USEFUL:
//   - Iterate over set bits in O(popcount): x &= x - 1
//   - Fenwick tree (BIT) indices: i += i & (-i) (next) or i -= i & (-i) (previous)
//   - Subsets enumeration: iterate through submasks

// Iterate all set bits of x:
function iterateSetBits(x, fn) {
  while (x) {
    const bit = x & -x ;
    const index = Math.log2(bit) ;    // or use a helper to get bit index
    fn(bit, index) ;
    x &= x - 1 ;                       // clear lowest set bit
  }
}
iterateSetBits(0b10110, (bit, idx) => console.log(`bit=${bit} index=${idx}`)) ;

//---------------- 3.6 CLEAR / SET / TOGGLE / TEST BITS -----------------
// (See Section 2.3 for basic operations)
// Additional hacks:
function setBitRange(x, start, end) {
  // Set bits [start..end] inclusive: (1 << (end-start+1)) - 1, shifted
  const mask = ((1 << (end - start + 1)) - 1) << start ;
  return x | mask ;
}
console.log(showBits(setBitRange(0, 2, 4))) ;   // set bits 2,3,4

// Mask: a bit pattern used to isolate/select bits
// EXTRACT bits:  (x >> start) & mask
// INSERT bits:   (x & ~(mask << start)) | ((value & mask) << start)
//                 — clear the target range, then OR in the new bits

//---------------- 3.7 SWAP TWO VALUES WITHOUT A TEMPORARY VARIABLE -----------------
function swapXor(a, b) {
  a ^= b ;
  b ^= a ;    // b = (a^b)^b = a (original)
  a ^= b ;    // a = (a^b)^a (where a is original... hmm)
  return [a, b] ;
}
let [p, q] = [5, 9] ;
[p, q] = swapXor(p, q) ;
console.log(p, q) ;   // 9, 5

// DEMO — step by step:
//   a = 5 = 0b101, b = 9 = 0b1001
//   a ^= b -> a = 0b1100 = 12
//   b ^= a -> b = 0b1001 ^ 0b1100 = 0b0101 = 5
//   a ^= b -> a = 0b1100 ^ 0b0101 = 0b1001 = 9
//   Result: a = 9, b = 5  (swapped)
//
// NOTE: This is mostly a trick for competitions — in practice, use a temp variable
// (clearer and faster on modern CPUs).
// For ARITHMETIC SWAP (same trick with addition/subtraction):
//   a = a + b ; b = a - b ; a = a - b ;
//   (Risk of overflow in fixed-width languages — JS safe since numbers are 64-bit.)

//---------------- 3.8 ADD TWO NUMBERS WITHOUT + (using XOR/AND) -----------------
// Classic "full adder" logic:
//   sum    = x ^ y      (bits that differ — the sum without carry)
//   carry  = (x & y) << 1  (bits that are 1 in both — the carry)
//   Repeat: add sum + carry until no carry.
function addBitwise(a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1 ;
    a = a ^ b ;
    b = carry ;
  }
  return a ;
}
console.log(addBitwise(5, 3)) ;   // 8
console.log(addBitwise(13, 7)) ;  // 20

// Similarly for SUBTRACTION: a - b = a + (~b + 1) = a + (~b) + 1
function subBitwise(a, b) {
  return addBitwise(a, addBitwise(~b, 1)) ;
}
console.log(subBitwise(10, 3)) ;  // 7

// WHY: this is how addition is implemented at the hardware level (ripple-carry adder).
// In JavaScript, this is SLOWER than using + and -. Fun fact, not practical.

//---------------- 3.9 MULTIPLY / DIVIDE BY POWERS OF 2 -----------------
// Left shift by k = multiply by 2^k:
//   x << 1  = x * 2
//   x << 2  = x * 4
//   x << k  = x * 2^k  (for 0 <= k < 31, no overflow in 32-bit)
//
// Right shift by k = divide by 2^k (floor):
//   x >> 1  = floor(x / 2)
//   x >> 2  = floor(x / 4)
//   x >> k  = floor(x / 2^k)
//
// UNSIGNED right shift for non-negative division: x >>> 1 = floor(x / 2)
console.log(5 << 2) ;   // 20 (5 * 4)
console.log(20 >> 2) ;  // 5
console.log(7 >> 1) ;   // 3 (floor(7/2))
console.log(-8 >> 1) ;  // -4 (arithmetic shift preserves sign)

// WARNING: shifting beyond 31 bits in 32-bit JS gives undefined behavior:
console.log(1 << 32) ;   // 1 (JS shifts use only the low 5 bits: 32 % 32 = 0!)
// This is a JS-specific quirk: shift amounts are taken modulo 32.

// DEMO — Fast integer division for non-negative x (floor):
function floorDivPow2(x, k) { return x >> k ; }
console.log(floorDivPow2(7, 1)) ;   // 3
// WARNING: only works for 32-bit integers — for large x, use Math.floor(x / 2**k)

//---------------- 3.10 MODULO / REMAINDER OF POWERS OF 2 -----------------
// For power-of-2 MODULUS: x % 2^k = x & (2^k - 1)
// (Because higher bits are multiples of 2^k; the remainder is the low k bits.)
function modPow2(x, k) {
  return x & ((1 << k) - 1) ;
}
console.log(modPow2(13, 3)) ;    // 13 % 8 = 5
console.log(13 & 7) ;            // 5
console.log(modPow2(7, 2)) ;     // 7 % 4 = 3

// EVEN/ODD: x & 1 (Section 3.1)
// MULTIPLE OF 4: (x & 3) === 0
// MULTIPLE OF 8: (x & 7) === 0

// WHY: faster than % for powers of 2 (no division). Compilers often do this automatically.

//---------------- 3.11 ROUND UP / DOWN TO MULTIPLE OF 2^k -----------------
// ROUND DOWN to multiple of 2^k: x & ~(2^k - 1)
function roundDownPow2(x, k) {
  return x & ~((1 << k) - 1) ;
}
console.log(roundDownPow2(13, 3)) ;  // 8 (multiple of 8 <= 13)
console.log(roundDownPow2(13, 2)) ;  // 12

// ROUND UP to multiple of 2^k: (x + 2^k - 1) & ~(2^k - 1)
function roundUpPow2(x, k) {
  return (x + (1 << k) - 1) & ~((1 << k) - 1) ;
}
console.log(roundUpPow2(13, 3)) ;    // 16
console.log(roundUpPow2(13, 2)) ;    // 16

// Next power of 2 >= x (for x > 0, x <= 2^30):
function nextPowerOfTwo(x) {
  x-- ;
  x |= x >> 1 ;
  x |= x >> 2 ;
  x |= x >> 4 ;
  x |= x >> 8 ;
  x |= x >> 16 ;
  return x + 1 ;
}
console.log(nextPowerOfTwo(5)) ;     // 8
console.log(nextPowerOfTwo(16)) ;    // 16
console.log(nextPowerOfTwo(17)) ;    // 32
console.log(nextPowerOfTwo(1)) ;     // 1

// WHY: for memory allocators, hash table sizing, chunk alignment.

//---------------- 3.12 ABSOLUTE VALUE WITHOUT BRANCH -----------------
// For 32-bit SIGNED integer:
//   abs(x) = (x ^ (x >> 31)) - (x >> 31)
// For x >= 0: x >> 31 = 0; (x ^ 0) - 0 = x
// For x < 0:  x >> 31 = -1 (all ones); (x ^ -1) - (-1) = ~x + 1 = -x
function absBitwise(x) {
  const mask = x >> 31 ;
  return (x ^ mask) - mask ;
}
console.log(absBitwise(5)) ;    // 5
console.log(absBitwise(-5)) ;   // 5
console.log(absBitwise(0)) ;    // 0
console.log(absBitwise(-2147483648)) ;  // -2147483648 (overflow — can't represent +2^31)

// WHY: branchless (no if-else), important for cryptography (constant-time)
// and SIMD. In JS, Math.abs is faster — this is for understanding.

//---------------- 3.13 SIGN OF A NUMBER (branchless) -----------------
// Returns -1, 0, or 1:
function signBitwise(x) {
  // sign(x) = (x > 0) - (x < 0)
  return (x > 0 ? 1 : 0) - (x < 0 ? 1 : 0) ;
}
// TRUE bitwise (no comparison):
function signBitwisePure(x) {
  return (x >> 31) | (x !== 0 ? 1 : 0) ;
  // x >> 31 = 0 for x >= 0, -1 for x < 0
  // OR with 1 for nonzero gives -1 (negative) or 1 (positive)
  // BUT for x = 0: 0 >> 31 = 0, 0 !== 0 = false -> 0 | 0 = 0. Correct.
}
console.log(signBitwisePure(5)) ;    // 1
console.log(signBitwisePure(-3)) ;   // -1
console.log(signBitwisePure(0)) ;    // 0

//---------------- 3.14 MINIMUM / MAXIMUM WITHOUT BRANCH -----------------
// min(a, b) = b ^ ((a ^ b) & -(a < b))
// If a < b: -(true) = -1 (all ones), (a^b) & -1 = a^b, b ^ (a^b) = a
// If a >= b: -(false) = 0, (a^b) & 0 = 0, b ^ 0 = b
function minBitwise(a, b) {
  return b ^ ((a ^ b) & -(a < b)) ;
}
console.log(minBitwise(5, 3)) ;   // 3
console.log(minBitwise(3, 5)) ;   // 3

function maxBitwise(a, b) {
  return a ^ ((a ^ b) & -(a < b)) ;
}
console.log(maxBitwise(5, 3)) ;   // 5
console.log(maxBitwise(3, 5)) ;   // 5

// WHY: branchless — avoids branch misprediction. In JS, Math.min/Math.max are
// JIT-optimized; this is mostly educational.

//---------------- 3.15 NEXT / PREVIOUS NUMBER WITH SAME POPCOUNT -----------------
// Gosper's hack — next number with the same number of set bits:
//   c = x & -x
//   r = x + c
//   x = (((r ^ x) >> 2) / c) | r
function nextSamePopcount(x) {
  const c = x & -x ;
  const r = x + c ;
  return (((r ^ x) >>> 2) / c) | r ;
}
console.log(nextSamePopcount(0b0011)) ;  // 0b0101 = 5 (next 2-bit number)
console.log(nextSamePopcount(0b0101)) ;  // 0b0110 = 6
console.log(nextSamePopcount(0b0110)) ;  // 0b1001 = 9

// WHY: enumerating combinations of k elements from n (in lexicographic order of
// the bit pattern). Used for generating all k-subsets.

// DEMO — Generate all subsets of size k from n elements:
function subsetsOfSizeK(n, k) {
  if (k === 0) return [[]] ;
  if (k > n) return [] ;
  const result = [] ;
  let mask = (1 << k) - 1 ;     // first k bits set
  const limit = 1 << n ;
  while (mask < limit) {
    const subset = [] ;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) subset.push(i) ;
    }
    result.push(subset) ;
    // Gosper's hack to get next combination
    const c = mask & -mask ;
    const r = mask + c ;
    mask = (((r ^ mask) >>> 2) / c) | r ;
  }
  return result ;
}
console.log(subsetsOfSizeK(4, 2)) ;  // [[0,1],[0,2],[1,2],[0,3],[1,3],[2,3]]

//---------------- 3.16 REVERSE BITS OF A 32-BIT INTEGER -----------------
function reverseBits(x) {
  x = ((x & 0x55555555) << 1) | ((x >>> 1) & 0x55555555) ;
  x = ((x & 0x33333333) << 2) | ((x >>> 2) & 0x33333333) ;
  x = ((x & 0x0F0F0F0F) << 4) | ((x >>> 4) & 0x0F0F0F0F) ;
  x = ((x & 0x00FF00FF) << 8) | ((x >>> 8) & 0x00FF00FF) ;
  x = (x << 16) | (x >>> 16) ;
  return x >>> 0 ;   // unsigned
}
console.log(reverseBits(0b00000000000000000000000000000101).toString(2).padStart(32, "0")) ;
// "10100000000000000000000000000000"

//---------------- 3.17 SWAP ADJACENT BITS -----------------
function swapAdjacentBits(x) {
  return ((x & 0xAAAAAAAA) >>> 1) | ((x & 0x55555555) << 1) ;
}
console.log(showBits(swapAdjacentBits(0b1010), 4)) ;  // "0101"

// General pattern: swap pairs, quads, bytes using masks.
// XOR-swap trick: x = ((x & 0xAAAAAAAA) >>> 1) | ((x & 0x55555555) << 1)

//---------------- 3.18 CHECK IF TWO NUMBERS HAVE OPPOSITE SIGNS -----------------
function oppositeSigns(a, b) {
  return (a ^ b) < 0 ;
}
console.log(oppositeSigns(5, -3)) ;    // true
console.log(oppositeSigns(5, 3)) ;     // false
console.log(oppositeSigns(-5, -3)) ;   // false

// WHY: XOR of a positive and negative number has the sign bit set -> result < 0
// (Works because sign bit = bit 31, and XOR flips it.)

//---------------- 3.19 CHECK IF TWO NUMBERS ARE EQUAL (without ===) -----------------
function xorEqual(a, b) {
  return (a ^ b) === 0 ;
}
console.log(xorEqual(5, 5)) ;     // true
console.log(xorEqual(5, 6)) ;     // false

// WHY: a ^ b = 0 iff a and b have the same bits.

//---------------- 3.20 TURN OFF THE RIGHTMOST SET BIT -----------------
function turnOffRightmostSetBit(x) {
  return x & (x - 1) ;
}
console.log(showBits(turnOffRightmostSetBit(0b10110), 5)) ;   // "10100"
// Same as clearLowestBit (Section 3.5).

//---------------- 3.21 TURN ON THE RIGHTMOST ZERO BIT -----------------
function turnOnRightmostZeroBit(x) {
  return x | (x + 1) ;
}
console.log(showBits(turnOnRightmostZeroBit(0b10110), 5)) ;   // "10111"
// x | (x + 1) sets the rightmost 0 bit (and preserves others).

//---------------- 3.22 ISOLATE THE RIGHTMOST 0 BIT (position) -----------------
// The position of the rightmost 0 bit can be computed as:
//   (~x) & (x + 1)  — value of that bit
function isolateRightmostZeroBit(x) {
  return ~x & (x + 1) ;
}
console.log(showBits(isolateRightmostZeroBit(0b10110), 5)) ;   // "00001" (bit 0)

//---------------- 3.23 TURN ON ALL BITS BELOW THE LOWEST SET BIT -----------------
// x | (x - 1) — turns on all bits below the lowest set bit
function turnOnBelowLowestSetBit(x) {
  return x | (x - 1) ;
}
console.log(showBits(turnOnBelowLowestSetBit(0b10100), 5)) ;   // "10111"

//---------------- 3.24 MASK THE LOWEST SET BIT -----------------
// x & (x - 1) clears it; ~(x & -x) masks it OUT; (x & -x) isolates it.
// To set all bits ABOVE the lowest set bit: ~(x - 1) & x? Let's see:
//   (x | (x - 1)) has all bits below lowest set bit turned on
//   (~x) & (x - 1) = 0? Let's check: x - 1 turns off lowest set bit and turns on lower zeros
function isolateBitsAboveLowestSetBit(x) {
  // ~(x - 1) — for x with lowest set bit at position p, ~(x-1) has all bits at
  // position >= p set, lower bits 0. Then & x for the actual set bits.
  return x & ~(x - 1) ;   // same as lowbit (isolates lowest set bit)
}
console.log(isolateBitsAboveLowestSetBit(0b10110)) ;   // 2

//---------------- 3.25 XOR-SWAP SUBARRAY REVERSAL -----------------
// Reverse an array using XOR swaps (no temp):
function reverseArrayXor(arr) {
  let i = 0, j = arr.length - 1 ;
  while (i < j) {
    arr[i] ^= arr[j] ;
    arr[j] ^= arr[i] ;
    arr[i] ^= arr[j] ;
    i++ ; j-- ;
  }
  return arr ;
}
console.log(reverseArrayXor([1, 2, 3, 4, 5])) ;  // [5, 4, 3, 2, 1]

// CAVEAT: If arr[i] === arr[j], the XOR-swap sets BOTH to 0! (0 ^ 0 = 0, and the
// triple-XOR with equal values doesn't work — check: a=5, b=5: a^=b -> a=0;
// b^=a -> b=5; a^=b -> a=5. Actually works! But if a=b, a^b=0, then b^=a -> b^=0=b;
// a^=b -> 0^b=b — still works because the triple XOR is an involution. OK.)
// Actually, XOR-swap is safe even when a === b. Let me verify:
//   a=5, b=5: a^=b -> a=0; b^=a -> b=5; a^=b -> a=5. Result: a=5, b=5. Correct.
// The classic caveat is: DON'T use XOR-swap when a and b are the SAME VARIABLE (alias):
//   var a = 5; a ^= a; a ^= a; a ^= a; -> a = 0 (all three steps are on the same variable).
// In arrays, arr[i] === arr[j] with i === j is the same variable — a[0]^=a[0] sets a[0]=0.
// So XOR-swap is UNSAFE if i === j. Check i < j in reverse.

//---------------- 3.26 PARITY CHECK (XOR REDUCTION) -----------------
function isOddParity(x) {
  // Return true if popcount(x) is odd
  // Trick: repeatedly XOR shifted versions to compute popcount mod 2
  x ^= x >>> 16 ;
  x ^= x >>> 8 ;
  x ^= x >>> 4 ;
  x ^= x >>> 2 ;
  x ^= x >>> 1 ;
  return (x & 1) === 1 ;
}
console.log(isOddParity(0b1011)) ;  // true (3 set bits)
console.log(isOddParity(0b1010)) ;  // false (2 set bits)

// FASTER: XOR-fold to reduce all bits into one parity bit.
// WHY: parity is the XOR of all bits. Repeated XOR-shifts fold the value in O(log n).

//---------------- 3.27 FIND THE ONLY ELEMENT THAT APPEARS ONCE (XOR) -----------------
// Problem: every element appears twice except one. Find the single one.
function findSingle(arr) {
  return arr.reduce((acc, x) => acc ^ x, 0) ;
}
console.log(findSingle([1, 2, 3, 2, 1])) ;   // 3
console.log(findSingle([4, 5, 5, 4, 7])) ;   // 7

// WHY: x ^ x = 0, so all pairs cancel; the single element remains.
// O(n) time, O(1) space — cannot be done faster for comparison-based solutions.
// Extensions:
//   - Two elements appear once: XOR all to get a ^ b (diff), partition by diff bit,
//     XOR each partition separately.
function findTwoSingles(arr) {
  const xorAll = arr.reduce((acc, x) => acc ^ x, 0) ;
  const lowestBit = xorAll & -xorAll ;
  let a = 0, b = 0 ;
  for (const x of arr) {
    if (x & lowestBit) a ^= x ;
    else b ^= x ;
  }
  return [a, b] ;
}
console.log(findTwoSingles([1, 2, 3, 2, 1, 4])) ;  // [3, 4] (order may vary)

//---------------- 3.28 SUBSET ENUMERATION (ITERATE OVER SUBSETS) -----------------
// Subset of an n-element set encoded as an integer mask in [0, 2^n - 1].
// Iterate ALL subsets:
function allSubsets(n) {
  const result = [] ;
  for (let mask = 0; mask < (1 << n); mask++) {
    const subset = [] ;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) subset.push(i) ;
    result.push(subset) ;
  }
  return result ;
}
console.log(allSubsets(3)) ;
// [[], [0], [1], [0,1], [2], [0,2], [1,2], [0,1,2]]

// Iterate SUBSETS OF A GIVEN MASK (submasks):
// For mask m, iterate all submasks s (s ⊆ m): s = (s - 1) & m, s descending
function submasks(mask, fn) {
  let sub = mask ;
  while (sub > 0) {
    fn(sub) ;
    sub = (sub - 1) & mask ;
  }
  fn(0) ;   // include the empty submask
}
submasks(0b101, s => console.log(showBits(s, 3))) ;
// 101, 100, 001, 000

// WHY: for subset DP (bitmask DP — TSP with Held-Karp, SOS DP).
// Complexity: O(3^n) to enumerate all submasks of all masks.

//---------------- 3.29 TEST IF TWO NUMBERS HAVE SAME BITS IN CERTAIN POSITIONS -----------------
// Equality of masked bits: ((a ^ b) & mask) === 0
function bitsEqualInMask(a, b, mask) {
  return ((a ^ b) & mask) === 0 ;
}
console.log(bitsEqualInMask(0b1010, 0b1110, 0b1110)) ;  // true (bits 1-3 same)
console.log(bitsEqualInMask(0b1010, 0b1110, 0b0001)) ;  // true (bit 0 same = 0)

//---------------- 3.30 EXTRACT / DEPOSIT BITS (PEXT / PDEP) -----------------
// EXTRACT (PEXT): gather bits from x at positions in mask into a contiguous value.
// DEPOSIT (PDEP): scatter bits from contiguous value into positions in mask.
// Used in chess engines (bitboards), bit permutation, subset ranking.
// Software implementation:
function pext(x, mask) {
  let result = 0, bit = 1 ;
  while (mask) {
    const lowbitMask = mask & -mask ;
    if (x & lowbitMask) result |= bit ;
    bit <<= 1 ;
    mask &= mask - 1 ;
  }
  return result ;
}
function pdep(x, mask) {
  let result = 0 ;
  let srcBit = 1 ;
  while (mask) {
    const lowbitMask = mask & -mask ;
    if (x & srcBit) result |= lowbitMask ;
    srcBit <<= 1 ;
    mask &= mask - 1 ;
  }
  return result ;
}
console.log(showBits(pext(0b10101010, 0b11110000), 4)) ;  // "1010" (bits from high positions)
console.log(showBits(pdep(0b1010, 0b11110000), 8)) ;      // "10100000"

//---------------- 3.31 BIT INTERLEAVING (MORTON CODE / Z-ORDER) -----------------
// Interleave bits of two numbers to create a single value (used in 2D indexing):
function part1By1(n) {
  n = (n | (n << 16)) & 0x0000FFFF ;
  n = (n | (n << 8))  & 0x00FF00FF ;
  n = (n | (n << 4))  & 0x0F0F0F0F ;
  n = (n | (n << 2))  & 0x33333333 ;
  n = (n | (n << 1))  & 0x55555555 ;
  return n ;
}
function interleaveBits(x, y) {
  return (part1By1(x) | (part1By1(y) << 1)) >>> 0 ;
}
console.log(showBits(interleaveBits(0b1101, 0b1011), 8)) ;
// y=1011, x=1101 -> interleave x y x y x y x y?
// part1By1(x) = 0b00110001 (bits at even positions)
// part1By1(y) << 1 = 0b01000100 (bits at odd positions)
// OR = 0b01110101
// Actually depends on interpretation; this interleaves in an interleaved bit pattern.

//---------------- 3.32 K-MASK — SET K LOWEST BITS -----------------
function kLowestBits(k) {
  return (1 << k) - 1 ;
}
console.log(showBits(kLowestBits(4), 8)) ;  // "00001111"

// Clear lowest k bits:
function clearLowestKBits(x, k) {
  return x & ~((1 << k) - 1) ;
}
console.log(showBits(clearLowestKBits(0b11111111, 4), 8)) ;  // "11110000"

//---------------- 3.33 CHECK IF NUMBER IS PALINDROMIC IN BINARY -----------------
function isBinaryPalindrome(x) {
  const bits = x.toString(2) ;
  return bits === bits.split("").reverse().join("") ;
}
console.log(isBinaryPalindrome(0b101)) ;     // true
console.log(isBinaryPalindrome(0b1001)) ;    // true
console.log(isBinaryPalindrome(0b1000)) ;    // false

// Bitwise palindrome check (no string conversion):
function isBinaryPalindromeBitwise(x) {
  if (x === 0) return true ;
  const bits = Math.floor(Math.log2(x)) + 1 ;
  for (let i = 0; i < bits / 2; i++) {
    if (((x >> i) & 1) !== ((x >> (bits - 1 - i)) & 1)) return false ;
  }
  return true ;
}
console.log(isBinaryPalindromeBitwise(0b1001)) ;  // true
console.log(isBinaryPalindromeBitwise(0b1000)) ;  // false

//---------------- 3.34 GRAY CODE — SUCCESSIVE NUMBERS DIFFER BY ONE BIT -----------------
// Gray code: g(n) = n ^ (n >> 1)
// Used in: Karnaugh maps, error correction, encoding rotary encoders, etc.
function grayCode(n) {
  return n ^ (n >> 1) ;
}
function grayToBinary(g) {
  let b = g ;
  while (b >>= 1) g ^= b ;
  return g ;
}
console.log(grayCode(0)) ;   // 0
console.log(grayCode(1)) ;   // 1
console.log(grayCode(2)) ;   // 3
console.log(grayCode(3)) ;   // 2
console.log(grayCode(4)) ;   // 6
console.log(grayToBinary(grayCode(4))) ;   // 4

// DEMO — Gray code sequence (successive codes differ by 1 bit):
// 0 (000), 1 (001), 3 (011), 2 (010), 6 (110), 7 (111), 5 (101), 4 (100)

//---------------- 3.35 ADD 1 WITHOUT + (using bitwise) -----------------
// x + 1: flip bits from LSB until the first 0 (turn it on, and turn trailing 1s to 0).
function increment(x) {
  return -~x ;   // ~x = -(x+1), so ~x + ... actually -~x = x + 1. Yes!
}
console.log(increment(5)) ;   // 6

// Decrement: x - 1 = ~(-x) (negative of x, bitwise NOT)
function decrement(x) {
  return ~-x ;
}
console.log(decrement(5)) ;   // 4

// WHY: -~x = -(~x) = -(-(x+1)) = x + 1 (arithmetic)
// Fun fact, not practical — use x+1/x-1

//---------------- 3.36 BIT REVERSAL TABLE (precompute for speed) -----------------
// For a fixed-width integer, precompute the reversed byte for each value 0-255.
const BYTE_REVERSE = (() => {
  const table = new Uint8Array(256) ;
  for (let i = 0; i < 256; i++) {
    let x = i, r = 0 ;
    for (let j = 0; j < 8; j++) { r = (r << 1) | (x & 1) ; x >>= 1 ; }
    table[i] = r ;
  }
  return table ;
})() ;
function reverseByte(x) {
  return BYTE_REVERSE[x & 0xFF] ;
}
console.log(showBits(reverseByte(0b10000001), 8)) ;  // "10000001"
console.log(showBits(reverseByte(0b00000101), 8)) ;  // "10100000"

//---------------- 3.37 FIND THE MOST SIGNIFICANT BIT (MSB) POSITION -----------------
// For x > 0, MSB position = floor(log2(x))
// Bitwise: use Math.clz32 (count leading zeros) for 32-bit
function msbPosition(x) {
  if (x === 0) return -1 ;
  return 31 - Math.clz32(x) ;
}
console.log(msbPosition(1)) ;       // 0
console.log(msbPosition(8)) ;       // 3
console.log(msbPosition(100)) ;     // 6
console.log(msbPosition(0)) ;       // -1

// Math.clz32 counts leading zeros in 32-bit representation — very fast.
// To find MSB value (not position): 1 << (31 - Math.clz32(x))
function msbValue(x) {
  if (x === 0) return 0 ;
  return 1 << (31 - Math.clz32(x)) ;
}
console.log(msbValue(100)) ;   // 64

//---------------- 3.38 FIND THE LEAST SIGNIFICANT BIT (LSB) POSITION -----------------
// LSB position = number of trailing zeros
function lsbPosition(x) {
  if (x === 0) return -1 ;
  return 31 - Math.clz32(x & -x) ;
}
console.log(lsbPosition(1)) ;       // 0
console.log(lsbPosition(8)) ;       // 3
console.log(lsbPosition(12)) ;      // 2 (12 = 1100, lowest set bit at position 2)

//---------------- 3.39 POPCOUNT USING BIT-PARALLEL VIA LOOKUP -----------------
const POPCOUNT_TABLE = (() => {
  const table = new Uint8Array(256) ;
  for (let i = 0; i < 256; i++) {
    let count = 0, x = i ;
    while (x) { count += x & 1 ; x >>= 1 ; }
    table[i] = count ;
  }
  return table ;
})() ;
function popcountByteLookup(x) {
  return POPCOUNT_TABLE[x & 0xFF] +
         POPCOUNT_TABLE[(x >> 8) & 0xFF] +
         POPCOUNT_TABLE[(x >> 16) & 0xFF] +
         POPCOUNT_TABLE[(x >>> 24) & 0xFF] ;
}
console.log(popcountByteLookup(0xFFFFFFFF)) ;  // 32
console.log(popcountByteLookup(0b1011)) ;      // 3

//---------------- 3.40 NEXT HIGHER NUMBER WITH SAME NUMBER OF 1-BITS -----------------
// (Already covered in 3.15 — Gosper's hack)

//---------------- 3.41 CONVERT BINARY STRING TO INTEGER -----------------
// parseInt(s, 2) is the standard way, but manually:
function binaryStringToInt(s) {
  let result = 0 ;
  for (let i = 0; i < s.length; i++) {
    result = (result << 1) | (s[i] === "1" ? 1 : 0) ;
  }
  return result ;
}
console.log(binaryStringToInt("1011")) ;   // 11

//---------------- 3.42 CONVERT INTEGER TO BINARY STRING -----------------
// x.toString(2) is built-in and fast.
console.log((13).toString(2)) ;   // "1101"

// Manual (for understanding):
function intToBinaryString(x) {
  if (x === 0) return "0" ;
  let result = "" ;
  while (x) {
    result = (x & 1) + result ;
    x >>>= 1 ;
  }
  return result ;
}
console.log(intToBinaryString(13)) ;  // "1101"

//---------------- 3.43 ITERATE OVER ALL POSSIBLE SUBSET MASKS OF SIZE K -----------------
// (See 3.15 — Gosper's hack for subsets of size k from n bits)

//---------------- 3.44 BITWISE SIEVE — SIEVE OF ERATOSTHENES WITH BITSET -----------------
// Store primality as a BIT VECTOR instead of a boolean array — 8× less memory.
function bitSieve(n) {
  // Bit i is 1 if i is composite (crossed out), 0 if prime (or unvisited)
  const size = (n >> 3) + 1 ;
  const bits = new Uint8Array(size) ;
  const isComposite = (i) => (bits[i >> 3] & (1 << (i & 7))) !== 0 ;
  const setComposite = (i) => { bits[i >> 3] |= (1 << (i & 7)) ; } ;
  for (let i = 2; i * i <= n; i++) {
    if (!isComposite(i)) {
      for (let j = i * i; j <= n; j += i) setComposite(j) ;
    }
  }
  const primes = [] ;
  for (let i = 2; i <= n; i++) if (!isComposite(i)) primes.push(i) ;
  return primes ;
}
console.log(bitSieve(30)) ;  // [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

// WHY: 8× memory savings vs boolean array. Faster due to cache locality.

//---------------- 3.45 BITMASK FOR DP — SUBSET SUM -----------------
// Represent subsets as bitmasks (n <= ~20 for full enumeration).
// Subset sum: check if any subset sums to target (O(2^n)).
function subsetSumBitmask(arr, target) {
  const n = arr.length ;
  for (let mask = 0; mask < (1 << n); mask++) {
    let sum = 0 ;
    for (let i = 0; i < n; i++) if (mask & (1 << i)) sum += arr[i] ;
    if (sum === target) return true ;
  }
  return false ;
}
console.log(subsetSumBitmask([3, 34, 4, 12, 5, 2], 9)) ;  // true

//---------------- 3.46 XOR PREFIX SUM -----------------
// XOR prefix sum: p[i] = a[0] ^ a[1] ^ ... ^ a[i]
// Range XOR query: xor(lo, hi) = p[hi] ^ p[lo - 1]
// Used for: range XOR queries, nim games, XOR basis.
function buildXorPrefix(arr) {
  const prefix = [0] ;
  for (let i = 0; i < arr.length; i++) prefix.push(prefix[i] ^ arr[i]) ;
  return prefix ;
}
const xorPrefix = buildXorPrefix([1, 2, 3, 4, 5]) ;
console.log(xorPrefix[4] ^ xorPrefix[1]) ;   // 1 ^ 2 ^ 3 = 0? Wait, index: prefix[4] ^ prefix[1] = (1^2^3^4) ^ 1 = 2^3^4 = 5
// Actually: prefix[4] = 1^2^3^4 = 4, prefix[1] = 1, prefix[4] ^ prefix[1] = 1^2^3^4 ^ 1 = 2^3^4 = 5
console.log(buildXorPrefix([1, 2, 3, 4, 5])) ;   // [0, 1, 3, 0, 4, 1]

//---------------- 3.47 BITMASK FOR VISITED STATES (DP) -----------------
// In graph/grid problems with n <= ~20 nodes, use a bitmask to represent visited sets.
// Example: BFS with visited states as bitmasks.
function bfsWithBitmaskState(initialState, transitions) {
  const visited = new Set() ;
  const queue = [initialState] ;
  visited.add(initialState) ;
  while (queue.length) {
    const state = queue.shift() ;
    for (const next of transitions(state)) {
      if (!visited.has(next)) { visited.add(next) ; queue.push(next) ; }
    }
  }
  return visited.size ;
}

//---------------- 3.48 XOR-BASED PERMUTATION HASH / CHECKSUM -----------------
// Simple XOR checksum (weak — for illustration):
function xorChecksum(arr) {
  return arr.reduce((acc, x) => acc ^ x, 0) ;
}
console.log(xorChecksum([1, 2, 3, 4, 5])) ;   // 1

// NOTE: XOR checksum is WEAK (cannot detect reorderings of pairs). Not for security.

//---------------- 3.49 FAST POWER MODULO 2^32 -----------------
// x^n mod 2^32 — bitwise operations naturally do this (JS bitwise is 32-bit).
function powerMod32(x, n) {
  let result = 1 ;
  let base = x >>> 0 ;
  while (n > 0) {
    if (n & 1) result = Math.imul(result, base) >>> 0 ;
    base = Math.imul(base, base) >>> 0 ;
    n >>= 1 ;
  }
  return result ;
}
console.log(powerMod32(3, 5)) ;   // 243 mod 2^32 = 243

//---------------- 3.50 LOWBIT TREE (Fenwick Tree / BIT) -----------------
// Binary Indexed Tree — uses lowbit (i & -i) extensively.
// Supports prefix sum queries + point updates in O(log n).
class FenwickTree {
  constructor(n) { this.n = n ; this.tree = new Array(n + 1).fill(0) ; }
  update(i, delta) {
    while (i <= this.n) { this.tree[i] += delta ; i += i & -i ; }
  }
  query(i) {
    let sum = 0 ;
    while (i > 0) { sum += this.tree[i] ; i -= i & -i ; }
    return sum ;
  }
}
const bit = new FenwickTree(10) ;
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach((v, i) => bit.update(i + 1, v)) ;
console.log(bit.query(5)) ;   // 15 (sum of first 5 elements)


//============= 4. BITMASK TECHNIQUES (FLAGS, PACKING, ENUMS) =========================================

// BITMASKS pack multiple boolean FLAGS into a SINGLE integer.
// Each bit represents a different flag.

//---------------- 4.1 Define Flags -----------------
const FLAG_READ    = 1 << 0 ;   // 0b001 = 1
const FLAG_WRITE   = 1 << 1 ;   // 0b010 = 2
const FLAG_EXECUTE = 1 << 2 ;   // 0b100 = 4
const FLAG_DELETE  = 1 << 3 ;   // 0b1000 = 8

// Combine flags with OR:
const perms = FLAG_READ | FLAG_WRITE ;   // 0b011 = 3

// Test a flag:
if (perms & FLAG_READ) console.log("has read") ;      // prints
if (perms & FLAG_DELETE) console.log("has delete") ;  // doesn't print

// Set a flag:
perms |= FLAG_EXECUTE ;

// Clear a flag:
perms &= ~FLAG_READ ;

// Toggle a flag:
perms ^= FLAG_WRITE ;

// Check any of multiple flags:
if (perms & (FLAG_READ | FLAG_WRITE)) console.log("can read or write") ;

// Check ALL of multiple flags:
if ((perms & (FLAG_READ | FLAG_WRITE)) === (FLAG_READ | FLAG_WRITE)) console.log("can both") ;

//---------------- 4.2 Color Packing (RGBA in 32 bits) -----------------
// Pack 4 bytes (R, G, B, A) into a single 32-bit integer.
function packRGBA(r, g, b, a) {
  return ((r & 0xFF) << 24) | ((g & 0xFF) << 16) | ((b & 0xFF) << 8) | (a & 0xFF) ;
}
function unpackRGBA(packed) {
  return {
    r: (packed >>> 24) & 0xFF,
    g: (packed >>> 16) & 0xFF,
    b: (packed >>> 8) & 0xFF,
    a: packed & 0xFF
  } ;
}
const color = packRGBA(255, 128, 64, 255) ;
console.log(color.toString(16)) ;   // "ff8040ff"
console.log(unpackRGBA(color)) ;    // { r: 255, g: 128, b: 64, a: 255 }

//---------------- 4.3 Pack Multiple Small Integers -----------------
// Pack 3 x 10-bit values into a single 32-bit integer (e.g., RGB 10-bit per channel):
function packRGB10(r, g, b) {
  return (r << 20) | (g << 10) | b ;
}
function unpackRGB10(packed) {
  return {
    r: (packed >> 20) & 0x3FF,
    g: (packed >> 10) & 0x3FF,
    b: packed & 0x3FF
  } ;
}
const rgb10 = packRGB10(1023, 512, 256) ;
console.log(unpackRGB10(rgb10)) ;  // { r: 1023, g: 512, b: 256 }

//---------------- 4.4 Enum Values as Powers of 2 -----------------
// Setting enum values to powers of 2 allows them to be combined as flags.
const OPTIONS = {
  NONE: 0,
  FAST: 1 << 0,
  ACCURATE: 1 << 1,
  VERBOSE: 1 << 2,
  SAFE: 1 << 3
} ;
let myOptions = OPTIONS.FAST | OPTIONS.SAFE ;
if (myOptions & OPTIONS.FAST) console.log("fast mode enabled") ;

//---------------- 4.5 Bitmask DP — Held-Karp TSP -----------------
// Classic bitmask DP: dp[mask][i] = min cost to visit cities in mask, ending at i.
function tspHeldKarp(dist) {
  const n = dist.length ;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity)) ;
  for (let i = 0; i < n; i++) dp[1 << i][i] = 0 ;
  for (let mask = 1; mask < (1 << n); mask++) {
    for (let i = 0; i < n; i++) {
      if (!(mask & (1 << i))) continue ;
      for (let j = 0; j < n; j++) {
        if (mask & (1 << j)) continue ;
        const newMask = mask | (1 << j) ;
        dp[newMask][j] = Math.min(dp[newMask][j], dp[mask][i] + dist[i][j]) ;
      }
    }
  }
  let answer = Infinity ;
  const fullMask = (1 << n) - 1 ;
  for (let i = 0; i < n; i++) answer = Math.min(answer, dp[fullMask][i] + dist[i][0]) ;
  return answer ;
}
console.log(tspHeldKarp([
  [0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]
])) ;  // 80

//---------------- 4.6 Bitmask BFS for Shortest Path in Small Graphs -----------------
// BFS over (node, visited_mask) states — for problems with ≤ ~15 nodes
// where visiting a set matters (e.g., "visit all nodes with minimum cost").
function bitmaskBFS(n, adj) {
  // State: (node, visited_mask) — bfs to find shortest path visiting all nodes
  const queue = [] ;
  const visited = new Set() ;
  for (let i = 0; i < n; i++) {
    queue.push([i, 1 << i, 0]) ;   // [node, mask, dist]
    visited.add(`${i},${1 << i}`) ;
  }
  while (queue.length) {
    const [u, mask, d] = queue.shift() ;
    if (mask === (1 << n) - 1) return d ;
    for (const v of adj[u] || []) {
      const newMask = mask | (1 << v) ;
      const key = `${v},${newMask}` ;
      if (!visited.has(key)) {
        visited.add(key) ;
        queue.push([v, newMask, d + 1]) ;
      }
    }
  }
  return -1 ;
}
console.log(bitmaskBFS(4, [[1], [2], [3], []])) ;  // 3 (visit all 4 nodes)

//---------------- 4.7 Bitmask for Set Operations on Small Universes -----------------
// For n <= 32, a subset of {0..n-1} is a 32-bit integer.
// Set operations become bitwise:
//   Union:        A | B
//   Intersection: A & B
//   Difference:   A & ~B
//   Symmetric difference: A ^ B
//   Subset test:  (A & B) === A   (A ⊆ B)
//   Disjoint test: (A & B) === 0
//   Size:         popcount(A)
const setA = 0b1011 ;   // {0, 1, 3}
const setB = 0b0110 ;   // {1, 2}
console.log(showBits(setA | setB), "union") ;         // {0, 1, 2, 3}
console.log(showBits(setA & setB), "intersection") ;  // {1}
console.log(showBits(setA & ~setB), "difference") ;   // {0, 3}
console.log(showBits(setA ^ setB), "sym diff") ;      // {0, 2, 3}
console.log((setA & setB) === setA, "A ⊆ B?") ;       // false
console.log((setA & setB) === 0, "disjoint?") ;       // false

//---------------- 4.8 Bitmask for Game States (Nim, etc.) -----------------
// Nim with piles represented as bitmasks (small piles).
// For multiple independent games combined, the Grundy value is XOR.
function nimWinner(piles) {
  return piles.reduce((acc, x) => acc ^ x, 0) !== 0 ;
}
console.log(nimWinner([1, 2, 3])) ;   // false (1^2^3 = 0 — losing position)
console.log(nimWinner([1, 2, 4])) ;   // true (1^2^4 = 7 ≠ 0 — winning)

//---------------- 4.9 XOR BASIS (Linear Basis over GF(2)) -----------------
// A linear basis of a set of numbers (over GF(2)) supports:
//   - insert number into basis
//   - query maximum XOR obtainable from the set
//   - query whether a target is representable as XOR of subset
class XorBasis {
  constructor() { this.basis = new Array(32).fill(0) ; }
  insert(x) {
    for (let i = 31; i >= 0; i--) {
      if (!(x & (1 << i))) continue ;
      if (!this.basis[i]) { this.basis[i] = x ; return ; }
      x ^= this.basis[i] ;
    }
  }
  maxXor() {
    let result = 0 ;
    for (let i = 31; i >= 0; i--) {
      result = Math.max(result, result ^ this.basis[i]) ;
    }
    return result ;
  }
  canRepresent(x) {
    for (let i = 31; i >= 0; i--) {
      if (!(x & (1 << i))) continue ;
      if (!this.basis[i]) return false ;
      x ^= this.basis[i] ;
    }
    return x === 0 ;
  }
}
const basis = new XorBasis() ;
[3, 5, 6].forEach(x => basis.insert(x)) ;
console.log(basis.maxXor()) ;          // 6 (3^5 = 6)
console.log(basis.canRepresent(1)) ;   // false (3^5=6, 3^6=5, 5^6=3, none = 1)
console.log(basis.canRepresent(6)) ;   // true


//============= 5. BITWISE IN JAVASCRIPT — SPECIFIC HACKS =========================================

//---------------- 5.1 Fast floor division by 2^k -----------------
// x >> k (for x >= 0, x < 2^31)
// Fast for 32-bit integers; use Math.floor for larger or non-integer
function fastFloorDiv2(x) { return x >> 1 ; }
function fastFloorDiv4(x) { return x >> 2 ; }
console.log(fastFloorDiv2(7)) ;     // 3 (vs 3.5)
console.log(fastFloorDiv2(-7)) ;    // -4 (floor(-3.5) = -4) — arithmetic shift rounds toward -infinity

//---------------- 5.2 Fast truncation (toward zero) division by 2^k -----------------
// (x < 0 ? -((-x) >> k) : x >> k)
function fastTruncDiv2(x) {
  return x < 0 ? -((-x) >> 1) : x >> 1 ;
}
console.log(fastTruncDiv2(-7)) ;   // -3 (trunc toward zero)
console.log(fastTruncDiv2(7)) ;    // 3

//---------------- 5.3 Fast ceil division by 2^k -----------------
// For positive x: (x + (1 << k) - 1) >> k
function fastCeilDiv2(x) {
  return (x + 1) >> 1 ;
}
console.log(fastCeilDiv2(7)) ;   // 4
console.log(fastCeilDiv2(8)) ;   // 4

//---------------- 5.4 Fast string-to-int for binary -----------------
// parseInt(s, 2) works, but bitwise is faster for long strings:
function binaryToInt(s) {
  let result = 0 ;
  for (let i = 0; i < s.length; i++) {
    result = (result << 1) | (s.charCodeAt(i) - 48) ;
  }
  return result ;
}
console.log(binaryToInt("1101")) ;  // 13

//---------------- 5.5 Fast int-to-string for binary -----------------
// x.toString(2) — V8 has optimized this; no need to hand-roll unless you want to.
console.log((123456).toString(2)) ;

//---------------- 5.6 Iterate over all set bits — for-of style -----------------
function forEachSetBit(x, fn) {
  for (let i = x; i !== 0; i &= i - 1) {
    const bit = i & -i ;
    fn(bit, Math.log2(bit)) ;
  }
}
forEachSetBit(0b10110, (bit, idx) => console.log(`set bit at ${idx} (value ${bit})`)) ;

//---------------- 5.7 Test if a string has all unique chars — bitmask (lowercase a-z) -----------------
function hasUniqueChars(s) {
  if (s.length > 26) return false ;   // pigeonhole principle
  let seen = 0 ;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97 ;   // 'a' -> 0, 'z' -> 25
    if (c < 0 || c > 25) return false ;
    if (seen & (1 << c)) return false ;
    seen |= (1 << c) ;
  }
  return true ;
}
console.log(hasUniqueChars("abcdef")) ;       // true
console.log(hasUniqueChars("abcdefa")) ;      // false (a repeated)
console.log(hasUniqueChars("abcz")) ;         // true

// WHY: bitmask uses O(1) space (one integer) instead of O(26) boolean array.
// Same trick works for any alphabet ≤ 32 (or ≤ 64 with BigInt).

//---------------- 5.8 Check if a string is an anagram — bit count -----------------
// (Only works if we track counts, not just presence.)
// For anagram check of lowercase strings, count character frequencies (not bitmask
// — bitmask only tracks presence). For presence check (all chars unique, etc.), bitmask works.

//---------------- 5.9 Bitwise clamp (branchless) -----------------
// Clamp x to [lo, hi] — branchless variant:
function clampBitwise(x, lo, hi) {
  const mask = -(x > lo) & (x < hi ? x : hi) | -(x <= lo) & lo ;
  // Hmm — the simple branchless min/max uses comparisons anyway.
  // Better:  max(lo, min(x, hi)) using the branchless min/max from Section 3.14
  return Math.max(lo, Math.min(x, hi)) ;   // not bitwise, but clear
}
// TRULY branchless without comparisons (using sign bit):
function clampBranchless(x, lo, hi) {
  const m = (x - lo) >> 31 ;        // -1 if x < lo, 0 otherwise (careful: x - lo may overflow)
  x = (x & ~m) | (lo & m) ;
  const m2 = (hi - x) >> 31 ;       // -1 if hi < x, 0 otherwise
  x = (x & ~m2) | (hi & m2) ;
  return x ;
}
console.log(clampBranchless(15, 0, 10)) ;  // 10
console.log(clampBranchless(-5, 0, 10)) ;  // 0
console.log(clampBranchless(5, 0, 10)) ;   // 5

//---------------- 5.10 Enumerate all permutations using next_permutation trick -----------------
// (Not bitwise, but uses array manipulation — skip.)

//---------------- 5.11 Reverse the order of bits via lookup -----------------
// (Covered in 3.36 — precomputed BYTE_REVERSE table)

//---------------- 5.12 Fast multiplication with Math.imul -----------------
// JavaScript numbers are floats; `*` uses float math. For 32-bit integer multiply,
// Math.imul(a, b) is faster and gives 32-bit wrap-around.
console.log(Math.imul(3, 4)) ;              // 12
console.log(Math.imul(0xFFFFFFFF, 2)) ;     // -2 (32-bit wrap)
console.log(3 * 4) ;                        // 12 (same for small)
console.log(0xFFFFFFFF * 2) ;               // 8589934590 (float — not wrapped!)
console.log(Math.imul(0xFFFFFFFF, 2)) ;     // -2 (32-bit wrapped — what you want for hash functions)

// WHY: for hash functions (MurmurHash, FNV), use Math.imul for correct 32-bit multiply.
// Regular `*` can lose precision for large integers.

//---------------- 5.13 Fast 32-bit hash mixing -----------------
function mix32(x) {
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) ;
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) ;
  x = x ^ (x >>> 16) ;
  return x >>> 0 ;
}
console.log(mix32(42)) ;
console.log(mix32(43)) ;
// Strong avalanche: flipping one input bit flips ~half output bits.

//---------------- 5.14 SipHash (keyed hash for DoS resistance) -----------------
// Used by V8 for Map/Set. Complex — not implemented here, but the idea is:
//   - Use a secret key (random per runtime) — attacker can't predict collisions
//   - 64-bit or 128-bit output
//   - 4-round SipHash (fast) or SipHash-2-4 (more secure)

//---------------- 5.15 32-bit vs 64-bit considerations -----------------
// - JS bitwise is 32-bit (signed)
// - For 64-bit operations, use BigInt (slower but exact):
//   const x = 0xFFFFFFFFFFFFFFFFn ;
//   (x & 0xFFn).toString(16)   // "ff"
// - For 53-bit safe integer operations, use regular * / + (not bitwise):
//   const y = Math.pow(2, 53) - 1 ;   // 9007199254740991 — max safe integer
// - For 64-bit hash mixing, split into hi/lo 32-bit words:
//   lo = x & 0xFFFFFFFF ; hi = (x / 0x100000000) >>> 0  (for x < 2^53)

//---------------- 5.16 BigInt bitwise operations -----------------
const a = 0xFFFFFFFFn ;
const b = 0x123456789ABCDEF0n ;
console.log(a & b) ;           // 0xFFFFFFFFn & lower bits
console.log(b >> 32n) ;        // high 32 bits as BigInt
console.log(1n << 100n) ;      // huge power of 2 — works!
console.log((1n << 64n) - 1n) ; // 2^64 - 1

// BigInt is slower than Number (heap allocation), so use only when 32-bit isn't enough.
// For modular exponentiation (RSA, Miller-Rabin), BigInt is essential.

//---------------- 5.17 Performance considerations -----------------
// - Bitwise ops are JIT-compiled to single CPU instructions (fastest possible)
// - Math.imul is fast for 32-bit multiply (avoid float overhead)
// - Avoid mixing big Numbers with bitwise ops (truncation to 32-bit)
// - Use typed arrays (Int32Array, Uint32Array) for large arrays of bits
// - Consider BigInt only if 32-bit is insufficient (e.g., > 2^31 for positive,
//   or need arbitrary precision for hashing/crypto)
// - Loop with `x &= x - 1` to iterate set bits is O(popcount) — faster than for-loop
//   over all 32 bits


//============= 6. BITWISE APPLICATIONS =========================================

//---------------- 6.1 Graphics — Alpha Blending -----------------
// Alpha blend: out = src * alpha + dst * (1 - alpha)
// 8-bit alpha in [0, 255]; use >> 8 for / 256 (not / 255 — approximation).
function alphaBlend(src, dst, alpha) {
  // src, dst: 0xRRGGBB (24-bit)
  const sr = (src >> 16) & 0xFF, sg = (src >> 8) & 0xFF, sb = src & 0xFF ;
  const dr = (dst >> 16) & 0xFF, dg = (dst >> 8) & 0xFF, db = dst & 0xFF ;
  const r = (sr * alpha + dr * (255 - alpha)) >> 8 ;
  const g = (sg * alpha + dg * (255 - alpha)) >> 8 ;
  const b = (sb * alpha + db * (255 - alpha)) >> 8 ;
  return (r << 16) | (g << 8) | b ;
}

//---------------- 6.2 Chess Engine — Bitboards -----------------
// A chess board is 64 squares = one 64-bit integer (bitboard).
// Each piece type + color = one bitboard.
// Operations: AND, OR, XOR, shifts (for moves), bit scans.
// JavaScript: use two 32-bit words (hi, lo) or BigInt for 64-bit bitboards.
function createBitboard() {
  return { hi: 0, lo: 0 } ;   // 64 bits as two 32-bit words
}
function setSquare(bb, sq) {
  if (sq < 32) bb.lo |= (1 << sq) ;
  else bb.hi |= (1 << (sq - 32)) ;
}
function hasSquare(bb, sq) {
  return sq < 32 ? (bb.lo & (1 << sq)) !== 0 : (bb.hi & (1 << (sq - 32))) !== 0 ;
}
const bb = createBitboard() ;
setSquare(bb, 0) ;   // a1
setSquare(bb, 7) ;   // h1
setSquare(bb, 63) ;  // h8
console.log(bb) ;    // { hi: -2147483648, lo: 129 } — h8, a1, h1 set

//---------------- 6.3 Cryptography — XOR One-Time Pad -----------------
// Encrypt: ciphertext = plaintext XOR key  (key must be as long as plaintext, random)
// Decrypt: plaintext = ciphertext XOR key
function xorCipher(text, key) {
  const result = [] ;
  for (let i = 0; i < text.length; i++) {
    result.push(text.charCodeAt(i) ^ key.charCodeAt(i % key.length)) ;
  }
  return result ;
}
function xorDecipher(cipher, key) {
  let result = "" ;
  for (let i = 0; i < cipher.length; i++) {
    result += String.fromCharCode(cipher[i] ^ key.charCodeAt(i % key.length)) ;
  }
  return result ;
}
const message = "Hello, World!" ;
const key = "SECRETKEY123" ;
const cipher = xorCipher(message, key) ;
console.log(cipher) ;                       // array of encrypted codes
console.log(xorDecipher(cipher, key)) ;     // "Hello, World!"

// NOTE: This is a TOY example. Real one-time pad requires:
//   - key length >= message length
//   - key truly random
//   - key used only ONCE (hence "one-time")
// Reusing a key with XOR breaks security (two ciphertexts XORed = plaintext XOR).
// For real crypto, use AES/ChaCha20.

//---------------- 6.4 Compression — Bit Packing -----------------
// Pack multiple small integers into a single 32-bit or 64-bit integer.
// Example: 4 8-bit values in 32 bits:
function pack4Bytes(b0, b1, b2, b3) {
  return ((b0 & 0xFF) << 24) | ((b1 & 0xFF) << 16) | ((b2 & 0xFF) << 8) | (b3 & 0xFF) ;
}
function unpack4Bytes(x) {
  return [
    (x >>> 24) & 0xFF,
    (x >>> 16) & 0xFF,
    (x >>> 8) & 0xFF,
    x & 0xFF
  ] ;
}
console.log(pack4Bytes(0x12, 0x34, 0x56, 0x78).toString(16)) ;   // "12345678"
console.log(unpack4Bytes(0x12345678)) ;                          // [18, 52, 86, 120]

//---------------- 6.5 Bit Vectors for Sets -----------------
// A set of n elements (n <= 32) represented as a 32-bit integer.
// Operations become bitwise (Section 4.7).
// For n <= 2^32, use multiple words; or Uint32Array for arbitrary n.
class BitVector {
  constructor(n) {
    this.n = n ;
    this.words = new Uint32Array(Math.ceil(n / 32)) ;
  }
  set(i) { this.words[i >> 5] |= (1 << (i & 31)) ; }
  clear(i) { this.words[i >> 5] &= ~(1 << (i & 31)) ; }
  test(i) { return (this.words[i >> 5] & (1 << (i & 31))) !== 0 ; }
  toggle(i) { this.words[i >> 5] ^= (1 << (i & 31)) ; }
  count() {
    let total = 0 ;
    for (const w of this.words) {
      let x = w ;
      while (x) { x &= x - 1 ; total++ ; }
    }
    return total ;
  }
}
const bv = new BitVector(100) ;
bv.set(5) ; bv.set(50) ; bv.set(99) ;
console.log(bv.test(50)) ;    // true
console.log(bv.count()) ;     // 3
bv.clear(50) ;
console.log(bv.count()) ;     // 2

//---------------- 6.6 Network Protocols — IP Address Packing -----------------
// IPv4: 4 bytes packed in a 32-bit integer
function parseIPv4(ip) {
  const parts = ip.split(".").map(Number) ;
  return (parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3] ;
}
function ipv4ToString(n) {
  return [(n >>> 24) & 0xFF, (n >>> 16) & 0xFF, (n >>> 8) & 0xFF, n & 0xFF].join(".") ;
}
console.log(parseIPv4("192.168.1.1")) ;         // -1062731519 (signed)
console.log((parseIPv4("192.168.1.1") >>> 0).toString(16)) ;  // "c0a80101"
console.log(ipv4ToString(parseIPv4("192.168.1.1"))) ;  // "192.168.1.1"

//---------------- 6.7 RGB Color Manipulation -----------------
// Extract/insert channels, invert, grayscale, etc.
function invertColor(rgb) {
  return (~rgb) & 0xFFFFFF ;
}
function darkenColor(rgb, factor) {
  const r = ((rgb >> 16) & 0xFF) * factor >> 8 ;
  const g = ((rgb >> 8) & 0xFF) * factor >> 8 ;
  const b = (rgb & 0xFF) * factor >> 8 ;
  return (r << 16) | (g << 8) | b ;
}
const c = 0xFF8000 ;   // orange
console.log(invertColor(c).toString(16)) ;     // "ff7fff" (complement)
console.log(darkenColor(c, 128).toString(16)) ; // "7f4000"

//---------------- 6.8 Fast Sieve of Eratosthenes (Bit Set) -----------------
// Uses a bitset for primality — 8× memory savings (Section 3.44).

//---------------- 6.9 Game of Life with Bitboards -----------------
// Each cell is a bit; neighbors computed via shifts.
// (Implementation complex — see Bitboard references for details.)
// For small grids (≤ 32×32), a single 1024-bit board fits in 32 uint32s.
// Shifts and masks compute neighbor counts in parallel.

//---------------- 6.10 POPCOUNT via hardware instruction (conceptual) -----------------
// Modern CPUs have POPCNT (x86) / CNT (ARM) — single instruction for popcount.
// JS doesn't expose this directly, but JIT may recognize the SWAR pattern.
// For highest performance in JS, use the SWAR formula (Section 3.4) or a lookup table.

//---------------- 6.11 Bloom Filter with Bitsets -----------------
class BloomFilter {
  constructor(m = 1024, k = 3) {
    this.m = m ;
    this.k = k ;
    this.bits = new Uint8Array(Math.ceil(m / 8)) ;
  }
  _hashes(str) {
    // Simple double hashing (FNV-1a + Murmur-inspired)
    let h1 = 2166136261, h2 = 5381 ;
    for (let i = 0; i < str.length; i++) {
      h1 = Math.imul(h1 ^ str.charCodeAt(i), 16777619) >>> 0 ;
      h2 = ((h2 << 5) + h2 + str.charCodeAt(i)) >>> 0 ;
    }
    const hashes = [] ;
    for (let i = 0; i < this.k; i++) hashes.push((h1 + i * h2) % this.m) ;
    return hashes ;
  }
  add(str) {
    for (const h of this._hashes(str)) {
      this.bits[h >> 3] |= (1 << (h & 7)) ;
    }
  }
  contains(str) {
    for (const h of this._hashes(str)) {
      if (!(this.bits[h >> 3] & (1 << (h & 7)))) return false ;
    }
    return true ;
  }
}
const bf = new BloomFilter(1024, 3) ;
["alice", "bob", "carol"].forEach(x => bf.add(x)) ;
console.log(bf.contains("alice")) ;   // true
console.log(bf.contains("dave")) ;    // false (probably — could be false positive)


//============= 7. COMMON PITFALLS (BITWISE IN JAVASCRIPT) =========================================

// 1.  32-BIT TRUNCATION: JS bitwise operates on 32-bit SIGNED integers.
//     Numbers > 2^31 (or < -2^31) wrap around — check before bitwise.
//     Example: 2^31 << 1 = 0 (not 2^32)
// 2.  SHIFT AMOUNT MODULO 32: `x << 32` is the same as `x << 0` (shift mod 32).
//     Example: 1 << 32 === 1, not 2^32.
// 3.  >>> vs >> FOR NEGATIVES: >> preserves sign, >>> fills with 0.
//     For negative numbers, >> gives arithmetic shift; >>> treats as unsigned.
// 4.  ~x = -(x + 1) FOR 32-BIT: ~5 = -6, not 2^32 - 6 in JS (bitwise ops are 32-bit).
//     To get bitwise complement in unsigned 32-bit, use `~x >>> 0`.
// 5.  PRECEDENCE: `a + b << 1` parses as `(a + b) << 1`? No — shift has HIGHER
//     precedence than +, so `a + b << 1` = `a + (b << 1)`. Use parentheses!
//     Also: `1 << 2 + 3` = `1 << 5` (because + > << in JS? No — << has HIGHER
//     precedence than +. So `1 << 2 + 3` = `(1 << 2) + 3` = 7. Use parens!)
// 6.  -1 IS ALL ONES:  -1 in 32-bit is 0xFFFFFFFF.  x & -1 = x.  x | -1 = -1.
//     Use ~0 for the same effect.
// 7.  BIT 31 IS SIGN: 1 << 31 = -2147483648 (negative). Use >>> 0 to get +2147483648.
//     Or use BigInt for bit 31 or higher.
// 8.  NUMBER.MAX_SAFE_INTEGER = 2^53 - 1: larger numbers lose precision in arithmetic.
//     Don't use bitwise with these numbers — use BigInt.
// 9.  BIGINT MIXING: You CANNOT mix BigInt and Number in bitwise ops (TypeError).
//     Convert explicitly: `1n << 3n`, not `1 << 3n`.
// 10. XOR-SWAP ALIASING: `a ^= a` (same variable) sets a = 0.
//     In arrays, `arr[i] ^= arr[j]` when i === j sets arr[i] = 0.
//     Use temp variable if unsure — or better, use `[a, b] = [b, a]` (destructuring swap).
// 11. LOG2 VS POPCOUNT: Math.log2(x) gives position, not popcount. Use SWAR or
//     lookup for popcount. Math.clz32 gives leading zeros — use 31 - clz32(x) for MSB.
// 12. BIT POSITION 0 IS LSB: In JS, bit 0 = rightmost (value 1). Don't confuse
//     with big-endian indexing.
// 13. NaN AND INFINITY: Bitwise ops on NaN, Infinity return 0 (ToInt32(NaN) = 0).
//     `NaN | 0 === 0`, `Infinity | 0 === 0`. Silent bugs!
// 14. FLOAT TO INT: `x | 0` truncates toward zero (works for |x| < 2^31).
//     For larger floats, use Math.trunc(x) — but result may lose precision.
// 15. STRING TO INT: `s | 0` parses numeric prefix (like parseInt).
//     `"42abc" | 0 === 42`, `"abc" | 0 === 0`. Use parseInt for explicit parsing.
// 16. SHIFT BY NON-INTEGER: `x << 1.5` — shift amount is ToUint32(1.5) = 1.
//     Shift amounts are always integer (truncated).
// 17. NEGATIVE SHIFT AMOUNT: `x << -1` — shift amount is ToUint32(-1) = 2^32-1,
//     then mod 32 = 31. `x << -1` = `x << 31`. Nonsense — avoid.
// 18. COMPARING SIGNED vs UNSIGNED: `(x >>> 0) > 0` vs `x > 0` differ for negative x.
//     Use >>> 0 for unsigned comparison.
// 19. INT32ARRAY TRUNCATION: `new Int32Array([2147483648])[0]` = -2147483648.
//     Values are truncated to 32-bit signed. Use Uint32Array for unsigned.
// 20. BITWISE IN LOOP CONDITIONS: `while (x | 0)` — x | 0 is 32-bit, but if x is a
//     large float, this truncates. Might loop forever if x is a float that truncates to 0.
// 21. `~` VS `!`: `~x` is bitwise NOT (flips bits); `!x` is logical NOT (boolean).
//     `!!x` converts to boolean. Different semantics!
// 22. `^` AS POWER: `2 ^ 3` is 1 (XOR), NOT 8 (2³). Use `2 ** 3` or `Math.pow(2, 3)`.
// 23. `&` VS `&&`: bitwise AND vs logical AND. `a & b` evaluates both; `a && b` short-circuits.
// 24. `|` VS `||`: bitwise OR vs logical OR. `a | b` always evaluates b.
// 25. UNSIGNED RIGHT SHIFT ON NEGATIVES: `(-1) >>> 1` = 2147483647 (not -1). Be careful.
// 26. `Math.imul` vs `*`: for values that fit in 32 bits, both give same result.
//     For overflow, `*` loses precision; `Math.imul` wraps 32-bit correctly.
// 27. BITMASK OF SIZE > 32: For > 32 flags, use BigInt or multiple integers (array of words).
//     Or use Sets for sparse flags.
// 28. PERFORMANCE OF BIGINT: BigInt bitwise is MUCH slower than Number bitwise (10-50×).
//     Use only when 32-bit is insufficient (crypto, arbitrary precision).
// 29. BIT VECTOR BOUNDS: BitVector.set(i) with i >= n may silently corrupt memory
//     (out-of-bounds writes in typed arrays are ignored — but wrong bit position).
// 30. HASH COLLISIONS IN BITWISE HASHING: mixing functions like MurmurHash are not
//     cryptographically secure — adversarial inputs can force collisions (DoS).
//     Use SipHash (keyed) for hash tables, SHA-256 for crypto.
// 31. XOR "ENCRYPTION" IS WEAK: XOR with a repeating key (Vigenère) is broken by
//     frequency analysis. Use real crypto for security.
// 32. POPCOUNT OF NEGATIVE: popcount(-1) in JS = 32 (all bits set). If you want
//     unsigned-only, use x >>> 0 first.
// 33. `x & 1` FOR NEGATIVE: `(-1) & 1 = 1` (odd), `(-2) & 1 = 0` (even).
//     Works correctly because LSB of two's complement encodes parity.
// 34. `Math.abs` OF MIN_INT: `Math.abs(-2147483648)` = 2147483648 (works as float),
//     but `absBitwise(-2147483648)` overflows back to -2147483648.
// 35. BIT SHIFT ON NEGATIVE: `(-1) << 1 = -2` (correct: -1 × 2 = -2).
//     `(-1) >> 1 = -1` (floor(-0.5) = -1) — arithmetic shift.
// 36. `>>> 0` FOR UNSIGNED: `x >>> 0` converts to unsigned 32-bit integer.
//     Use for: hash outputs, bit masks, unsigned comparisons.
// 37. BITWISE `| 0` FOR TRUNCATION: `x | 0` truncates floats to 32-bit ints,
//     but only safe for |x| < 2^31. For larger, use Math.floor/trunc.
// 38. `~~x` FOR TRUNCATION: `~~3.7 = 3` (same as `x | 0`). Faster but same range limit.
// 39. `x.toString(2)` IS SLOW: for hot loops, use bit-by-bit extraction or SWAR.
// 40. STRING INDEXING: `"abc"[i]` gives a character, not a byte. For binary strings,
//     use `s.charCodeAt(i)` and consider ASCII (byte = char code for ASCII).
// 41. TEXT ENCODING: JS strings are UTF-16. Multi-byte characters complicate bitwise.
//     For binary data, use ArrayBuffer/Uint8Array.
// 42. USING & INSTEAD OF MOD: `x % 2^k` = `x & (2^k - 1)` — but ONLY for power-of-2
//     modulus. `x % 3` is NOT `x & 2`.
// 43. ROUNDING DOWN: `x & ~((1 << k) - 1)` rounds down to multiple of 2^k — but
//     for negative x, "round down" depends on interpretation. Be careful.
// 44. BITWISE SORTING: sorting bit-by-bit (radix sort) is different from numeric sort.
//     `x.toString(2)` gives binary string, sorted lexicographically not numerically.
// 45. SUBMASK ENUMERATION: `(sub - 1) & mask` enumerates submasks, but `sub = 0` is
//     special — `0 - 1 = -1`, `-1 & mask = mask` (infinite loop if you don't
//     handle the 0 case!).
// 46. GOSPER'S HACK OVERFLOW: for large bit patterns, `mask + c` can overflow 32-bit.
//     Use BigInt or limit n ≤ 30 for subsets.
// 47. BITFIELDS DECODE ORDER: MSB vs LSB order in packed fields is convention —
//     document your bit layout (e.g., RGBA: R in bits 24-31, A in bits 0-7).
// 48. INTEGER OVERFLOW IN ADD: `a + b` in JS doesn't overflow (float), but bitwise
//     operations wrap 32-bit. Mixing `+` and bitwise can give unexpected results.
// 49. UNSIGNED COMPARISON: `(x >>> 0) > (y >>> 0)` — both unsigned. Otherwise
//     JS compares as signed floats.
// 50. SHIFT LEFT BY 31: `1 << 31 = -2147483648`. To get unsigned bit 31:
//     `(1 << 31) >>> 0 = 2147483648`. Or `1n << 31n` with BigInt.
// 51. USING BIGINT FOR LARGE CONSTANTS: `0xFFFFFFFFn` (with `n` suffix) — not `0xFFFFFFFF`
//     (which is a Number and loses precision only above 2^53 — for 32-bit it's fine).
// 52. SIGNED VS UNSIGNED HASHING: hash functions should output unsigned 32-bit.
//     `hash & 0xFFFFFFFF` gives unsigned; `hash >>> 0` same. Don't use `hash` directly.
// 53. MIXING TYPED ARRAYS: `Int32Array` for signed values, `Uint32Array` for unsigned.
//     Choose based on the value range and comparisons.
// 54. PERFORMANCE OF POPCOUNT: SWAR in JS may be JIT-optimized differently across
//     engines. Benchmark before optimizing.
// 55. X86 POPCNT ISN'T EXPOSED: No direct JS access — SWAR is the portable way.
// 56. BITWISE XOR WITH `0`: `x ^ 0 = x` (no-op). Sometimes used to coerce to 32-bit:
//     `x ^ 0` = `x | 0` = `~~x`. Use whichever is clearest.
// 57. `~~` PITFALL: `~~"123"` = 123 (works), `~~"abc"` = 0. Same as `"abc" | 0`.
//     But `~~NaN` = 0 — silent bug if NaN.
// 58. UNDEFINED IN BITWISE: `undefined | 0 = 0`, `undefined << 1 = 0`. No error, but
//     silent bug if you meant to handle undefined.
// 59. NULL IN BITWISE: `null | 0 = 0`. Also silent.
// 60. `1 << i` FOR i >= 31: `1 << 31` is negative, `1 << 32` is 1 (wrapped).
//     For arbitrary i, use `BigInt(1) << BigInt(i)` or check bounds.


//============= 8. QUICK REFERENCE: BITWISE OPERATORS & HACKS =========================================

// OPERATORS:
//   &     AND             bits both 1
//   |     OR              bits either 1
//   ^     XOR             bits differ
//   ~     NOT             flip bits (32-bit: -(x+1))
//   <<    left shift      x * 2^k (32-bit wrap)
//   >>    signed right    floor(x / 2^k) (arithmetic shift)
//   >>>   unsigned right  floor(unsigned / 2^k) (fills with 0)
//
// BASIC BIT OPERATIONS (bit position i):
//   GET bit i:      (x >> i) & 1
//   SET bit i:      x | (1 << i)
//   CLEAR bit i:    x & ~(1 << i)
//   TOGGLE bit i:   x ^ (1 << i)
//   TEST bit i:     (x & (1 << i)) !== 0
//
// CLASSIC HACKS:
//   isEven(x)             (x & 1) === 0
//   isOdd(x)              (x & 1) === 1
//   isPow2(x)             x > 0 && (x & (x-1)) === 0
//   isPow4(x)             x > 0 && (x & (x-1)) === 0 && (x & 0xAAAAAAAA) === 0
//   lowbit(x)             x & -x
//   clearLowestBit(x)     x & (x - 1)
//   popcount(x)           SWAR: see 3.4; Kernighan: while(x){x&=x-1; count++}
//   abs(x)                (x ^ (x>>31)) - (x>>31)
//   sign(x)               (x>>31) | (x !== 0 ? 1 : 0)
//   min(a,b)              b ^ ((a^b) & -(a<b))
//   max(a,b)              a ^ ((a^b) & -(a<b))
//   swap(a,b)             a^=b; b^=a; a^=b (careful with aliasing)
//   nextSamePopcount(x)   Gosper's hack — see 3.15
//   roundDownPow2(x,k)    x & ~((1<<k)-1)
//   roundUpPow2(x,k)      (x + (1<<k)-1) & ~((1<<k)-1)
//   nextPowerOf2(x)       x--; x|=x>>1; ...; return x+1
//   modPow2(x,k)          x & ((1<<k)-1)
//   toggleAdjacentBits    ((x & 0xAAAAAAAA) >>> 1) | ((x & 0x55555555) << 1)
//   reverseBits(x)        see 3.16 (5 stages)
//   reverseByte(x)        BYTE_REVERSE[x & 0xFF] (lookup table)
//   msbPosition(x)        31 - Math.clz32(x)
//   lsbPosition(x)        31 - Math.clz32(x & -x)
//
// BITWISE SET OPERATIONS (for masks ≤ 32 bits):
//   Union:        A | B
//   Intersection: A & B
//   Difference:   A & ~B
//   Sym diff:     A ^ B
//   Subset:       (A & B) === A
//   Disjoint:     (A & B) === 0
//
// ITERATE ALL SUBSETS OF MASK m:
//   sub = m
//   while (sub > 0) { process(sub); sub = (sub - 1) & m }
//   process(0)   // include empty
//
// ITERATE ALL SET BITS:
//   while (x) { bit = x & -x; process(bit); x &= x - 1 }
//
// ITERATE ALL SUBSETS OF SIZE k FROM n:
//   Use Gosper's hack — see 3.15
//
// ITERATE ALL 2^n SUBSETS:
//   for (mask = 0; mask < (1 << n); mask++) ...
//
// GRAY CODE:
//   gray(n) = n ^ (n >> 1)
//   binary(g) = g ^ (g >> 1) ^ (g >> 2) ^ ... (XOR all shifts)
//
// BITMASKS FOR FLAGS:
//   FLAG_A = 1 << 0 ; FLAG_B = 1 << 1 ; ...
//   combine:  FLAG_A | FLAG_B
//   test:     mask & FLAG_A
//   set:      mask |= FLAG_A
//   clear:    mask &= ~FLAG_A
//   toggle:   mask ^= FLAG_A
//
// 32-BIT CONSTANTS:
//   0x55555555   alternating bits (0101...) — for SWAR
//   0x33333333   pairs (0011...) — for SWAR
//   0x0F0F0F0F   nibbles (00001111...) — for SWAR
//   0xAAAAAAAA   alternating (1010...) — for bit position masks
//   0xFFFFFFFF   all ones (32-bit) — for masks, sign checks
//   0x0000FFFF   lower 16 bits
//   0xFFFF0000   upper 16 bits
//
// BIGINT (for > 32 bits):
//   const x = 1n << 100n ;      // 2^100
//   x.toString(2) ;             // binary string
//   x & y, x | y, x ^ y ;       // bitwise (both must be BigInt)
//   x >> 1n ;                   // right shift (BigInt shift count)
//   Use BigInt for: crypto (RSA), arbitrary precision, 64+ bit hashes
//
// JAVASCRIPT-SPECIFIC GOTCHAS:
//   32-bit signed for all bitwise ops (except >>>)
//   Shift amount mod 32: x << 32 = x << 0
//   ~x = -(x+1), not 2^32-1
//   1 << 31 = -2147483648 (use >>> 0 for +2147483648)
//   Math.imul for 32-bit multiply (avoid float precision issues)
//   Math.clz32 for leading zeros
//   BigInt mixed with Number in bitwise = TypeError
//   `x | 0` truncates to 32-bit int (works for |x| < 2^31)
//   No popcount intrinsic; SWAR or lookup
//   No rotate intrinsic; emulate with shifts
//   No 64-bit native; use BigInt or manual hi/lo
//
// PERFORMANCE TIPS:
//   Bitwise ops are 1 CPU instruction (fastest possible)
//   Math.imul for 32-bit multiply is faster than float *
//   Use typed arrays (Int32Array, Uint32Array) for bit arrays
//   Loop with `x &= x - 1` for sparse bit iteration
//   SWAR does popcount/reversal in O(log 32) = 5 ops
//   Avoid BigInt unless 32-bit insufficient
//   Benchmark before optimizing — V8 may have already optimized your code