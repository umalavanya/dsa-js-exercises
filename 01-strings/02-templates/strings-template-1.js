//-------------------------------------------------------------------------------------------
//-------------------------- JavaScript Strings — Practice Template ------------------------
//-------------------------------------------------------------------------------------------
// Instructions:
//   1. Fill in every /* TODO */ section.
//   2. Run the file with: node practice-strings.js
//   3. Compare your output with the expected value in each comment.
//----------------------------------------------------------------------------------------------

//============= Strings =========================================

// Q1. What is a string? Write your answer in one sentence.
// Answer: /* TODO */

// Q2. What is Unicode? (one sentence)
// Answer: /* TODO */

// Q3. Predict the output:
console.log("v".length);    // expected: 1 /* TODO */
console.log("😀".length);   // expected: 2 /* TODO */

// Q4. Explain why "😀".length is not 1.
// Answer: /* TODO */

// Q5. Are strings mutable or immutable? What happens when you try to change a character?
// Answer: /* TODO */


//---------------- String Creation Methods -----------------

// Q6. Create a string using single quotes and log it.
const singleQuotedString = /* TODO */;
console.log(singleQuotedString); // expected: hello

// Q7. Create a string using double quotes and log it.
const doubleQuotedString = /* TODO */;
console.log(doubleQuotedString); // expected: hello

// Q8. Create a template literal that greets a variable `studentName` with "Hello <name>".
const studentName = "Diego";
const templateLiteral = /* TODO */;
console.log(templateLiteral); // expected: Hello Diego

// Q9. Use String() to convert 123, true, and null to strings.
const fromNumber = /* TODO */;
const fromBoolean = /* TODO */;
const fromNull = /* TODO */;
console.log(fromNumber, typeof fromNumber);   // expected: 123 string
console.log(fromBoolean, typeof fromBoolean); // expected: true string
console.log(fromNull, typeof fromNull);       // expected: null string

// Q10. Create a String object using new String("hello").
const stringObject = /* TODO */;
console.log(typeof "hello");          // expected: /* TODO */
console.log(typeof stringObject);     // expected: /* TODO */
console.log("hello" === stringObject); // expected: /* TODO */
console.log("hello" == stringObject);  // expected: /* TODO */

// Q11. Why is new String() not recommended? (one sentence)
// Answer: /* TODO */


//---------------- Character Access -----------------
const str = "cat";

// Q12. Get the character at index 1 using charAt().
console.log(/* TODO */); // expected: "a"

// Q13. Get the character at index 10 using charAt(). What does it return?
console.log(/* TODO */); // expected: ""

// Q14. Get the character at index 1 using bracket notation.
console.log(/* TODO */); // expected: "a"

// Q15. Get the character at index 10 using bracket notation. What does it return?
console.log(/* TODO */); // expected: undefined

// Q16. Get the last character of `str` using bracket notation.
console.log(/* TODO */); // expected: "t"

// Q17. Get the last character using at(-1).
console.log(/* TODO */); // expected: "t"

// Q18. What does "cat".at(10) return?
console.log(/* TODO */); // expected: /* TODO */

// Q19. Get the UTF-16 code unit of "A" in "ABC".
console.log(/* TODO */); // expected: 65

// Q20. Convert code units 65, 66, 67 back to characters.
console.log(/* TODO */); // expected: "ABC"


//---------------- Search and Judgment -----------------
const sentence = "mozilla";

// Q21. Check if `sentence` includes "zilla".
console.log(/* TODO */); // expected: true

// Q22. Check if `sentence` includes "xyz".
console.log(/* TODO */); // expected: false

// Q23. Check if `sentence` starts with "moz".
console.log(/* TODO */); // expected: true

// Q24. Check if `sentence` ends with "lla".
console.log(/* TODO */); // expected: true

// Q25. Find the first index of "z" in `sentence`.
console.log(/* TODO */); // expected: 2

// Q26. Find the index of "x" in `sentence`. What is returned when not found?
console.log(/* TODO */); // expected: -1

// Q27. Find the last index of "o" in `sentence`.
console.log(/* TODO */); // expected: 1

// Q28. Find the index of "z" starting from index 3.
console.log(/* TODO */); // expected: -1


//---------------- Extraction and Slicing -----------------
const word = "mozilla";

// Q29. Extract "ozi" using slice(1, 4).
console.log(/* TODO */); // expected: "ozi"

// Q30. Extract "zilla" using slice(2).
console.log(/* TODO */); // expected: "zilla"

// Q31. Extract "la" using slice with a negative index.
console.log(/* TODO */); // expected: "la"

// Q32. Extract "ill" using slice(-4, -1).
console.log(/* TODO */); // expected: "ill"

