//----------------------------------------------------------------------------------------------
//-------------------------- Arrays in JavaScript ----------------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Arrays =========================================

// Array is an ordered, indexed collection of values
// Array is a special kind of OBJECT (typeof [] === "object")
// Arrays are resizable and can hold mixed types
// Arrays are reference types: assignment copies the REFERENCE, not the contents
// Array indices are 0-based
// Arrays are NOT fixed-length and NOT type-restricted (unlike C/Java arrays)
console.log(typeof []) ;              // "object"
console.log(Array.isArray([])) ;      // true
console.log(Array.isArray("hello")) ; // false

//---------------- Array Creation Methods -----------------
//1. Array literal (most common, preferred)
const literal = [1, 2, 3] ;
console.log(literal) ;  // [1, 2, 3]

//2. Array constructor
const constructed = new Array(3) ;        // creates array of length 3 with EMPTY slots
const constructed2 = new Array(1, 2, 3) ; // creates [1, 2, 3]
console.log(constructed) ;   // [ <3 empty items> ]
console.log(constructed2) ;  // [1, 2, 3]

//3. Array.of() -> creates array from arguments (safer than new Array)
console.log(Array.of(3)) ;        // [3]  (NOT length 3)
console.log(Array.of(1, 2, 3)) ;  // [1, 2, 3]

//4. Array.from() -> creates array from iterable or array-like
console.log(Array.from("hello")) ;          // ["h", "e", "l", "l", "o"]
console.log(Array.from([1, 2, 3], x => x * 2)) ; // [2, 4, 6]
console.log(Array.from({ length: 3 }, (_, i) => i)) ; // [0, 1, 2]

//5. Spread operator -> shallow copy
const original = [1, 2, 3] ;
const copy = [...original] ;
console.log(copy) ;  // [1, 2, 3]

//---------------- Length and Access -----------------
const arr = ["a", "b", "c"] ;

//1. length -> number of elements
console.log(arr.length) ;  // 3

//2. Bracket notation -> undefined if out of bounds
console.log(arr[0]) ;     // "a"
console.log(arr[10]) ;    // undefined

//3. at(index) -> supports negative indexing (ES2022)
console.log(arr.at(-1)) ; // "c"
console.log(arr.at(10)) ; // undefined

//4. Last element
console.log(arr[arr.length - 1]) ; // "c"

//5. Setting an index beyond length creates empty slots (sparse array)
const sparse = [] ;
sparse[3] = "d" ;
console.log(sparse) ;         // [ <3 empty items>, "d" ]
console.log(sparse.length) ;  // 4

//6. length is writable -> truncates or extends
const truncated = [1, 2, 3, 4] ;
truncated.length = 2 ;
console.log(truncated) ;  // [1, 2]

//---------------- Adding and Removing Elements -----------------
const stack = [1, 2, 3] ;

//1. push() -> adds to END, returns new length
console.log(stack.push(4)) ;   // 4
console.log(stack) ;           // [1, 2, 3, 4]

//2. pop() -> removes from END, returns removed element
console.log(stack.pop()) ;     // 4
console.log(stack) ;           // [1, 2, 3]

//3. unshift() -> adds to START, returns new length
console.log(stack.unshift(0)) ; // 4
console.log(stack) ;            // [0, 1, 2, 3]

//4. shift() -> removes from START, returns removed element
console.log(stack.shift()) ;    // 0
console.log(stack) ;            // [1, 2, 3]

//---------------- Search and Judgment -----------------
const nums = [10, 20, 30, 20] ;

//1. includes(value) -> boolean (uses SameValueZero)
console.log(nums.includes(20)) ;    // true
console.log(nums.includes(99)) ;    // false

//2. indexOf(value) -> first index, -1 if not found
console.log(nums.indexOf(20)) ;     // 1
console.log(nums.indexOf(99)) ;     // -1

//3. lastIndexOf(value) -> last index
console.log(nums.lastIndexOf(20)) ; // 3

//4. indexOf with second argument = start position
console.log(nums.indexOf(20, 2)) ;  // 3

//5. find(callback) -> first ELEMENT that satisfies condition, undefined if none
console.log(nums.find(n => n > 15)) ;  // 20

//6. findIndex(callback) -> index of first element that satisfies condition, -1 if none
console.log(nums.findIndex(n => n > 15)) ; // 1

//7. findLast() / findLastIndex() -> search from the end (ES2023)
console.log(nums.findLast(n => n > 15)) ;      // 20
console.log(nums.findLastIndex(n => n > 15)) ; // 3

//8. some(callback) -> true if ANY element satisfies condition
console.log(nums.some(n => n > 25)) ;  // true

//9. every(callback) -> true if ALL elements satisfy condition
console.log(nums.every(n => n > 5)) ;  // true
console.log(nums.every(n => n > 15)) ; // false

