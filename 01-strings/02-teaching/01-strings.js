//----------------------------------------------------------------------------------------------
//-------------------------- By Umalavanya Chintapanti -----------------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= Strings =========================================

//String is sequence of characters 
// String is sequence of UTF-16 code units (Better way)
// Primarly used for storing and manipulating text
/** 
 * Unicode is a universal character encoding standard designed to represent text and symbols from all writing systems around the world.
 * https://www.geeksforgeeks.org/computer-organization-architecture/what-is-unicode/
 * (read about UTF8, UTF16, UTF32)
 * 
 */
//length -> returns the number of code units
// some Unicode charachters require two code units
//"😀".length returns 2, not 1.
//Strings are immutable: all methods that appear to "modify" a string actually return a new string, leaving the original string unchanged
console.log("v".length) ;   // 1
console.log("😀".length) ;  // 2

//---------------- String Creation Methods -----------------
//1. Single quotes
const singleQuotedString = 'hello' ;
console.log(singleQuotedString) ;  // hello

//2. Double quoted string
const doubleQuotedString = "hello" ;
console.log(doubleQuotedString) ;  // hello

//3. Template literal
const studentName = "Diego"
const templateLiteral = `Hello ${studentName}` ;
console.log(templateLiteral) ;  // Hello Diego

//4. String() function -> converts any value to a primitive string
const fromNumber = String(123) ;
const fromBoolean = String(true) ;
const fromNull = String(null) ;
console.log(fromNumber, typeof fromNumber) ;   // "123" string
console.log(fromBoolean, typeof fromBoolean) ; // "true" string
console.log(fromNull, typeof fromNull) ;       // "null" string

//5. new String() -> creates a String OBJECT, NOT a primitive string
// NOT recommended in daily code
const stringObject = new String("hello") ;
console.log(typeof "hello") ;        // "string"
console.log(typeof stringObject) ;   // "object"
console.log("hello" === stringObject) ; // false
console.log("hello" == stringObject) ;  // true (implicit conversion)

//---------------- Character Access -----------------
const str = "cat" ;

//1. charAt(index) -> returns character at index, "" if out of bounds
console.log(str.charAt(1)) ;   // "a"
console.log(str.charAt(10)) ;  // "" (empty string)

//2. bracket notation str[index] -> undefined if out of bounds
console.log(str[1]) ;          // "a"
console.log(str[10]) ;         // undefined

//3. Last character
console.log(str[str.length - 1]) ;  // "t"

//4. at(index) -> supports negative indexing
console.log(str.at(-1)) ;      // "t"
console.log(str.at(10)) ;      // undefined

//5. charCodeAt(index) -> UTF-16 code unit at index
console.log("ABC".charCodeAt(0)) ;  // 65

//6. String.fromCharCode(code) -> character from code unit
console.log(String.fromCharCode(65, 66, 67)) ;  // "ABC"


//---------------- Search and Judgment -----------------
const sentence = "mozilla" ;

//1. includes(substring) -> boolean
console.log(sentence.includes("zilla")) ;  // true
console.log(sentence.includes("xyz")) ;    // false

//2. startsWith(substring) -> boolean
console.log(sentence.startsWith("moz")) ;  // true

//3. endsWith(substring) -> boolean
console.log(sentence.endsWith("lla")) ;    // true

//4. indexOf(substring) -> first index, -1 if not found
console.log(sentence.indexOf("z")) ;       // 2
console.log(sentence.indexOf("x")) ;       // -1

//5. lastIndexOf(substring) -> last index
console.log(sentence.lastIndexOf("o")) ;   // 1

//6. indexOf with second argument = start position
console.log(sentence.indexOf("z", 3)) ;    // -1 (search starts at index 3)

//---------------- Extraction and Slicing -----------------
const word = "mozilla" ;

//1. slice(start, end) -> left-closed, right-open
console.log(word.slice(1, 4)) ;   // "ozi" (index 1,2,3)
console.log(word.slice(2)) ;      // "zilla" (from index 2 to end)