// Q33. What does word.slice(4, 1) return?
console.log(/* TODO */); // expected: /* TODO */

// Q34. Extract "ozi" using substring(1, 4).
console.log(/* TODO */); // expected: "ozi"

// Q35. What does word.substring(-2) return?
console.log(/* TODO */); // expected: /* TODO */

// Q36. What does word.substring(4, 1) return? Why is it different from slice(4, 1)?
console.log(/* TODO */); // expected: /* TODO */
// Explanation: /* TODO */

// Q37. (Bonus) What does word.substr(1, 3) return? Is it recommended?
console.log(/* TODO */); // expected: "ozi"
// Recommended? /* TODO */


//---------------- Case Conversion -----------------

// Q38. Convert "Hello" to lowercase.
console.log(/* TODO */); // expected: "hello"

// Q39. Convert "Hello" to uppercase.
console.log(/* TODO */); // expected: "HELLO"


//---------------- Replace -----------------
const rep = "hello hello";

// Q40. Replace the first "hello" with "hi".
console.log(/* TODO */); // expected: "hi hello"

// Q41. Replace all "hello" with "hi" using replaceAll().
console.log(/* TODO */); // expected: "hi hi"

// Q42. Replace all "hello" with "hi" using a regex with the global flag.
console.log(/* TODO */); // expected: "hi hi"


//---------------- Split and Join -----------------

// Q43. Split "a,b,c" by comma.
console.log(/* TODO */); // expected: ["a", "b", "c"]

// Q44. Split "abc" into individual characters.
console.log(/* TODO */); // expected: ["a", "b", "c"]

// Q45. Join ["a", "b", "c"] with a hyphen.
console.log(/* TODO */); // expected: "a-b-c"


//---------------- Trim -----------------

// Q46. Remove whitespace from both ends of "  hello  ".
console.log(/* TODO */); // expected: "hello"

// Q47. Remove whitespace only from the start.
console.log(/* TODO */); // expected: "hello  "

// Q48. Remove whitespace only from the end.
console.log(/* TODO */); // expected: "  hello"


//---------------- Repeat, Pad, Concat -----------------

// Q49. Repeat "ab" three times.
console.log(/* TODO */); // expected: "ababab"

// Q50. Pad "5" at the start with "0" until length 3.
console.log(/* TODO */); // expected: "005"

// Q51. Pad "5" at the end with "0" until length 3.
console.log(/* TODO */); // expected: "500"

// Q52. Concatenate "hello", " ", and "world".
console.log(/* TODO */); // expected: "hello world"


//---------------- Comparison -----------------

// Q53. Is "apple" < "banana"? Why?
console.log(/* TODO */); // expected: true
// Explanation: /* TODO */

// Q54. Is "apple" < "Apple"? Why?
console.log(/* TODO */); // expected: false
// Explanation: /* TODO */

// Q55. Use localeCompare to compare "apple" and "banana".
console.log(/* TODO */); // expected: negative number

// Q56. Use localeCompare to compare "banana" and "apple".
console.log(/* TODO */); // expected: positive number


//---------------- String Primitives vs String Objects -----------------

// Q57. Create a primitive string "hello" and a String object new String("hello").
const primitive = /* TODO */;
const object = /* TODO */;

// Q58. Check typeof for both.
console.log(typeof primitive); // expected: /* TODO */
console.log(typeof object);    // expected: /* TODO */

// Q59. Compare with === and ==.
console.log(primitive === object); // expected: /* TODO */
console.log(primitive == object);  // expected: /* TODO */

// Q60. Why does "hello".toUpperCase() work on a primitive string?
// Answer: /* TODO */


//---------------- Immutability -----------------

// Q61. Try to change the first character of `immutable` using index assignment.
let immutable = "hello";
immutable[0] = "H";
console.log(immutable); // expected: /* TODO */

// Q62. Capitalize the first letter of "hello" correctly using charAt + slice.
const capitalized = /* TODO */;
console.log(capitalized); // expected: "Hello"


//---------------- Common Pitfalls (True / False) -----------------

// Q63. "😀".length returns 1.                        /* TODO: true/false */
// Q64. indexOf returns undefined when not found.     /* TODO: true/false */
// Q65. replace("a", "b") replaces only the first match. /* TODO: true/false */
// Q66. substring(-1) counts from the end.            /* TODO: true/false */
// Q67. slice(4, 1) swaps the arguments and returns "ozi". /* TODO: true/false */
// Q68. new String("a") === "a" is true.              /* TODO: true/false */
// Q69. "10" + 5 returns "105".                       /* TODO: true/false */
// Q70. "10" - 5 returns 5.                           /* TODO: true/false */
// Q71. [1,2] + [3,4] returns "1,23,4".               /* TODO: true/false */