//---------------- Extraction and Slicing -----------------
const word = ["m", "o", "z", "i", "l", "l", "a"] ;

//1. slice(start, end) -> left-closed, right-open, returns NEW array
console.log(word.slice(1, 4)) ;   // ["o", "z", "i"]
console.log(word.slice(2)) ;      // ["z", "i", "l", "l", "a"]

//2. slice with negative indices -> counts from the end
console.log(word.slice(-2)) ;     // ["l", "a"]
console.log(word.slice(-4, -1)) ; // ["i", "l", "l"]

//3. slice when start > end -> returns empty array, does NOT swap
console.log(word.slice(4, 1)) ;   // []

//4. splice(start, deleteCount, ...items) -> MUTATES original array, returns removed elements
const sp1 = [1, 2, 3, 4, 5] ;
console.log(sp1.splice(1, 2)) ;    // [2, 3]
console.log(sp1) ;                 // [1, 4, 5]

//5. splice to insert without deleting
const sp2 = [1, 4, 5] ;
sp2.splice(1, 0, 2, 3) ;          // insert 2, 3 at index 1
console.log(sp2) ;                // [1, 2, 3, 4, 5]

//6. splice to replace
const sp3 = [1, 2, 3] ;
sp3.splice(1, 1, 99) ;            // replace index 1
console.log(sp3) ;                // [1, 99, 3]

//7. toSpliced() -> non-mutating version (ES2023)
const sp4 = [1, 2, 3] ;
console.log(sp4.toSpliced(1, 1, 99)) ; // [1, 99, 3]
console.log(sp4) ;                     // [1, 2, 3] (unchanged)

//8. concat() -> merges arrays, returns NEW array
console.log([1, 2].concat([3, 4], 5)) ; // [1, 2, 3, 4, 5]

//9. flat(depth) -> flattens nested arrays
console.log([1, [2, [3, [4]]]].flat()) ;    // [1, 2, [3, [4]]]
console.log([1, [2, [3, [4]]]].flat(2)) ;   // [1, 2, 3, [4]]
console.log([1, [2, [3, [4]]]].flat(Infinity)) ; // [1, 2, 3, 4]

//10. flatMap(callback) -> map then flat(1)
console.log([1, 2, 3].flatMap(x => [x, x * 2])) ; // [1, 2, 2, 4, 3, 6]

//---------------- Iteration Methods -----------------
const data = [1, 2, 3, 4, 5] ;

//1. forEach(callback) -> runs callback for each element, returns undefined
data.forEach((value, index, array) => {
  console.log(value, index) ;
}) ;

//2. map(callback) -> returns NEW array of transformed elements
console.log(data.map(x => x * 2)) ;  // [2, 4, 6, 8, 10]

//3. filter(callback) -> returns NEW array of elements satisfying condition
console.log(data.filter(x => x % 2 === 0)) ; // [2, 4]

//4. reduce(callback, initialValue) -> reduces to a single value
console.log(data.reduce((acc, cur) => acc + cur, 0)) ; // 15

//5. reduceRight(callback, initialValue) -> reduces from right to left
console.log(["a", "b", "c"].reduceRight((acc, cur) => acc + cur, "")) ; // "cba"

//6. keys() / values() / entries() -> iterators
console.log([...data.keys()]) ;    // [0, 1, 2, 3, 4]
console.log([...data.values()]) ;  // [1, 2, 3, 4, 5]
console.log([...data.entries()]) ; // [[0,1],[1,2],[2,3],[3,4],[4,5]]

//7. for...of -> iterates values (supports break/continue)
for (const value of data) {
  console.log(value) ;
}

//---------------- Sorting and Reversing -----------------
const unsorted = [3, 1, 4, 1, 5, 9, 2] ;

//1. sort() -> MUTATES original, default is LEXICOGRAPHIC (string) order
console.log([10, 9, 1].sort()) ; // [1, 10, 9]  <-- NOT numeric!

//2. sort(compareFn) -> numeric sort
console.log([10, 9, 1].sort((a, b) => a - b)) ; // [1, 9, 10]  ascending
console.log([10, 9, 1].sort((a, b) => b - a)) ; // [10, 9, 1]  descending

//3. toSorted() -> non-mutating sort (ES2023)
const orig = [3, 1, 2] ;
console.log(orig.toSorted((a, b) => a - b)) ; // [1, 2, 3]
console.log(orig) ;                           // [3, 1, 2] (unchanged)

//4. reverse() -> MUTATES original, reverses in place
console.log([1, 2, 3].reverse()) ; // [3, 2, 1]

//5. toReversed() -> non-mutating reverse (ES2023)
const orig2 = [1, 2, 3] ;
console.log(orig2.toReversed()) ; // [3, 2, 1]
console.log(orig2) ;              // [1, 2, 3]