//2. slice with negative indices -> counts from the end
console.log(word.slice(-2)) ;     // "la"
console.log(word.slice(-4, -1)) ; // "ill"

//3. slice when start > end -> returns empty string, does NOT swap
console.log(word.slice(4, 1)) ;   // ""

//4. substring(start, end) -> negative treated as 0, swaps if start > end
console.log(word.substring(1, 4)) ;   // "ozi"
console.log(word.substring(-2)) ;     // "mozilla" (negative -> 0)
console.log(word.substring(4, 1)) ;   // "ozi" (swapped to 1,4)

//5. substr(start, length) -> DEPRECATED, avoid
console.log(word.substr(1, 3)) ;  // "ozi"

//---------------- Case Conversion -----------------
console.log("Hello".toLowerCase()) ;  // "hello"
console.log("Hello".toUpperCase()) ;  // "HELLO"

//---------------- Replace -----------------
const rep = "hello hello" ;

//1. replace(search, replacement) -> replaces FIRST match only
console.log(rep.replace("hello", "hi")) ;   // "hi hello"

//2. replaceAll() -> replaces ALL matches (ES2021)
console.log(rep.replaceAll("hello", "hi")) ; // "hi hi"

//3. replace with regex global flag -> replaces all
console.log(rep.replace(/hello/g, "hi")) ;   // "hi hi"

//---------------- Split and Join -----------------
console.log("a,b,c".split(",")) ;      // ["a", "b", "c"]
console.log("abc".split("")) ;         // ["a", "b", "c"]
console.log(["a", "b", "c"].join("-")) ; // "a-b-c"

//---------------- Trim -----------------
console.log("  hello  ".trim()) ;       // "hello"
console.log("  hello  ".trimStart()) ;  // "hello  "
console.log("  hello  ".trimEnd()) ;    // "  hello"

//---------------- Repeat, Pad, Concat -----------------
console.log("ab".repeat(3)) ;           // "ababab"
console.log("5".padStart(3, "0")) ;     // "005"   // it reaches the length 3
console.log("5".padEnd(3, "0")) ;       // "500"
console.log("hello".concat(" ", "world")) ; // "hello world"

//---------------- Comparison -----------------
// Strings compare by UTF-16 code units, one by one
console.log("apple" < "banana") ;   // true (a < b)
console.log("apple" < "Apple") ;    // false (lowercase > uppercase in UTF-16)

// localeCompare() -> locale-aware comparison
console.log("apple".localeCompare("banana")) ;  // negative number
console.log("banana".localeCompare("apple")) ;  // positive number

//---------------- String Primitives vs String Objects -----------------
const primitive = "hello" ;
const object = new String("hello") ;

console.log(typeof primitive) ;      // "string"
console.log(typeof object) ;         // "object"
console.log(primitive === object) ;  // false
console.log(primitive == object) ;   // true

// When calling a method on a primitive string, JS auto-wraps it
// into a temporary String object, calls the method, then destroys it.
// This is why "hello".toUpperCase() works.
console.log("hello".toUpperCase()) ; // "HELLO"

//---------------- Immutability -----------------
let immutable = "hello" ;
immutable[0] = "H" ;              // silently fails
console.log(immutable) ;          // "hello"

// Correct way: create a new string
const capitalized = immutable.charAt(0).toUpperCase() + immutable.slice(1) ;
console.log(capitalized) ;        // "Hello"

//---------------- Common Pitfalls -----------------
// 1. "😀".length -> 2, not 1 (surrogate pair)
// 2. indexOf returns -1, not undefined, when not found
// 3. replace("a", "b") replaces only the first match
// 4. substring(-1) -> 0, not counted from the end
// 5. slice(4, 1) -> "", does not swap
// 6. new String("a") === "a" -> false
// 7. "10" + 5 -> "105" (concatenation)
// 8. "10" - 5 -> 5 (numeric subtraction)
// 9. [1,2] + [3,4] -> "1,23,4"