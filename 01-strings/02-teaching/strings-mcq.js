// strings-mcq.js
// Hard-level MCQ questions on JavaScript Strings.
// Run with: node strings-mcq.js

"use strict";

/* ================================================================== *
 *  Q1. Immutability + comparison
 *  A) "HELLO!" "HELLO!"   B) "hello!" "hello"
 *  C) "HELLO!" "hello"    D) "hello!" "HELLO!"
 * ================================================================== */
{
  let a = "hello";
  let b = a;
  a.toUpperCase(); // discarded
  a += "!";
  console.log("Q1:", a, b);
}

/* ================================================================== *
 *  Q2. replace with $&
 *  A) "abbc"  B) "a$&$&c"  C) "a$$c"  D) "abc"
 * ================================================================== */
{
  console.log("Q2:", "abc".replace(/b/, "$&$&"));
}

/* ================================================================== *
 *  Q3. split with limit and empty regex
 *  A) ["a","b"]  B) ["a","b","c"]  C) ["ab"]  D) ["a","bc"]
 * ================================================================== */
{
  console.log("Q3:", "abc".split("", 2));
}

/* ================================================================== *
 *  Q4. slice with negative indices
 *  A) "de"  B) "def"  C) "cd"  D) "ef"
 * ================================================================== */
{
  console.log("Q4:", "abcdef".slice(-3, -1));
}

/* ================================================================== *
 *  Q5. substring vs slice with reversed indices
 *  A) "bcd" & "bcd"  B) "bcd" & ""  C) "de" & ""  D) "bcd" & "edc"
 * ================================================================== */
{
  console.log("Q5:", "abcdef".substring(4, 1), "abcdef".slice(4, 1));
}

/* ================================================================== *
 *  Q6. sort on strings (lexicographic)
 *  A) ["1","9","10","100"]  B) ["1","10","100","9"]
 *  C) ["100","10","9","1"]  D) ["9","10","1","100"]
 * ================================================================== */
{
  console.log("Q6:", ["10", "9", "1", "100"].sort());
}

/* ================================================================== *
 *  Q7. Tagged template with strings.raw
 *  A) "a\nb|c::2"  B) "a\\nb|c::2"  (literal backslash-n)
 *  C) "a\nb|c::2" (actual newline)  D) "a\\nb|c::2"
 * ================================================================== */
{
  function tag(strings, ...vals) {
    return strings.raw.join("|") + "::" + vals.join(",");
  }
  console.log("Q7:", tag`a\nb${1 + 1}c`);
}

/* ================================================================== *
 *  Q8. charCodeAt / surrogate pairs
 *  A) 1, 128512, 1   B) 2, 55357, 1
 *  C) 2, 128512, 2   D) 1, 55357, 1
 * ================================================================== */
{
  const s = "😀";
  console.log("Q8:", s.length, s.charCodeAt(0), [...s].length);
}

/* ================================================================== *
 *  Q9. replaceAll with a non-global regex
 *  A) "bbb"  B) "baa"  C) TypeError  D) SyntaxError
 * ================================================================== */
{
  try {
    console.log("Q9:", "aaa".replaceAll(/a/, "b"));
  } catch (e) {
    console.log("Q9:", e.name);
  }
}

/* ================================================================== *
 *  Q10. padStart with a multi-char pad
 *  A) "12345x"  B) "1234x"  C) "12345x" (len 6)  D) "123451x"
 * ================================================================== */
{
  console.log("Q10:", "x".padStart(6, "12345"));
}

/* ================================================================== *
 *  Q11. Coercion in + and -
 *  A) 6 & 4   B) "532" & "532"   C) 51 & 4   D) "51" & "4"
 * ================================================================== */
{
  console.log("Q11:", "5" + 3 - 2, "5" - 3 + 2);
}

/* ================================================================== *
 *  Q12. match vs matchAll
 *  A) "1" & 3   B) "123" & 3   C) "1" & 1   D) null & 3
 * ================================================================== */
{
  const s = "a1b2c3";
  const m1 = s.match(/\d/);
  const m2 = [...s.matchAll(/\d/g)];
  console.log("Q12:", m1[0], m2.length);
}

/* ================================================================== *
 *  Q13. Unicode normalization
 *  A) true,true,1,1   B) false,true,1,2
 *  C) false,false,1,2 D) true,false,1,2
 * ================================================================== */
{
  const a = "é";        // U+00E9
  const b = "e\u0301";  // e + combining acute
  console.log("Q13:", a === b, a.normalize() === b.normalize(), a.length, b.length);
}

/* ================================================================== *
 *  Q14. startsWith with a regex
 *  A) true  B) false  C) TypeError  D) SyntaxError
 * ================================================================== */
{
  try {
    console.log("Q14:", "hello".startsWith(/h/));
  } catch (e) {
    console.log("Q14:", e.name);
  }
}

/* ================================================================== *
 *  Q15. trim + zero-width space
 *  A) 7 & 8   B) 5 & 7   C) 9 & 10   D) 7 & 7
 * ================================================================== */
{
  const s = "\u200B hello \u200B";
  console.log("Q15:", s.trim().length, s.trimStart().length);
}

/* ================================================================== *
 *  Q16. replace with $1 when no capture group exists
 *  A) "a$1c"  B) "ac"  C) "abc"  D) "a1c"
 * ================================================================== */
{
  console.log("Q16:", "abc".replace(/b/, "$1"));
}