//---------------- Conversion and String Methods -----------------
//1. join(separator) -> array to string
console.log(["a", "b", "c"].join("-")) ; // "a-b-c"
console.log([1, 2, 3].join("")) ;        // "123"

//2. toString() -> same as join(",")
console.log([1, 2, 3].toString()) ;      // "1,2,3"

//3. split() is a STRING method, not array — reverse is common
console.log("a,b,c".split(",")) ;        // ["a", "b", "c"]

//---------------- Fill and Copy -----------------
//1. fill(value, start, end) -> MUTATES, fills with static value
console.log(new Array(3).fill(0)) ;           // [0, 0, 0]
console.log([1, 2, 3, 4].fill(9, 1, 3)) ;     // [1, 9, 9, 4]

//2. copyWithin(target, start, end) -> MUTATES, shallow copy within same array
console.log([1, 2, 3, 4, 5].copyWithin(0, 3)) ; // [4, 5, 3, 4, 5]

//3. with(index, value) -> non-mutating replacement (ES2023)
const w = [1, 2, 3] ;
console.log(w.with(1, 99)) ; // [1, 99, 3]
console.log(w) ;             // [1, 2, 3] (unchanged)

//---------------- Comparison -----------------
// Arrays are compared by REFERENCE, not by contents
console.log([1, 2, 3] === [1, 2, 3]) ; // false (different objects)

// Correct content comparison:
const a = [1, 2, 3], b = [1, 2, 3] ;
console.log(JSON.stringify(a) === JSON.stringify(b)) ; // true (works for simple data)
console.log(a.length === b.length && a.every((v, i) => v === b[i])) ; // true

// Same reference:
const ref = a ;
console.log(a === ref) ; // true

//---------------- Primitives vs References / Copying -----------------
//1. Shallow copy (spread / slice / from) -> nested objects still shared
const nested = [[1, 2], [3, 4]] ;
const shallow = [...nested] ;
shallow[0].push(99) ;
console.log(nested) ;  // [[1, 2, 99], [3, 4]]  <-- original mutated!

//2. Deep copy -> use structuredClone (modern) or JSON round-trip
const deep = structuredClone(nested) ;
deep[0].push(100) ;
console.log(nested) ;  // [[1, 2, 99], [3, 4]]  (unchanged)
console.log(deep) ;    // [[1, 2, 99, 100], [3, 4]]

// JSON round-trip caveats: loses undefined, functions, Date becomes string, etc.
const jsonDeep = JSON.parse(JSON.stringify({ a: [1, 2] })) ;

//---------------- Array Primitives vs Array Objects -----------------
// Unlike strings, there is no "primitive array" — every array is an object
console.log(typeof []) ;          // "object"
console.log([] instanceof Array) ; // true

//---------------- Immutability vs Mutability (Important!) ----------------
// MUTATING methods (change original):
//   push, pop, shift, unshift, splice, sort, reverse, fill, copyWithin
// NON-MUTATING methods (return new array, leave original intact):
//   slice, concat, map, filter, flat, flatMap, toSorted, toReversed, toSpliced, with

const m = [3, 1, 2] ;
const sortedCopy = m.toSorted((x, y) => x - y) ; // [1, 2, 3]
console.log(m) ; // [3, 1, 2] (original preserved)

//---------------- Sparse Arrays and Empty Slots -----------------
const sp = [1, , 3] ;         // hole at index 1
console.log(sp.length) ;      // 3
console.log(sp[1]) ;          // undefined
console.log(1 in sp) ;        // false  <-- hole, not an explicit undefined
console.log(sp.hasOwnProperty(1)) ; // false

// Methods like map/filter SKIP holes, but forEach also skips them
sp.forEach((v, i) => console.log(i, v)) ; // logs 0 1, 2 3 (skips index 1)

//---------------- Common Pitfalls -----------------
// 1. [10, 9, 1].sort() -> [1, 10, 9] (lexicographic, NOT numeric)
// 2. sort(), reverse(), splice(), fill() MUTATE the original
// 3. [1,2,3] === [1,2,3] -> false (reference comparison)
// 4. new Array(3) -> [ <3 empty items> ], NOT [3]
// 5. slice(4, 1) -> [] (does NOT swap); splice(4, 1) mutates
// 6. [...nested] is SHALLOW, not deep
// 7. forEach does not return a new array (use map/filter)
// 8. indexOf(NaN) -> -1 (uses ===), but includes(NaN) -> true (SameValueZero)
// 9. delete arr[0] leaves a hole, does not shift elements (use splice)
// 10. arr.length = 0 empties array; arr.length = 5 pads with holes
// 11. JSON.stringify drops undefined and converts Date to string
// 12. reduce on empty array without initial value throws TypeError