/* ================================================================== *
 *  Q17. lastIndexOf / indexOf with NaN position
 *  A) 3 & 0   B) 0 & 0   C) -1 & 0   D) 3 & 3
 * ================================================================== */
{
  console.log("Q17:", "abcabc".lastIndexOf("a", NaN), "abcabc".indexOf("a", NaN));
}

/* ================================================================== *
 *  Q18. String.raw + interpolation
 *  A) "a\nb1c" (newline)   B) "a\\nb1c" (literal)
 *  C) "a\\nb${1}c"         D) "a\nb${1}c"
 * ================================================================== */
{
  console.log("Q18:", String.raw`a\nb${1}c`);
}

/* ================================================================== *
 *  Q19. concat coercion (toString vs valueOf)
 *  A) "B"  B) "A"  C) "[object Object]"  D) TypeError
 * ================================================================== */
{
  const obj = { toString: () => "A", valueOf: () => "B" };
  console.log("Q19:", "".concat(obj));
}

/* ================================================================== *
 *  Q20. .at() vs [] with negative indices
 *  A) "o","o",undefined   B) "o",undefined,undefined
 *  C) undefined,"o",undefined  D) "o",undefined,TypeError
 * ================================================================== */
{
  const s = "hello";
  console.log("Q20:", s.at(-1), s[-1], s.at(10));
}

/* ================================================================== *
 *  ANSWERS
 * ================================================================== *
 *
 *  Q1  — B) "hello!" "hello"
 *        Strings are immutable. a.toUpperCase() returns a new string
 *        that is discarded. a += "!" reassigns a; b still holds "hello".
 *
 *  Q2  — A) "abbc"
 *        $& in a replacement string inserts the matched substring ("b").
 *        "$&$&" -> "bb". Result: "a" + "bb" + "c".
 *
 *  Q3  — A) ["a", "b"]
 *        split("", 2) splits into characters and the limit truncates
 *        the result array to 2 elements (does not group the rest).
 *
 *  Q4  — A) "de"
 *        Negative indices count from the end: slice(-3, -1) ==
 *        slice(3, 5) -> characters at index 3 and 4.
 *
 *  Q5  — B) "bcd" and ""
 *        substring swaps arguments when start > end -> substring(1,4).
 *        slice does NOT swap -> returns "" for start > end.
 *
 *  Q6  — B) ["1", "10", "100", "9"]
 *        Default sort() compares strings lexicographically (UTF-16).
 *        "10" < "9" because '1' < '9'. Pass a comparator for numeric sort.
 *
 *  Q7  — B) literal backslash-n ("a\\nb|c::2")
 *        strings.raw preserves the raw text, so \n stays as two chars.
 *        Interpolated values go into vals.
 *
 *  Q8  — B) 2, 55357, 1
 *        "😀" is a surrogate pair -> .length is 2.
 *        charCodeAt(0) returns the high surrogate = 55357 (0xD83D).
 *        [...s] iterates by code points -> length 1.
 *
 *  Q9  — C) TypeError
 *        replaceAll with a non-global regex throws:
 *        TypeError: String.prototype.replaceAll called with a non-global
 *        RegExp argument.
 *
 *  Q10 — A) "12345x"
 *        Target length 6, current length 1 -> need 5 pad chars.
 *        "12345" is exactly 5 chars -> prepended whole. No truncation.
 *
 *  Q11 — C) 51 and 4
 *        "5" + 3 -> string concat "53"; "53" - 2 -> numeric 51.
 *        "5" - 3 -> numeric 2; 2 + 2 -> 4.
 *
 *  Q12 — A) "1" and 3
 *        match with a non-global regex returns the first match array.
 *        matchAll requires the g flag and yields all matches.
 *
 *  Q13 — B) false, true, 1, 2
 *        Precomposed "é" (U+00E9) !== decomposed "e\u0301" as raw strings.
 *        .normalize() (NFC) makes them equal. Lengths: 1 vs 2 code units.
 *
 *  Q14 — C) TypeError
 *        startsWith rejects a RegExp argument:
 *        TypeError: First argument to String.prototype.startsWith must
 *        not be a regular expression.
 *
 *  Q15 — A) 7 and 8
 *        \u200B (zero-width space) is not whitespace per the spec, so
 *        trim() does not remove it. s length = 9.
 *        trim() -> "\u200Bhello\u200B" = 7.
 *        trimStart() -> "\u200Bhello \u200B" = 8.
 *
 *  Q16 — A) "a$1c"
 *        With no capture group 1, $1 in the replacement is left literal.
 *
 *  Q17 — B) 0 and 0
 *        NaN as position is converted to integer 0 (ToIntegerOrInfinity).
 *        lastIndexOf("a", 0) -> 0; indexOf("a", 0) -> 0.
 *
 *  Q18 — B) "a\\nb1c" (literal backslash-n)
 *        String.raw returns raw template text: \n stays as backslash + n.
 *        Interpolations are still evaluated normally -> 1.
 *
 *  Q19 — B) "A"
 *        String.prototype.concat calls ToString on arguments. ToString on
 *        an object calls ToPrimitive with hint "string", which prefers
 *        toString() -> "A".
 *
 *  Q20 — B) "o", undefined, undefined
 *        .at(-1) supports negative indexing -> "o".
 *        Bracket notation s[-1] does NOT support negative indices -> undefined.
 *        .at(10) out of range -> undefined (no throw).
 * ================================================================== */