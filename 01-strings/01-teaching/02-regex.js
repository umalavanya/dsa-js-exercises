//----------------------------------------------------------------------------------------------
//-------------------------- Regular Expressions in JavaScript ---------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. INTRODUCTION =========================================

// A REGULAR EXPRESSION (regex / regexp) is a PATTERN that describes a set of strings.
// Regular expressions are used for:
//   - SEARCHING  — finding patterns in text
//   - MATCHING   — checking if a string fits a pattern
//   - EXTRACTING — pulling out substrings (groups, captures)
//   - REPLACING  — substituting matched text
//   - SPLITTING   — dividing a string at pattern boundaries
//   - VALIDATING — checking formats (email, phone, dates, etc.)
//   - TOKENIZING — lexing / parsing
//
// FORMAL DEFINITION:
//   A regular expression is built from:
//     - Literals:         a, b, c (specific characters)
//     - Character classes: [abc], [a-z], \d, \w, \s
//     - Quantifiers:      *, +, ?, {n}, {n,m}
//     - Anchors:          ^, $, \b, \B
//     - Groups:           (...), (?:...), (?<name>...)
//     - Alternation:      a|b
//     - Assertions:       (?=...), (?!...), (?<=...), (?<!...)
//     - Backreferences:   \1, \2, \k<name>
//
// REGEX IS NOT A GENERAL-PURPOSE ALGORITHM:
//   - It matches REGULAR LANGUAGES (finite automata)
//   - Cannot match balanced parentheses of arbitrary depth
//   - Cannot count to arbitrary numbers (e.g., a^n b^n)
//   - For context-free grammars, use parsers (not regex)
//   - For "just match this format", regex is ideal
//
// HISTORICAL NOTE:
//   - 1940s: Kleene introduces regular expressions (recursive sets)
//   - 1951: Stephen Kleene formalizes regular languages (Kleene star)
//   - 1968: Ken Thompson implements regex in QED (Thompson's construction)
//   - 1970s: Unix tools use regex (grep, sed, awk, ed)
//   - 1986: POSIX standardizes ERE/BRE
//   - 1997: Perl 5 regex becomes the de facto standard (PCRE)
//   - 1999: JavaScript adds regex to ECMAScript
//   - 2018: ES2018 adds named groups, lookbehind, dotAll, Unicode properties
//   - 2022: ES2022 adds `d` flag (match indices)
//   - 2024: ES2024 adds `v` flag (Unicode sets — set operations in character classes)
//
// JAVASCRIPT REGEX:
//   - Built-in `RegExp` object and literal syntax `/pattern/flags`
//   - String methods: match, matchAll, replace, replaceAll, search, split
//   - RegExp methods: test, exec
//   - ECMAScript regex is close to Perl/PCRE but with some differences
//   - NO recursive regex (no `(?R)`) — cannot match balanced nested structures
//   - NO possessive quantifiers `*+`, `++`, `?+` (no atomic groups)
//   - NO conditional groups `(?(1)a|b)`
//   - YES lookahead, lookbehind, named groups, Unicode, sticky, etc.
//   - Backtracking engine (not NFA/DFA) — can have catastrophic backtracking


//============= 2. WHAT IS A REGULAR EXPRESSION =========================================

// A REGULAR EXPRESSION is a string that DESCRIBES A PATTERN.
//
// EXAMPLES:
//   /cat/        matches the literal "cat" anywhere in a string
//   /\d+/        matches one or more digits ("123", "42", etc.)
//   /^[a-z]+$/   matches lowercase-only words (whole string)
//   /\bword\b/   matches "word" as a word boundary (not "sword" or "wordy")
//   /(ab)+/      matches "ab", "abab", "ababab", ...
//
// ANATOMY OF A REGEX:
//   /pattern/flags
//    │      │
//    │      └─ optional flags: g (global), i (ignore case), m (multiline), etc.
//    └─ the pattern — the regular expression itself
//
// The pattern is processed LEFT TO RIGHT:
//   - Each element consumes input (characters, classes, groups)
//   - Quantifiers control how many times the element may match
//   - Anchors and assertions constrain position
//   - Alternation (`|`) branches the match
//
// REGEX SEMANTICS — "match anywhere" by default:
//   /cat/.test("concatenate") === true   (matches "cat" in the middle)
//   To match only the ENTIRE string, anchor with ^ and $:
//   /^cat$/.test("concatenate") === false
//   /^cat$/.test("cat") === true
//
// GREEDY vs LAZY:
//   By default, quantifiers are GREEDY: they match AS MANY as possible.
//   Add `?` after a quantifier to make it LAZY: match AS FEW as possible.
//   Greedy:  /a+/.exec("aaab")  -> ["aaa"]
//   Lazy:    /a+?/.exec("aaab") -> ["a"]
//
// BACKTRACKING:
//   JavaScript regex uses a BACKTRACKING engine (like Perl).
//   When a match fails, it backtracks and tries alternatives.
//   Complex patterns with nested quantifiers can cause CATASTROPHIC BACKTRACKING
//   (exponential time). See Section 11.


//============= 3. REGULAR EXPRESSION SYNTAX =========================================

//---------------- 3.1 Literal Characters -----------------
// Most characters match THEMSELVES:
//   /abc/       matches the string "abc"
//   /123/       matches "123"
//   /hello/     matches "hello"
//
// To match SPECIAL characters literally, ESCAPE them with backslash:
//   /\./        matches a literal dot "."
//   /\*/        matches a literal asterisk "*"
//   /\\/        matches a literal backslash "\"
//   /\//        matches a literal forward slash "/"
//   /\[/        matches a literal left bracket "["
//   /\(/        matches a literal left paren "("
//   /\$/        matches a literal dollar "$"
//   /\^/        matches a literal caret "^"
//   /\|/        matches a literal pipe "|"
//   /\?/        matches a literal question "?"
//   /\+/        matches a literal plus "+"
//   /\{/        matches a literal left brace "{"
//   /\}/        matches a literal right brace "}"
//
// These 15 characters have special meaning and must be escaped:
//   ^ $ \ . * + ? ( ) [ ] { } |
// (Inside character classes `[...]`, the rules differ — see Section 3.2.)
//
// DEMO:
console.log(/hello/.test("hello world")) ;      // true
console.log(/hello/.test("goodbye")) ;          // false
console.log(/a\.b/.test("a.b")) ;               // true
console.log(/a\.b/.test("axb")) ;               // false (literal dot only)

//---------------- 3.2 Character Classes -----------------
// [abc]        matches ANY ONE of a, b, c
// [a-z]        matches any lowercase letter
// [A-Z]        matches any uppercase letter
// [0-9]        matches any digit
// [a-zA-Z0-9]  matches alphanumeric
// [^abc]       matches ANY character EXCEPT a, b, c (NEGATED class)
// [^0-9]       matches any non-digit
//
// SHORTHAND CLASSES:
//   \d    digit          [0-9]
//   \D    non-digit      [^0-9]
//   \w    word char      [A-Za-z0-9_]  (ASCII; varies with Unicode flag)
//   \W    non-word char  [^A-Za-z0-9_]
//   \s    whitespace     [ \t\n\r\f\v]  (space, tab, newline, etc.)
//   \S    non-whitespace [^ \t\n\r\f\v]
//   .     ANY char EXCEPT newline  (use s flag to include newline)
//   \n    newline
//   \r    carriage return
//   \t    tab
//   \f    form feed
//   \v    vertical tab
//   \0    null char
//   \xHH  character with hex code HH
//   \uHHHH   character with Unicode code point HHHH
//   \u{H...} character with Unicode code point (needs u flag)
//
// CHARACTER CLASS METACHARACTERS:
//   Inside [...]:
//   - `^` at the START negates the class: [^abc]
//   - `-` between chars specifies a range: [a-z]
//   - `]` must be escaped: [\]] or placed first: []a]
//   - `-` at start/end is literal: [-a] or [a-]
//   - `\` escapes the next char: [\\] matches backslash
//
// DEMO:
console.log(/[abc]/.test("banana")) ;           // true (matches 'a')
console.log(/[a-z]/.test("HELLO")) ;             // false (no lowercase)
console.log(/[^a-z]/.test("HELLO")) ;            // true (uppercase not in a-z)
console.log(/\d+/.test("abc123def")) ;           // true
console.log(/\d+/.exec("abc123def")[0]) ;        // "123"
console.log(/\s/.test("a b c")) ;                // true
console.log(/\w+/.test("hello_world")) ;         // true
console.log(/./.test("a")) ;                     // true
console.log(/./.test("\n")) ;                    // false (dot excludes newline)
console.log(/./s.test("\n")) ;                   // true (s flag includes newline)

//---------------- 3.3 Quantifiers -----------------
// *       0 or more (greedy)
// +       1 or more (greedy)
// ?       0 or 1 (optional)
// {n}     exactly n
// {n,}    at least n
// {n,m}   between n and m inclusive
//
// LAZY versions (add `?`):
// *?      0 or more (lazy)
// +?      1 or more (lazy)
// ??      0 or 1 (lazy)
// {n,m}?  lazy version
//
// NOTE: `?` has TWO meanings:
//   - After a quantifier or class: makes it LAZY (`a*?`)
//   - After a group `(...)`: makes it a lookahead `(?=...)`, non-capturing `(?:...)`
//
// DEMO:
console.log(/a*/.exec("aaa")) ;                 // ["aaa"]  (greedy — all a's)
console.log(/a*?/.exec("aaa")) ;                // [""]     (lazy — zero a's)
console.log(/a+/.exec("aaa")) ;                 // ["aaa"]
console.log(/a+?/.exec("aaa")) ;                // ["a"]    (lazy — one a)
console.log(/a?/.exec("aaa")) ;                 // ["a"]    (greedy — one a)
console.log(/a?/.exec("")) ;                    // [""]     (optional — empty)
console.log(/a{2}/.exec("aaa")) ;               // ["aa"]   (exactly 2)
console.log(/a{2,}/.exec("aaaa")) ;             // ["aaaa"] (2 or more)
console.log(/a{2,3}/.exec("aaaa")) ;            // ["aaa"]  (2 or 3, greedy)
console.log(/a{2,3}?/.exec("aaaa")) ;           // ["aa"]   (lazy)

//---------------- 3.4 Anchors -----------------
// ^        start of string (or line with m flag)
// $        end of string (or line with m flag)
// \b       word boundary (between \w and \W, or at string edge)
// \B       not a word boundary
//
// NOTE: `^` INSIDE a character class `[^abc]` means negation, not anchor.
//
// DEMO:
console.log(/^hello/.test("hello world")) ;     // true (starts with hello)
console.log(/^hello/.test("say hello")) ;       // false
console.log(/world$/.test("hello world")) ;     // true (ends with world)
console.log(/world$/.test("world is big")) ;    // false
console.log(/\bword\b/.test("a word here")) ;   // true
console.log(/\bword\b/.test("sword")) ;         // false (no word boundary before)
console.log(/\bcat\b/.test("concatenate")) ;    // false (no boundaries)
console.log(/^\d+$/.test("123")) ;              // true (entire string is digits)
console.log(/^\d+$/.test("a123")) ;             // false

// MULTILINE flag (m): ^ and $ match start/end of each LINE:
console.log(/^hello/m.test("foo\nhello\nbar")) ; // true (hello at line start)
console.log(/world$/m.test("hello world\nfoo")) ; // true (world at line end)

//---------------- 3.5 Groups and Capturing -----------------
// (...)         CAPTURING GROUP — groups content AND remembers it
// (?:...)       NON-CAPTURING GROUP — groups content but doesn't capture
// (?<name>...)  NAMED CAPTURING GROUP (ES2018)
// (?=...)       POSITIVE LOOKAHEAD — matches if followed by the pattern
// (?!...)       NEGATIVE LOOKAHEAD — matches if NOT followed by the pattern
// (?<=...)      POSITIVE LOOKBEHIND — matches if preceded by the pattern (ES2018)
// (?<!...)      NEGATIVE LOOKBEHIND — matches if NOT preceded by the pattern (ES2018)
//
// CAPTURING GROUPS:
//   - Result of exec() gives the full match at index 0, then each group at 1, 2, ...
//   - Named groups appear in `result.groups` (object) AND at index numbers
//   - Backreferences: \1, \2, ... or \k<name>
//
// DEMO:
const dateMatch = /(\d{4})-(\d{2})-(\d{2})/.exec("2023-05-15") ;
console.log(dateMatch[0]) ;   // "2023-05-15"  (full match)
console.log(dateMatch[1]) ;   // "2023"        (year)
console.log(dateMatch[2]) ;   // "05"          (month)
console.log(dateMatch[3]) ;   // "15"          (day)

// NAMED GROUPS (ES2018):
const namedMatch = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/.exec("2023-05-15") ;
console.log(namedMatch.groups.year) ;    // "2023"
console.log(namedMatch.groups.month) ;   // "05"
console.log(namedMatch.groups.day) ;     // "15"

// NON-CAPTURING GROUP:
// Sometimes you want to group for quantification but not capture:
const nonCap = /(?:ab)+/.exec("ababab") ;
console.log(nonCap[0]) ;      // "ababab"
console.log(nonCap.length) ;  // 1 (only the full match; no group captures)

// BACKREFERENCES:
// \1 refers to the FIRST capturing group's matched text.
// Match "the the" (repeated word):
const repeated = /\b(\w+)\s+\1\b/.exec("the the cat") ;
console.log(repeated[0]) ;    // "the the"
console.log(repeated[1]) ;    // "the"
// Named backreference:
const repeatedNamed = /\b(?<word>\w+)\s+\k<word>\b/.exec("foo foo bar") ;
console.log(repeatedNamed[0]) ;    // "foo foo"

// DEMO — Backreference with alternate delimiters (matching paired tags):
const pairedTags = /<(\w+)>.*?<\/\1>/.exec("<p>hello</p>") ;
console.log(pairedTags[0]) ;   // "<p>hello</p>"

//---------------- 3.6 Alternation -----------------
// a|b     matches "a" OR "b"
// Grouped: (a|b)  or  (?:a|b)
// Precedence: `|` is LOWEST — use parentheses to control scope.
//   /cat|dog/      matches "cat" OR "dog"
//   /ca(t|d)og/    matches "catog" or "cadog"
//   /cat dog/      matches "cat dog" (space between)
//
// DEMO:
console.log(/cat|dog/.test("I like dogs")) ;   // true (matches "dog")
console.log(/cat|dog/.test("I like birds")) ;  // false
console.log(/^(cat|dog)$/.test("dog")) ;       // true
console.log(/^(cat|dog)$/.test("catdog")) ;    // false

//---------------- 3.7 Lookahead and Lookbehind -----------------
// LOOKAHEAD (positive):  (?=pattern) — "what follows must match pattern"
// LOOKAHEAD (negative):  (?!pattern) — "what follows must NOT match pattern"
// LOOKBEHIND (positive): (?<=pattern) — "what precedes must match pattern"
// LOOKBEHIND (negative): (?<!pattern) — "what precedes must NOT match pattern"
//
// These are ZERO-WIDTH ASSERTIONS — they don't consume characters.
//
// DEMO — Positive lookahead:
// Match a number followed by "px":
console.log(/\d+(?=px)/.exec("100px")) ;        // ["100"]
console.log(/\d+(?=px)/.exec("100em")) ;        // null (no "px" after)
//
// DEMO — Negative lookahead:
// Match a number NOT followed by "px":
console.log(/\d+(?!px)/.exec("100em")) ;        // ["100"]
console.log(/\d+(?!px)/.exec("100px")) ;        // ["10"] (matches "10" — "0" is followed by "px")
// (Careful — negative lookahead can match partially)
//
// DEMO — Positive lookbehind:
// Match a number preceded by "$":
console.log(/(?<=\$)\d+/.exec("$100")) ;        // ["100"]
console.log(/(?<=\$)\d+/.exec("100$")) ;        // null
//
// DEMO — Negative lookbehind:
// Match a number NOT preceded by "$":
console.log(/(?<!\$)\d+/.exec("100")) ;         // ["100"]
console.log(/(?<!\$)\d+/.exec("$100")) ;        // null
//
// COMMON USE CASE — match a word not preceded by another word:
// Match "cat" but not in "concatenate":
console.log(/(?<!\w)cat(?!\w)/.exec("concatenate")) ;  // null
console.log(/(?<!\w)cat(?!\w)/.exec("a cat here")) ;   // ["cat"]
//
// NOTE: lookbehind in JavaScript requires ES2018+ (supported in Node 8.10+, all modern browsers).

//---------------- 3.8 Flags -----------------
// Flags modify the behavior of the regex. They go AFTER the closing `/`:
//   /pattern/flags
//
// FLAGS:
//   g   global           — find ALL matches (not just the first)
//   i   ignore case      — case-insensitive matching
//   m   multiline        — ^ and $ match start/end of EACH LINE
//   s   dotAll           — `.` matches newline too (ES2018)
//   u   unicode          — Unicode mode (full code points; enables \p{...})
//   y   sticky           — match must start at `lastIndex`
//   d   hasIndices       — exec() returns indices of matches (ES2022)
//   v   unicodeSets      — full Unicode sets (ES2024); supersedes u
//
// FLAG COMBINATIONS:
//   /pattern/gi          — global + ignore case
//   /pattern/gimsy       — all major flags
//
// DEMO:
console.log("Hello HELLO hello".match(/hello/g)) ;     // ["hello"]
console.log("Hello HELLO hello".match(/hello/gi)) ;    // ["Hello", "HELLO", "hello"]
console.log(/hello/i.test("HELLO")) ;                   // true
console.log(/^line2$/m.test("line1\nline2")) ;          // true
console.log(/a.b/s.test("a\nb")) ;                      // true (dotAll)
console.log(/a.b/.test("a\nb")) ;                       // false (without s)
//
// STICKY (y):
// const re = /\d+/y ;
// re.lastIndex = 0 ;
// console.log(re.exec("123abc")) ;   // ["123"] (starts at 0)
// console.log(re.exec("abc123")) ;   // null (must start at lastIndex = 0)
//
// UNICODE (u):
console.log(/😀/u.test("😀")) ;                        // true (code point)
console.log(/😀/.test("😀")) ;                         // false (needs u flag for surrogate pairs)
// \p{...} unicode property escapes (need u or v flag):
console.log(/\p{L}/u.test("a")) ;                      // true (any letter)
console.log(/\p{Script=Greek}/u.test("α")) ;           // true
//
// HAS INDICES (d):
// const m = /a(b)/d.exec("ab") ;
// console.log(m.indices) ;  // [[0, 2], [1, 2]]  — [start, end] for match and group 1

//---------------- 3.9 Character Class Metacharacters in Detail -----------------
// Inside [...]:
//   ^       negation (if first char)      [^0-9]
//   -       range (between chars)         [a-z]
//   ]       literal if first or escaped   []a] = [a\]]  (matches ] or a)
//   \       escape                        [\d] = [0-9]
//   \w      shorthand                     [\w\d] = word or digit
//
// SPECIAL NOTES:
//   - `-` at start or end of class: literal  [-a] or [a-]
//   - `]` at start of class: literal  []a] = the characters ] and a
//   - `[^]` matches any char? No — `[^]` is an error (empty negated class)
//   - `[]` is an empty class — matches nothing (useless)
//   - `[\d]` is redundant = `\d`
//   - `[a-z]` is valid; `[z-a]` is an error (range out of order)
//
// RANGE EXAMPLES:
//   [a-z]        lowercase
//   [A-Z]        uppercase
//   [0-9]        digits
//   [a-zA-Z]     letters
//   [a-zA-Z0-9_] word chars (same as \w in non-unicode mode)
//   [0-9a-fA-F]  hex digits
//   [\u0000-\u001F]  control chars
//
// UNICODE IN CHARACTER CLASSES:
//   With `u` flag: [\u{1F600}-\u{1F64F}]  (emoji range)
//   Without `u` flag: [\uD83D\uDE00]  (surrogate pairs — tricky)
//   Use `u` flag for multi-byte characters.

//---------------- 3.10 Escaping Rules -----------------
// OUTSIDE character classes `[...]`, escape these:
//   . * + ? ( ) [ ] { } | ^ $ \
//
// INSIDE character classes `[...]`:
//   - Escape `\` and `]`
//   - `-` needs escape only if between chars (otherwise literal at start/end)
//   - `^` needs escape if first char (otherwise literal)
//   - Other chars are literal (`.`, `*`, `+`, etc. don't need escaping inside [...])
//
// EXAMPLES:
//   /\./       matches literal "."
//   /[.]/      matches literal "." (no escape needed in class)
//   /\*/       matches literal "*"
//   /[*]/      matches literal "*"
//   /\\/       matches literal "\"
//   /[\\]/     matches literal "\"
//   /\[/       matches literal "["
//   /\[abc\]/  matches literal "[abc]"
//   /\(/       matches literal "("
//   /\(a\)/    matches literal "(a)"
//
// JAVASCRIPT STRING ESCAPING:
// When using `new RegExp("pattern")`, backslashes need DOUBLE escaping:
//   new RegExp("\\d")   — pattern is `\d`
//   new RegExp("\\\\")  — pattern is `\\` (matches literal backslash)
// With literal syntax, no double escaping:
//   /\d/                — pattern is `\d`
//   /\\/                — pattern is `\\` (matches literal backslash)


//============= 4. JAVASCRIPT REGEX API =========================================

//---------------- 4.1 Creating Regex -----------------
// LITERAL:     /pattern/flags
// CONSTRUCTOR: new RegExp(pattern, flags)
//
// Use literal for STATIC patterns (compiled once, faster).
// Use constructor for DYNAMIC patterns (built at runtime from strings).
//
// DEMO:
const staticRe = /abc/i ;                         // literal — compiled once
const dynamicRe = new RegExp("abc", "i") ;        // constructor — recompiled each time
const pattern = "abc" ;
const built = new RegExp(pattern, "i") ;          // common pattern for dynamic
console.log(staticRe.test("ABC")) ;               // true
console.log(dynamicRe.test("ABC")) ;              // true
//
// DANGER: If `pattern` comes from user input, escape it first! Otherwise
// users can inject regex syntax (ReDoS — see Section 11).
//
// ESCAPING USER INPUT:
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") ;
}
console.log(escapeRegex("a+b*c?d")) ;   // "a\\+b\\*c\\?d" — safe for RegExp

//---------------- 4.2 RegExp Methods -----------------
// test(str)    — returns boolean: "does str contain a match?"
// exec(str)    — returns array of match info (or null)
//                Array has: [0] full match, [1..n] groups, .index, .input, .groups
//                With `g` flag: maintains lastIndex, returns next match each call
//                (must reset lastIndex = 0 to start over)
//
// DEMO — test():
console.log(/cat/.test("a cat here")) ;   // true
console.log(/cat/.test("no match")) ;     // false
//
// DEMO — exec():
const re = /(\d+)-(\d+)/ ;
const m = re.exec("10-20") ;
console.log(m[0]) ;      // "10-20"
console.log(m[1]) ;      // "10"
console.log(m[2]) ;      // "20"
console.log(m.index) ;   // 0 (position of match)
console.log(m.input) ;   // "10-20" (original string)
//
// DEMO — exec() with `g` flag (iterating all matches):
const reGlobal = /\d+/g ;
const str = "10 and 20 and 30" ;
let match ;
while ((match = reGlobal.exec(str)) !== null) {
  console.log(match[0], "at index", match.index) ;
  // Each call advances lastIndex automatically
}
// Output: "10 at index 0", "20 at index 8", "30 at index 16"
//
// IMPORTANT: after exec() returns null (no more matches), lastIndex resets to 0.
// But if you break early, you must reset lastIndex manually:
reGlobal.lastIndex = 0 ;
//
// DEMO — exec() without `g` flag: always returns the FIRST match
//   and resets lastIndex to 0 (no state).
const reNoG = /\d+/ ;
console.log(reNoG.exec("10 and 20")) ;   // ["10"]
console.log(reNoG.exec("10 and 20")) ;   // ["10"] (same — no g flag)

//---------------- 4.3 String Methods Using Regex -----------------
// str.match(regex)        — find matches
//   - Without `g`: like exec() — returns array with groups
//   - With `g`: returns array of ALL match strings (no groups, no index)
//
// str.matchAll(regex)     — iterator of ALL matches (including groups) — ES2020
//   - Requires `g` flag on the regex
//   - Returns iterator; use [...result] or for...of
//
// str.replace(regex, repl)  — replace matches
//   - Without `g`: replaces FIRST match
//   - With `g`: replaces ALL matches
//   - repl can be string (with $1, $&, $` etc.) or function
//
// str.replaceAll(regex, repl)  — replace ALL (ES2021) — requires `g` flag if regex
//
// str.search(regex)       — returns index of first match (or -1) — like indexOf for regex
//
// str.split(regex, limit) — split by regex (also supports limit)
//
// DEMO — match():
console.log("a1b2c3".match(/\d/g)) ;            // ["1", "2", "3"]  (global)
console.log("a1b2c3".match(/\d/)) ;             // ["1"]  (non-global)
const mGroup = "2023-05-15".match(/(\d{4})-(\d{2})-(\d{2})/) ;
console.log(mGroup[0], mGroup[1], mGroup[2], mGroup[3]) ;   // "2023-05-15", "2023", "05", "15"
//
// DEMO — matchAll():
const matches = [..."a1b2c3".matchAll(/(\d)(\w)/g)] ;
console.log(matches.length) ;     // 2? Wait — "a1b2c3": matches (\d)(\w):
// "1b" (1 then b), "2c" (2 then c). "3" is at end with nothing after.
// Actually (\d)(\w): digits are 1, 2, 3; each followed by a letter (b, c, nothing)
// "3" is at end, no letter after -> not matched. So 2 matches.
console.log(matches) ;
// matchAll requires `g` flag; without it, throws TypeError.

// DEMO — replace():
console.log("abc123def".replace(/\d+/, "NUM")) ;      // "abcNUMdef"
console.log("a1b2c3".replace(/\d/g, "")) ;            // "abc" (remove all digits)
console.log("a1b2c3".replace(/(\d)/g, "[$1]")) ;      // "a[1]b[2]c[3]" (backreference)
console.log("hello world".replace(/(\w+)/g, (m, g1, offset, str) => {
  return g1.toUpperCase() ;
})) ;   // "HELLO WORLD"
// Named group replacement:
console.log("2023-05-15".replace(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/,
  "$<day>/$<month>/$<year>")) ;   // "15/05/2023"

// DEMO — search():
console.log("a1b2c3".search(/\d/)) ;    // 1 (position of first digit)
console.log("abc".search(/\d/)) ;       // -1 (no match)
// Note: search() is like indexOf() but for regex. Always finds FIRST match.

// DEMO — split():
console.log("a,b;c:d".split(/[,;:]/)) ;   // ["a", "b", "c", "d"]
console.log("2023-05-15".split(/-/)) ;    // ["2023", "05", "15"]
console.log("a1b2c3".split(/(\d)/)) ;     // ["a", "1", "b", "2", "c", "3", ""]
// (capturing groups in split are INCLUDED in result)

//---------------- 4.4 Property: lastIndex -----------------
// For regexes with `g` (global) or `y` (sticky) flags, `lastIndex` is the
// position where the next match should start.
// - reset() — set to 0 to start over
// - exec()/test() advance it after each match
// - String.match(g) doesn't expose lastIndex (it always starts from 0)
// - String.matchAll requires g; doesn't reset lastIndex
//
// DEMO:
const g = /\d+/g ;
console.log(g.lastIndex) ;        // 0
console.log(g.exec("a1b2c3")) ;   // ["1"]  lastIndex = 2
console.log(g.exec("a1b2c3")) ;   // ["2"]  lastIndex = 4
console.log(g.exec("a1b2c3")) ;   // ["3"]  lastIndex = 6
console.log(g.exec("a1b2c3")) ;   // null   lastIndex = 0
//
// DEMO — Sticky flag:
const sticky = /\d+/y ;
sticky.lastIndex = 3 ;
console.log(sticky.exec("abc123")) ;   // null (position 3 is "1"? wait: a=0, b=1, c=2, 1=3)
// Actually lastIndex=3 -> tries at "1". Should match. Let me re-check:
// "abc123": a=0, b=1, c=2, 1=3, 2=4, 3=5. So lastIndex=3 -> tries to match at "1".
// "1" is a digit, so match succeeds: ["1"]? Or does it match "123" (greedy)?
// /\d+/y at position 3 matches "123". So result is ["123"].
console.log(sticky.exec("abc123")) ;   // ["123"] (if lastIndex=3 before)
console.log(sticky.lastIndex) ;        // 6
console.log(sticky.exec("abc123")) ;   // null (at end)

//---------------- 4.5 Replacement Patterns -----------------
// In String.replace(), special replacement patterns:
//   $$      literal "$"
//   $&      the matched substring
//   $`      portion BEFORE the match
//   $'      portion AFTER the match
//   $n      nth capturing group (n = 1..99)
//   $<name> named capturing group (ES2018)
//
// DEMO:
console.log("hello".replace(/l/, "$&")) ;     // "hello" (same — $& = "l")
console.log("hello".replace(/l/, "[$&]")) ;   // "he[l]lo"
console.log("abc".replace(/b/, "$`")) ;       // "aac" ($` = "a" — before b)
console.log("abc".replace(/b/, "$'")) ;       // "acc" ($' = "c" — after b)
console.log("abc".replace(/b/, "$$")) ;       // "a$c" ($$ = "$")
console.log("2023-05-15".replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1")) ;
// "15/05/2023"

//---------------- 4.6 RegExp Properties -----------------
// re.source       — the pattern string
// re.flags        — the flags string
// re.global       — boolean (g flag)
// re.ignoreCase   — boolean (i flag)
// re.multiline    — boolean (m flag)
// re.dotAll       — boolean (s flag)
// re.sticky       — boolean (y flag)
// re.unicode      — boolean (u flag)
// re.lastIndex    — current position for g/y flags


//============= 5. COMMON PATTERNS AND EXAMPLES =========================================

// This section provides a collection of COMMON REGEX PATTERNS in JavaScript.
// Each is tested and explained. Use these as building blocks for your own patterns.

//---------------- 5.1 Basic Validation Patterns -----------------

// MATCH AN INTEGER:
const integerRe = /^-?\d+$/ ;
console.log(integerRe.test("42")) ;       // true
console.log(integerRe.test("-7")) ;       // true
console.log(integerRe.test("3.14")) ;     // false (has decimal)
console.log(integerRe.test("abc")) ;      // false
//
// MATCH A FLOATING-POINT NUMBER (simple):
const floatRe = /^-?\d+\.\d+$/ ;
console.log(floatRe.test("3.14")) ;       // true
console.log(floatRe.test("42")) ;         // false (no decimal)
//
// MATCH A NUMBER (integer or float, with optional sign and exponent):
const numberRe = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/ ;
console.log(numberRe.test("3.14")) ;      // true
console.log(numberRe.test("-42.5e10")) ;  // true
console.log(numberRe.test("0.5")) ;       // true
console.log(numberRe.test(".5")) ;        // true
console.log(numberRe.test("5.")) ;        // true (in JS number syntax)
console.log(numberRe.test("abc")) ;       // false
//
// MATCH A HEX COLOR:
const hexColorRe = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/ ;
console.log(hexColorRe.test("#fff")) ;    // true (3-digit)
console.log(hexColorRe.test("#FF00FF")) ; // true (6-digit)
console.log(hexColorRe.test("#ffff")) ;   // false (4-digit — RGBA needs different pattern)
//
// MATCH AN EMAIL (basic — not RFC-compliant):
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ ;
console.log(emailRe.test("user@example.com")) ;       // true
console.log(emailRe.test("invalid")) ;                 // false
console.log(emailRe.test("user@domain")) ;             // false (no TLD)
// More permissive (handles subdomains, + tags, etc.):
const emailRe2 = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ;
console.log(emailRe2.test("first.last+tag@sub.example.com")) ;  // true
// NOTE: True email validation is complex (RFC 5322 has many edge cases).
//       Consider using a dedicated library for production.
//
// MATCH A URL (basic HTTP(S)):
const urlRe = /^https?:\/\/[^\s/$.?#].[^\s]*$/ ;
console.log(urlRe.test("https://example.com/path?query=1")) ;  // true
console.log(urlRe.test("ftp://example.com")) ;                  // false
//
// MATCH A US PHONE NUMBER:
const phoneRe = /^(\+1\s?)?(\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}$/ ;
console.log(phoneRe.test("555-123-4567")) ;      // true
console.log(phoneRe.test("(555) 123-4567")) ;    // true
console.log(phoneRe.test("+1 555 123 4567")) ;   // true
console.log(phoneRe.test("5551234567")) ;        // true
//
// MATCH A DATE (YYYY-MM-DD — loose validation):
const dateRe = /^\d{4}-\d{2}-\d{2}$/ ;
console.log(dateRe.test("2023-05-15")) ;  // true
console.log(dateRe.test("2023-5-15")) ;   // false (needs 2-digit month)
// Strict date validation (leap years, valid months/days) needs custom logic —
// regex can only check format, not validity. Use Date parsing for validity.
//
// MATCH A TIME (HH:MM or HH:MM:SS):
const timeRe = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/ ;
console.log(timeRe.test("14:30")) ;      // true
console.log(timeRe.test("23:59:59")) ;   // true
console.log(timeRe.test("25:00")) ;      // false (hour 25 invalid)
console.log(timeRe.test("14:60")) ;      // false (minute 60 invalid)
//
// MATCH A CREDIT CARD NUMBER (basic — digits with optional spaces/dashes):
const ccRe = /^(\d{4}[\s-]?){3}\d{4}$/ ;
console.log(ccRe.test("1234 5678 9012 3456")) ;  // true
console.log(ccRe.test("1234-5678-9012-3456")) ;  // true
console.log(ccRe.test("1234567890123456")) ;     // true
//
// MATCH A USERNAME (3-16 chars: letters, digits, underscore, must start with letter):
const usernameRe = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/ ;
console.log(usernameRe.test("alice_123")) ;     // true
console.log(usernameRe.test("Alice")) ;         // true
console.log(usernameRe.test("1alice")) ;        // false (starts with digit)
console.log(usernameRe.test("ab")) ;            // false (too short)
//
// MATCH A PASSWORD (at least 8 chars, one lowercase, one uppercase, one digit):
const passwordRe = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/ ;
console.log(passwordRe.test("Passw0rd")) ;     // true
console.log(passwordRe.test("password")) ;     // false (no uppercase/digit)
console.log(passwordRe.test("PASSWORD1")) ;    // false (no lowercase)
console.log(passwordRe.test("Pa0")) ;          // false (too short)
// Multiple lookaheads check multiple conditions — classic password pattern.
//
// MATCH AN IPV4 ADDRESS (valid range 0-255 per octet):
const ipv4Re = /^((25[0-5]|2[0-4]\d|[01]?\d?\d)\.){3}(25[0-5]|2[0-4]\d|[01]?\d?\d)$/ ;
console.log(ipv4Re.test("192.168.1.1")) ;      // true
console.log(ipv4Re.test("255.255.255.255")) ;  // true
console.log(ipv4Re.test("256.1.1.1")) ;        // false (256 > 255)
console.log(ipv4Re.test("1.2.3")) ;            // false (only 3 octets)
//
// MATCH A ZIP CODE (US — 5 digits or 5+4):
const zipRe = /^\d{5}(-\d{4})?$/ ;
console.log(zipRe.test("12345")) ;      // true
console.log(zipRe.test("12345-6789")) ; // true
console.log(zipRe.test("1234")) ;       // false

//---------------- 5.2 Text Extraction Patterns -----------------

// EXTRACT ALL NUMBERS FROM A STRING:
const str = "a1b22c333d4444" ;
console.log(str.match(/\d+/g)) ;   // ["1", "22", "333", "4444"]
//
// EXTRACT ALL HASHTAGS FROM A STRING:
const tweet = "Love #javascript and #coding! #webdev" ;
console.log(tweet.match(/#\w+/g)) ;   // ["#javascript", "#coding", "#webdev"]
//
// EXTRACT ALL MENTIONS:
const mentions = "Hello @alice and @bob!" ;
console.log(mentions.match(/@\w+/g)) ;   // ["@alice", "@bob"]
//
// EXTRACT ALL URLS FROM TEXT:
const urlText = "Visit https://example.com and http://test.org/page" ;
console.log(urlText.match(/https?:\/\/[^\s]+/g)) ;
// ["https://example.com", "http://test.org/page"]
//
// EXTRACT ALL QUOTED STRINGS:
const quoted = 'He said "hello" and she said "world"' ;
console.log(quoted.match(/"[^"]*"/g)) ;   // ['"hello"', '"world"']
//
// EXTRACT CSS CLASS NAMES FROM HTML:
const html = '<div class="container main">text</div>' ;
const classMatch = /class="([^"]*)"/.exec(html) ;
console.log(classMatch[1]) ;   // "container main"
console.log(classMatch[1].split(/\s+/)) ;   // ["container", "main"]

//---------------- 5.3 Search and Replace Patterns -----------------

// REMOVE ALL WHITESPACE:
console.log("a b  c\td".replace(/\s+/g, "")) ;   // "abcd"
//
// COLLAPSE WHITESPACE:
console.log("a  b\tc\nd".replace(/\s+/g, " ")) ; // "a b c d"
//
// TRIM LEADING/TRAILING WHITESPACE:
console.log("  hello  ".replace(/^\s+|\s+$/g, "")) ;   // "hello"
// (Or use `String.prototype.trim()` — much simpler!)
//
// CAPITALIZE FIRST LETTER OF EACH WORD:
console.log("hello world foo".replace(/\b\w/g, c => c.toUpperCase())) ;
// "Hello World Foo"
//
// CONVERT camelCase TO snake_case:
console.log("camelCaseString".replace(/([A-Z])/g, "_$1").toLowerCase()) ;
// "camel_case_string"
//
// CONVERT snake_case TO camelCase:
console.log("snake_case_string".replace(/_(\w)/g, (_, c) => c.toUpperCase())) ;
// "snakeCaseString"
//
// REMOVE NON-ALPHANUMERIC CHARACTERS:
console.log("a!b@c#d$e".replace(/[^a-z0-9]/gi, "")) ;   // "abcde"
//
// REMOVE HTML TAGS:
console.log("<p>Hello</p>".replace(/<[^>]*>/g, "")) ;   // "Hello"
// WARNING: Not safe for arbitrary HTML (nested tags, comments, scripts).
// Use a proper HTML parser (DOMParser, cheerio) for real HTML.
//
// EXTRACT TEXT FROM HTML TAGS:
console.log("<a href='x'>click</a>".replace(/<[^>]*>/g, "")) ;   // "click"
//
// FORMAT NUMBERS WITH COMMAS:
console.log("1234567".replace(/\B(?=(\d{3})+(?!\d))/g, ",")) ;   // "1,234,567"
// Explanation:
//   \B       non-word-boundary (don't match at start)
//   (?=...)  positive lookahead
//   (\d{3})+ groups of 3 digits
//   (?!\d)   NOT followed by more digits (ensures we're at end of group)
// This inserts a comma every 3 digits from the right.
//
// REVERSE A STRING (using regex — mostly for illustration):
console.log("hello".split("").reverse().join("")) ;   // "olleh"
// (Not regex — just showing the idiomatic way.)
// "Regex way" — reverse using match and reverse:
console.log("hello".match(/./g).reverse().join("")) ;   // "olleh"
//
// CHECK IF STRING IS ALL DIGITS:
console.log(/^\d+$/.test("12345")) ;    // true
console.log(/^\d+$/.test("12a45")) ;    // false
//
// CHECK IF STRING IS ALL LETTERS:
console.log(/^[a-zA-Z]+$/.test("hello")) ;   // true
console.log(/^[a-zA-Z]+$/.test("hello1")) ;  // false
//
// CHECK IF STRING IS ALPHANUMERIC:
console.log(/^[a-zA-Z0-9]+$/.test("hello123")) ;   // true
//
// CHECK IF STRING CONTAINS ONLY WHITESPACE:
console.log(/^\s+$/.test("   \t\n")) ;   // true
console.log(/^\s+$/.test("  a ")) ;      // false

//---------------- 5.4 Parsing Patterns -----------------

// PARSE A QUERY STRING:
function parseQueryString(qs) {
  const result = {} ;
  const regex = /([^&=]+)=([^&]*)/g ;
  let match ;
  while ((match = regex.exec(qs)) !== null) {
    result[decodeURIComponent(match[1])] = decodeURIComponent(match[2]) ;
  }
  return result ;
}
console.log(parseQueryString("a=1&b=2&c=hello%20world")) ;
// { a: "1", b: "2", c: "hello world" }
//
// PARSE A LOG LINE:
const logLine = '2023-05-15 14:30:22 [INFO] User alice logged in' ;
const logRe = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}:\d{2}) \[(\w+)\] (.+)$/ ;
const logMatch = logRe.exec(logLine) ;
console.log({
  date: logMatch[1],
  time: logMatch[2],
  level: logMatch[3],
  message: logMatch[4]
}) ;
// { date: "2023-05-15", time: "14:30:22", level: "INFO", message: "User alice logged in" }
//
// PARSE A CSV LINE (simple — no quoted commas):
const csvLine = "alice,30,engineer" ;
const fields = csvLine.split(",") ;
console.log(fields) ;   // ["alice", "30", "engineer"]
// For CSV with quoted fields, use a proper CSV parser (regex alone is fragile).
//
// PARSE A URL:
const url = "https://example.com:8080/path/to/page?query=1#fragment" ;
const urlRe2 = /^(https?):\/\/([^:/]+)(?::(\d+))?(\/[^?#]*)?(?:\?([^#]*))?(?:#(.*))?$/ ;
const urlMatch = urlRe2.exec(url) ;
console.log({
  protocol: urlMatch[1],
  host: urlMatch[2],
  port: urlMatch[3],
  path: urlMatch[4],
  query: urlMatch[5],
  fragment: urlMatch[6]
}) ;
//
// PARSE AN IPv4 ADDRESS:
const ip = "192.168.1.1" ;
const ipMatch = /^(\d+)\.(\d+)\.(\d+)\.(\d+)$/.exec(ip) ;
console.log(ipMatch.slice(1).map(Number)) ;   // [192, 168, 1, 1]

//---------------- 5.5 Validation Patterns (More) -----------------

// VALIDATE CREDIT CARD (basic — doesn't check Luhn checksum):
const ccRe2 = /^(?:\d{4}[-\s]?){3}\d{4}$/ ;
console.log(ccRe2.test("1234 5678 9012 3456")) ;   // true
// For real validation: check length, Luhn algorithm, card type (Visa/MC/Amex/etc.)
//
// VALIDATE DATE (YYYY-MM-DD) with basic range checks:
const dateRe2 = /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/ ;
console.log(dateRe2.test("2023-05-15")) ;   // true
console.log(dateRe2.test("2023-13-15")) ;   // false (month 13)
console.log(dateRe2.test("2023-05-32")) ;   // false (day 32)
// Note: doesn't check actual days in month (Feb 30 passes format check).
//
// VALIDATE TIME (HH:MM):
const timeRe2 = /^([01]\d|2[0-3]):[0-5]\d$/ ;
console.log(timeRe2.test("09:30")) ;     // true
console.log(timeRe2.test("23:59")) ;     // true
console.log(timeRe2.test("24:00")) ;     // false
//
// VALIDATE ISO 8601 DATETIME:
const isoRe = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/ ;
console.log(isoRe.test("2023-05-15T14:30:22Z")) ;           // true
console.log(isoRe.test("2023-05-15T14:30:22.123+05:30")) ;  // true
// (Or use Date.parse() — more reliable for valid dates)
//
// VALIDATE UUID:
const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i ;
console.log(uuidRe.test("550e8400-e29b-41d4-a716-446655440000")) ;   // true
console.log(uuidRe.test("not-a-uuid")) ;                              // false
//
// VALIDATE SLUG (lowercase letters, digits, hyphens):
const slugRe = /^[a-z0-9]+(-[a-z0-9]+)*$/ ;
console.log(slugRe.test("hello-world-123")) ;     // true
console.log(slugRe.test("hello--world")) ;        // false (double hyphen)
console.log(slugRe.test("Hello-World")) ;         // false (uppercase)
//
// VALIDATE SEMANTIC VERSION:
const semverRe = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/ ;
console.log(semverRe.test("1.2.3")) ;                     // true
console.log(semverRe.test("1.2.3-alpha.1")) ;             // true
console.log(semverRe.test("1.2.3+build.123")) ;           // true
console.log(semverRe.test("01.2.3")) ;                    // false (leading zero)


//============= 6. GROUPS AND CAPTURING =========================================

// CAPTURING GROUPS `(...)` are one of the most powerful features of regex.
// They serve TWO purposes:
//   1. GROUPING — for applying quantifiers (e.g., `(ab)+` — "ab" repeated)
//   2. CAPTURING — remember the matched text for later use (backreferences,
//      result arrays, replacements)
//
// GROUP TYPES:
//   (...)            — capturing group
//   (?:...)          — non-capturing (group without capture)
//   (?<name>...)     — named capturing group
//   (?=...)          — positive lookahead (no capture)
//   (?!...)          — negative lookahead (no capture)
//   (?<=...)         — positive lookbehind (no capture)
//   (?<!...)         — negative lookbehind (no capture)
//
// GROUP NUMBERING:
//   Groups are numbered by the position of their OPENING parenthesis:
//   /(a)(b)(c)/        -> group 1 = a, group 2 = b, group 3 = c
//   /(?:a)(b)(c)/      -> group 1 = b, group 2 = c (non-capturing skipped)
//   /((a)(b))/         -> group 1 = ab, group 2 = a, group 3 = b
//   /(?<x>a)(?<y>b)/   -> groups x, y (also numbered 1, 2)
//
// NAMED GROUPS:
const named = /(?<year>\d{4})-(?<month>\d{2})/.exec("2023-05") ;
console.log(named.groups.year) ;     // "2023"
console.log(named.groups.month) ;    // "05"
console.log(named[1]) ;              // "2023" (also accessible by number)
console.log(named[2]) ;              // "05"
//
// NAMED GROUPS IN REPLACE:
console.log("2023-05-15".replace(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/,
  "$<day>/$<month>/$<year>")) ;
// "15/05/2023"

//---------------- 6.1 Alternation and Groups -----------------
// The precedence of `|` is LOW — it applies to the whole expression.
// Use groups to restrict the scope:
//
// /^cat|dog$/    means (^cat) or (dog$)
//   — matches "cat" at start OR "dog" at end.
// /^(cat|dog)$/  means (^ (cat|dog) $)
//   — matches "cat" OR "dog" entirely.
//
// DEMO:
console.log(/^cat|dog$/.test("cat")) ;         // true (matches ^cat)
console.log(/^cat|dog$/.test("dog")) ;         // true (matches dog$)
console.log(/^cat|dog$/.test("catdog")) ;      // true (matches ^cat)
console.log(/^cat|dog$/.test("dogcat")) ;      // true (matches dog$)
console.log(/^(cat|dog)$/.test("cat")) ;       // true
console.log(/^(cat|dog)$/.test("catdog")) ;    // false (must be exactly cat or dog)
console.log(/^(cat|dog)$/.test("cat")) ;       // true

//---------------- 6.2 Nested Groups -----------------
// Groups can be NESTED:
const nested = /((a)(b))/.exec("ab") ;
console.log(nested[0]) ;   // "ab"
console.log(nested[1]) ;   // "ab" (outer group)
console.log(nested[2]) ;   // "a"  (inner group 1)
console.log(nested[3]) ;   // "b"  (inner group 2)
// Group numbers follow OPENING parens, not closing.

//---------------- 6.3 Backreferences -----------------
// \1, \2, ... refer to the MATCHED TEXT of the corresponding group.
// \k<name> refers to a named group.
//
// DEMO:
// Match "aa", "bb", "cc" — any repeated character:
console.log(/(\w)\1/.exec("hello")) ;    // ["ll"] (matches "ll" in "hello")
console.log(/(\w)\1/.exec("abc")) ;      // null (no repeated character)
//
// Match an HTML tag pair:
const tagRe = /<(\w+)>.*?<\/\1>/ ;
console.log(tagRe.exec("<p>hello</p>")) ;    // ["<p>hello</p>", "p"]
console.log(tagRe.exec("<div>text</div>")) ; // ["<div>text</div>", "div"]
// Note: backreference is \1 (matches whatever group 1 captured).
//
// Match a palindrome of length 5:
const pal5 = /^(\w)(\w)\w\2\1$/ ;
console.log(pal5.test("abcba")) ;   // true
console.log(pal5.test("abccb")) ;   // false
// /^(\w)(\w)\w\2\1$/ — first two captured, middle any char, then \2 (second), \1 (first).

//---------------- 6.4 Non-Capturing Groups (Performance) -----------------
// Use `(?:...)` when you need grouping for quantification but NOT capturing.
// - Slightly faster (no capture overhead)
// - Cleaner result arrays (no unused groups)
//
// DEMO:
console.log("foo bar baz".match(/(?:foo|bar)/g)) ;   // ["foo", "bar"]
console.log("abcabc".match(/(?:abc)+/)) ;            // ["abcabc"]
// Only the full match is captured — no inner groups.

//---------------- 6.5 Named Groups (Readability) -----------------
// Named groups make regexes SELF-DOCUMENTING:
const phoneRe3 = /(?<area>\d{3})-(?<exchange>\d{3})-(?<number>\d{4})/ ;
const phoneMatch = phoneRe3.exec("555-123-4567") ;
console.log(phoneMatch.groups.area) ;       // "555"
console.log(phoneMatch.groups.exchange) ;   // "123"
console.log(phoneMatch.groups.number) ;     // "4567"

//---------------- 6.6 Group Quantifiers -----------------
// When a group is quantified, the CAPTURED VALUE is the LAST iteration's match.
//
// DEMO:
const repeated = /(\d)+/.exec("123") ;
console.log(repeated[0]) ;   // "123" (full match)
console.log(repeated[1]) ;   // "3"   (last group capture — only "3", not "123")
// The group captured the last iteration.
//
// If you want ALL captures, use matchAll with a global regex:
const all = [..."a1b2c3".matchAll(/(\w)(\d)/g)] ;
all.forEach(m => console.log(m[1], m[2])) ;
// a 1
// b 2
// c 3


//============= 7. LOOKAHEAD AND LOOKBEHIND (ASSERTIONS) =========================================

// ASSERTIONS are ZERO-WIDTH — they check a condition but don't consume characters.
//
// TWO TYPES:
//   LOOKAHEAD  — check what FOLLOWS the current position
//     (?=pattern)   positive — must match
//     (?!pattern)   negative — must NOT match
//   LOOKBEHIND — check what PRECEDES the current position (ES2018+)
//     (?<=pattern)  positive — must match
//     (?<!pattern)  negative — must NOT match
//
// USES:
//   - PASSWORD VALIDATION (multiple conditions with lookaheads)
//   - "match X but only if followed by Y" / "not followed by Y"
//   - "match X but only if preceded by Y"
//   - Extract text without consuming surrounding characters
//   - Insert text at specific positions

//---------------- 7.1 Positive Lookahead (?=pattern) -----------------
// Match current position IF what follows matches pattern.
//
// DEMO:
// Match "a" only if followed by "b":
console.log(/a(?=b)/.exec("ab")) ;       // ["a"]
console.log(/a(?=b)/.exec("ac")) ;       // null (no "b" after)
//
// Match a number followed by "px":
console.log(/\d+(?=px)/.exec("100px 200em 300px")) ;   // ["100"]
// Only matches the FIRST number followed by px.
//
// With g flag, all matches:
console.log("100px 200em 300px".match(/\d+(?=px)/g)) ;   // ["100", "300"]
//
// DEMO — Password validation with multiple lookaheads:
const passwordRe2 = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/ ;
console.log(passwordRe2.test("Passw0rd!")) ;   // true
console.log(passwordRe2.test("password")) ;    // false (no uppercase/digit/special)
console.log(passwordRe2.test("PASSWORD1")) ;   // false (no lowercase/special)
// How it works:
//   (?=.*[a-z])     — somewhere ahead, there's a lowercase
//   (?=.*[A-Z])     — somewhere ahead, there's an uppercase
//   (?=.*\d)        — somewhere ahead, there's a digit
//   (?=.*[!@#$%^&*])— somewhere ahead, there's a special
//   .{8,}$          — the actual match (8+ of any char)
// Each lookahead checks a condition WITHOUT consuming characters.
// The actual match consumes the whole password.

//---------------- 7.2 Negative Lookahead (?!pattern) -----------------
// Match current position IF what follows does NOT match pattern.
//
// DEMO:
// Match "a" only if NOT followed by "b":
console.log(/a(?!b)/.exec("ac")) ;       // ["a"]
console.log(/a(?!b)/.exec("ab")) ;       // null (b follows "a")
//
// Match a number NOT followed by "px":
console.log(/\d+(?!px)/.exec("100em")) ;    // ["100"]
console.log(/\d+(?!px)/.exec("100px")) ;    // ["10"]  (matches "10" — "0" is followed by "px" — "0" fails, but "10" also — wait)
// Let me trace: "100px". /\d+(?!px)/ — greedy \d+ tries "100" first.
// "100" is followed by "px", so (?!px) fails. Backtrack to "10".
// "10" is followed by "0px" — not "px" (it's "0p"). So (?!px) succeeds.
// Result: ["10"]. Correct.
// To match "100" only if NOT followed by "px", use a different approach:
// Match number with negative lookbehind on what FOLLOWS — not possible directly.
// Instead: check manually, or use /\d+(?!\d*px)/ (whole number must not be followed
// by optional digits then px).
console.log(/\d+(?!\d*px)/.exec("100px 200em")) ;   // ["200"]? Let's see:
// "100": "100" followed by "px" -> fail; "10": "10" followed by "0px" -> no, (?!\d*px) means
// "not followed by (digits then px)". "10" followed by "0px" — 0 is digit, then px. So "0px" matches \d*px -> fail.
// Backtrack to "1": "1" followed by "00px" — 0,0 digits then px -> matches \d*px -> fail.
// Move to next position (index 1): "00px" — \d+ matches "00"; "00" followed by "px" -> fail; "0" followed by "0px" -> fail. Next.
// Index 2: "0px" — "0" followed by "px" -> fail. Next.
// Index 3: "px" — no digits. Next.
// Index 4: " " — no digits. Next.
// ... eventually "200em": "200" followed by "em" -> no digits then px -> succeed. ["200"].
// Then "20": "20" followed by "0em" -> "0em" doesn't match \d*px (0 is digit, em is not px) -> succeed.
// Actually greedy would prefer "200" first. Result: ["200"].
// OK — the trace suggests "200" matches.
console.log(/\d+(?!\d*px)/.exec("100px 200em")) ;   // ["200"]
//
// Match a word NOT followed by a digit:
console.log(/\b\w+\b(?!\d)/.exec("hello123 world")) ;
// "hello123" — \b\w+\b: matches "hello123"? "hello123" is all word chars, so one word "hello123".
// "hello123" followed by " " — not a digit -> (?!\d) succeeds.
// But wait: "hello123" itself contains digits at end. The (?!\d) checks AFTER the word.
// After "hello123", next char is " " — not a digit -> match succeeds.
// Hmm — but user might have wanted "word not ending in digit".
// If so: /\b\w+\b(?!\d)/ — this allows words ending in digits.
// For "word without trailing digit": /\b\w*[a-zA-Z]\b/ — ends with a letter.
// (Common gotcha — regex is literal.)

//---------------- 7.3 Positive Lookbehind (?<=pattern) -----------------
// Match current position IF what precedes matches pattern. (ES2018+)
//
// DEMO:
// Match a number preceded by "$":
console.log(/(?<=\$)\d+/.exec("$100")) ;     // ["100"]
console.log(/(?<=\$)\d+/.exec("100$")) ;     // null (no $ before)
//
// Match a word preceded by "hello ":
console.log(/(?<=hello )\w+/.exec("hello world")) ;   // ["world"]
//
// Match numbers preceded by either "$" or "€":
console.log(/(?<=\$|€)\d+/.exec("€50")) ;     // ["50"]
//
// Extract values preceded by a key:
const text = "name: Alice, age: 30" ;
console.log(/(?<=age: )\d+/.exec(text)) ;   // ["30"]

//---------------- 7.4 Negative Lookbehind (?<!pattern) -----------------
// Match current position IF what precedes does NOT match pattern. (ES2018+)
//
// DEMO:
// Match a number NOT preceded by "$":
console.log(/(?<!\$)\d+/.exec("100")) ;       // ["100"]
console.log(/(?<!\$)\d+/.exec("$100")) ;      // null
//
// Match a word NOT preceded by "un" (i.e., not a negation):
console.log(/(?<!un)\w+/.exec("happy")) ;     // ["happy"]
console.log(/(?<!un)\w+/.exec("unhappy")) ;   // ["unhappy"]? Wait:
// "unhappy": try to match \w+ at position 0. (?<!un) checks if "un" precedes position 0.
// At position 0, nothing precedes -> (?<!un) succeeds. \w+ matches "unhappy". Result: ["unhappy"].
// The lookbehind checks what's BEFORE the match START. At position 0, nothing is before.
// So "unhappy" matches fully. To exclude "un" prefixes, you'd need anchoring.
//
// Match a number not preceded by another number (find standalone numbers):
console.log(/\b(?<!\d)\d+\b/.exec("123 456")) ;   // ["123"]? Wait:
// "123 456": at position 0, \b (boundary), (?<!\d) — nothing before, so succeeds. \d+ matches "123".
// But we want BOTH numbers (with g flag).
console.log("123 456".match(/\b(?<!\d)\d+\b/g)) ;   // ["123", "456"]

//---------------- 7.5 Lookaround Usage Patterns -----------------
// COMMON PATTERNS:
//
// 1. ADD THOUSANDS SEPARATORS (lookahead):
"1234567".replace(/\B(?=(\d{3})+(?!\d))/g, ",") ;   // "1,234,567"
//
// 2. EXTRACT VALUE FROM "key: value":
"name: Alice".match(/(?<=name: ).+/) ;   // ["Alice"]
//
// 3. SPLIT WITHOUT CONSUMING THE DELIMITER:
"a1b2c3".split(/(?=\d)/) ;   // ["a", "1b", "2c", "3"]
//
// 4. FIND NON-OVERLAPPING PATTERNS:
"aaaa".match(/a(?=a)/g) ;   // ["a", "a", "a"] (overlapping lookahead finds each "a" that's followed by another)
//
// 5. MATCHES INSIDE QUOTES:
/'(?:[^'\\]|\\.)*'/.exec("'hello \\'world\\''") ;
//
// 6. EXTRACT NESTED GROUPS WITH LOOKAHEAD:
// Find all opening tags (not their contents):
"<div><p>text</p></div>".match(/(?<=<)\w+(?=>)/g) ;   // ["div", "p", "p", "div"]
// Wait: (?<=<) — preceded by <; \w+ — tag name; (?=>) — followed by >.
// Result: tags inside <...>. "div", "p", "p", "div".
//
// 7. VALIDATE PASSWORD (multiple lookaheads):
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test("Passw0rd") ;   // true
//
// 8. EXTRACT KEY-VALUE PAIRS:
"a=1&b=2".match(/(?<=\?|&)\w+=\w+/g) ;   // ["a=1", "b=2"]? No — need "?" before or "&"
"a=1&b=2".match(/[^&]+/g) ;   // ["a=1", "b=2"] (simpler)

//---------------- 7.6 Lookbehind Limitations -----------------
// JavaScript lookbehind has some restrictions:
//   - Pattern inside (?<=...) must be FIXED-WIDTH in some implementations
//   - JavaScript (V8) supports VARIABLE-WIDTH lookbehind (unlike PCRE)
//   - But performance can degrade for complex lookbehind
//   - Lookbehind can't contain unbounded quantifiers in some older engines
//
// In practice, lookbehind works well for most common patterns:
//   - Fixed chars: (?<=foo)
//   - Character classes: (?<=\d)
//   - Alternation: (?<=a|b)
//   - Quantifiers: (?<=\d+) — variable width, supported in V8
//   - Nested: (?<=(?:a|b)+) — supported but rare


//============= 8. GREEDY AND LAZY MATCHING =========================================

// QUANTIFIERS are GREEDY by default: they match AS MANY as possible.
// Adding `?` after a quantifier makes it LAZY: match AS FEW as possible.
//
// GREEDY:
//   *     0 or more (max)
//   +     1 or more (max)
//   ?     0 or 1 (prefers 1)
//   {n}   exactly n
//   {n,}  at least n (max)
//   {n,m} n to m (max)
//
// LAZY:
//   *?    0 or more (min)
//   +?    1 or more (min)
//   ??    0 or 1 (prefers 0)
//   {n,}? at least n (min)
//   {n,m}? n to m (min)
//
// HOW REGEX ENGINE EXECUTES:
//   1. Start at position 0
//   2. Try to match pattern
//   3. Greedy quantifier tries MAX first; if fails, backtracks
//   4. Lazy quantifier tries MIN first; if fails, tries more
//   5. If position 0 fails, try position 1
//   6. Repeat until match or end of string
//
// DEMO:
console.log(/a+/.exec("aaa")) ;        // ["aaa"]  greedy — max
console.log(/a+?/.exec("aaa")) ;       // ["a"]    lazy — min
console.log(/a*/.exec("aaa")) ;        // ["aaa"]  greedy
console.log(/a*?/.exec("aaa")) ;       // [""]     lazy — empty
console.log(/a?/.exec("aaa")) ;        // ["a"]    greedy — one if possible
console.log(/a??/.exec("aaa")) ;       // [""]     lazy — zero if possible
//
// DEMO — HTML TAG MATCHING:
// Greedy: /\<.*\>/ matches TOO MUCH (from first < to LAST >):
const html = "<p>hello</p><p>world</p>" ;
console.log(html.match(/<.*>/)[0]) ;     // "<p>hello</p><p>world</p>" (greedy)
// Lazy: /\<.*?\>/ matches ONE tag:
console.log(html.match(/<.*?>/)[0]) ;    // "<p>" (lazy)
// For all tags: /<.*?>/g:
console.log(html.match(/<.*?>/g)) ;      // ["<p>", "</p>", "<p>", "</p>"]
//
// DEMO — QUOTED STRINGS:
// Greedy: /".*"/ matches from first " to LAST ":
const quoted = 'a "one" b "two" c' ;
console.log(quoted.match(/".*"/)[0]) ;   // '"one" b "two"' (greedy — too much)
// Lazy: /".*?"/ matches each quoted string:
console.log(quoted.match(/".*?"/g)) ;    // ['"one"', '"two"']
//
// WHY LAZY IS OFTEN WHAT YOU WANT:
// For "match up to the next X", lazy is correct: `.*?X` matches up to the first X.
// For "match as much as possible", greedy is correct: `.*X` matches up to the last X.
//
// DEMO — Using lazy for non-greedy extraction:
const html2 = "<div>a</div><div>b</div>" ;
console.log(html2.match(/<div>.*?<\/div>/g)) ;   // ["<div>a</div>", "<div>b</div>"]
// Greedy would match both as one:
console.log(html2.match(/<div>.*<\/div>/)[0]) ;  // "<div>a</div><div>b</div>" (one big match)


//============= 9. REGEX METACHARACTERS REFERENCE =========================================

// METACHARACTERS have special meaning in regex:
//
// .         any char except newline (use s flag for newline)
// ^         start of string (or line with m flag); negation in [^...]
// $         end of string (or line with m flag)
// *         0 or more (greedy)
// +         1 or more (greedy)
// ?         0 or 1; lazy modifier after quantifier; group modifier
// {         start of quantifier {n}, {n,}, {n,m}
// }         end of quantifier
// (         start of group
// )         end of group
// [         start of character class
// ]         end of character class
// |         alternation (OR)
// \         escape character
//
// SHORTHAND CLASSES:
// \d        digit [0-9]
// \D        non-digit [^0-9]
// \w        word char [A-Za-z0-9_]
// \W        non-word char [^A-Za-z0-9_]
// \s        whitespace [ \t\n\r\f\v]
// \S        non-whitespace [^ \t\n\r\f\v]
// \b        word boundary (between \w and \W)
// \B        non-word boundary
// \0        null character
// \t        tab
// \n        newline
// \r        carriage return
// \f        form feed
// \v        vertical tab
// \xHH      char with hex code HH
// \uHHHH    char with Unicode code point HHHH
// \u{H...}  char with Unicode code point (with u flag)
// \cX       control character X
// \p{...}   Unicode property (with u or v flag)
// \P{...}   NOT Unicode property
//
// GROUP MODIFIERS:
// (...)         capturing group
// (?:...)       non-capturing group
// (?<name>...)  named capturing group
// (?=...)       positive lookahead
// (?!...)       negative lookahead
// (?<=...)      positive lookbehind
// (?<!...)      negative lookbehind
//
// FLAGS:
// g   global (all matches)
// i   ignore case
// m   multiline (^ and $ match line boundaries)
// s   dotAll (. matches newline)
// u   unicode (full code points, \p{...})
// y   sticky (match at lastIndex)
// d   hasIndices (exec returns match indices) — ES2022
// v   unicodeSets (Unicode set operations) — ES2024


//============= 10. REGEX BEST PRACTICES =========================================

//---------------- 10.1 Write Readable Regex -----------------
// USE NAMED GROUPS for clarity:
// BAD:  /(\d{4})-(\d{2})-(\d{2})/
// GOOD: /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/
//
// USE NON-CAPTURING GROUPS when you don't need the capture:
// BAD:  /(foo|bar)/
// GOOD: /(?:foo|bar)/
//
// USE RAW LITERALS for static patterns:
// BAD:  new RegExp("\\d+")
// GOOD: /\d+/
//
// ESCAPE USER INPUT when building dynamic patterns:
function escapeRegexSafe(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") ;
}
const userInput = "a+b*c" ;
const safeRe = new RegExp(escapeRegexSafe(userInput)) ;
// Without escape: new RegExp("a+b*c") — `+` and `*` are quantifiers, not literals!
//
// COMMENT complex regexes (use `x` flag in some languages; JS doesn't have it,
// but you can break long regexes into variables):
const dateRe3 = /^(\d{4})-(\d{2})-(\d{2})$/ ;   // YYYY-MM-DD

//---------------- 10.2 Avoid Catastrophic Backtracking (ReDoS) -----------------
// CATASTROPHIC BACKTRACKING occurs when a regex takes EXPONENTIAL time on
// non-matching input. Root cause: nested quantifiers like (a+)+ or (a*)*.
//
// EXAMPLE:
const bad = /^(a+)+$/ ;       // CATASTROPHIC on "aaaa...aab"
// For input "a" * 20 + "b", this takes ~2^20 steps (millions)
// For "a" * 30 + "b", this takes ~2^30 steps (billions)
// For "a" * 50 + "b", this takes ~2^50 steps (YEARS)
//
// AVOID:
//   - (a+)+       — nested quantifiers on same char
//   - (a|a)+      — ambiguous alternation
//   - (a*)*       — nested star
//   - ([a-zA-Z]+)+ — nested quantifiers
//
// FIX:
//   - Use non-capturing groups + exact limits: (a+){1,10} (bounded)
//   - Rewrite to avoid nesting: ^a+$ (same language, no nesting)
//   - Use atomic groups (not in JS — see PCRE)
//   - Validate input length before regex
//   - Use a non-backtracking regex engine (RE2 — not in JS, but libraries exist)
//
// DEMO — Both these match the same language, but the second is safe:
const badRe = /^(a+)+$/ ;    // exponential on non-matching input
const goodRe = /^a+$/ ;      // linear — same language (strings of a's)
//
// SECURITY IMPLICATION:
//   If a regex runs on USER INPUT, ReDoS attacks can exhaust CPU.
//   NEVER use unbounded user-controlled input with a backtracking regex.
//   Validate input first, cap length, and escape user input.

//---------------- 10.3 Use Anchors for Full-String Validation -----------------
// /^\d+$/   — entire string is digits
// /^foo/    — starts with foo
// /foo$/    — ends with foo
// /^\d+$/   — entire string is digits (both anchors)
//
// Without anchors, test() matches ANYWHERE in the string:
// /cat/.test("concatenate") === true (matches "cat" inside)
// /^cat$/.test("concatenate") === false (must be entire string)
//
// For VALIDATION (email, phone, zip), ALWAYS anchor with ^ and $.
// For SEARCH (find pattern anywhere), no anchors needed.

//---------------- 10.4 Use Character Classes Efficiently -----------------
// \d is simpler than [0-9]  — use \d
// \w is simpler than [a-zA-Z0-9_]  — use \w (for ASCII)
// \s is simpler than [ \t\n\r\f\v]  — use \s
// Use `[^...]` for negation instead of alternation: [^abc] vs (?!a|b|c)
//
// USE CHARACTER CLASSES for single-char alternation:
// BAD:  (a|e|i|o|u)
// GOOD: [aeiou]
//
// USE RANGES for consecutive chars:
// [a-z] is concise and fast
//
// AVOID REDUNDANT CLASSES:
// BAD:  [a-zA-Z0-9_\d]  (redundant — \w includes these)
// GOOD: \w
//
// ORDER RANGES CORRECTLY:
// [a-z] not [z-a] (error)
// [A-Za-z0-9] is standard
// [-a] or [a-] is literal hyphen

//---------------- 10.5 Use Non-Capturing Groups When Possible -----------------
// If you don't need the captured text, use `(?:...)`:
// Performance: slightly faster, cleaner result arrays.
//
// When to use capturing `(...)`:
//   - Backreferences: \1
//   - Replacement: $1
//   - Extracting parts: exec/match results
//   - Named groups: (?<name>...) 
//
// When to use non-capturing `(?:...)`:
//   - Grouping for quantifiers: (?:ab)+
//   - Grouping for alternation without needing the value: (?:cat|dog)
//   - Avoid clutter in result arrays

//---------------- 10.6 Test Your Regex -----------------
// Use test() for boolean, exec() for match info.
// Test edge cases:
//   - Empty string
//   - Only whitespace
//   - Very long string (ReDoS check)
//   - Unicode characters (emoji, accents, non-Latin)
//   - Special characters that need escaping (.*+?^${}()|[])
//
// DEMO — Test with edge cases:
function testRegex(re, cases) {
  for (const tc of cases) {
    console.log(re, "|", JSON.stringify(tc), "->", re.test(tc)) ;
  }
}
testRegex(/^\d+$/, ["", "0", "123", "abc", "12a", " 12"] ) ;
// All edge cases tested

//---------------- 10.7 Unicode Considerations -----------------
// JavaScript strings are UTF-16 — surrogate pairs for emoji and astral chars.
// `.` matches ONE UTF-16 code unit, not one code point (without u flag).
//
// DEMO — Without `u` flag, emoji is 2 code units:
console.log("😀".length) ;           // 2 (surrogate pair)
console.log(/./.test("😀")) ;         // true (matches 1 surrogate — actually matches first half)
// With `u` flag, each emoji is treated as one code point:
console.log(/./u.exec("😀")[0].length) ;   // 2 (the matched surrogate pair)
// `u` flag makes `.` match one full code point.
//
// UNICODE PROPERTY ESCAPES (need u or v flag):
//   \p{L}        letters
//   \p{Lu}       uppercase letters
//   \p{Ll}       lowercase letters
//   \p{N}        numbers
//   \p{P}        punctuation
//   \p{S}        symbols
//   \p{Emoji}    emoji
//   \p{Script=Greek}  Greek script
//   \p{ASCII}    ASCII chars (0-127)
//   \P{...}      negated property
//
// DEMO:
console.log(/\p{L}/u.test("héllo")) ;     // true (é is a letter)
console.log(/\p{Emoji}/u.test("😀")) ;    // true
console.log(/\p{Script=Greek}/u.test("α")) ;   // true

//---------------- 10.8 Use String Methods Appropriately -----------------
// Not all string operations need regex. Some are simpler/faster without:
//
// USE indexOf/includes for SIMPLE SEARCHES:
//   str.includes("substring")  — no regex needed
//   str.indexOf("substring")   — fast
//
// USE regex for PATTERNS:
//   str.match(/\d+/)            — need pattern matching
//   str.replace(/cat/g, "dog")  — pattern replacement
//
// USE trim() instead of regex for trimming:
//   "  hello  ".trim()          — faster and clearer
//   "  hello  ".replace(/^\s+|\s+$/g, "")  — redundant
//
// USE split() with a string for simple splits:
//   "a,b,c".split(",")          — faster
//   "a,b,c".split(/,/)          — overkill
//
// USE regex for complex splits:
//   "a1b2c3".split(/\d/)        — split on digits
//   "a, b; c".split(/[,;]\s*/)  — split on delimiters with optional space

//---------------- 10.9 Performance Considerations -----------------
// 1. REGEX COMPILATION: literal regexes are compiled ONCE (cached by engine).
//    `new RegExp(...)` inside a loop compiles on every iteration — move outside.
//
// 2. AVOID CATASTROPHIC BACKTRACKING (Section 10.2).
//
// 3. SIMPLER IS FASTER: simple patterns are faster than complex ones.
//
// 4. USE `g` FLAG WITH `match` for all matches (not repeated exec).
//
// 5. FOR LARGE STRINGS, consider:
//    - Non-backtracking regex engine (RE2 — not in JS, but librarires)
//    - String manipulation (split, indexOf) for simple cases
//    - Streaming approach (process in chunks)
//
// 6. AVOID UNNECESSARY CAPTURES: use (?:...) when you don't need groups.
//
// 7. TEST PERFORMANCE: benchmark with realistic inputs (especially large/long).

//---------------- 10.10 Regex with Methods — Quick Reference -----------------
// re.test(str)              — boolean: does str contain a match?
// re.exec(str)              — array: full match, groups, index, input; or null
// str.match(re)             — array: (g: all matches; no g: first match + groups)
// str.matchAll(re)          — iterator of all matches (needs g flag)
// str.replace(re, repl)     — string: replace (g: all; no g: first)
// str.replaceAll(re, repl)  — string: replace all (needs g flag if regex)
// str.search(re)            — number: index of first match or -1
// str.split(re, limit)      — array: split on regex (limit optional)
//
// SPECIAL REPLACEMENTS:
//   $&      matched text
//   $`      text before match
//   $'      text after match
//   $n      group n
//   $<name> named group
//   $$      literal "$"
//
// GROUP ACCESS IN RESULTS:
//   m[0]        — full match
//   m[1]        — group 1
//   m[2]        — group 2
//   m.index     — match position
//   m.input     — original string
//   m.groups    — { name: value } for named groups (ES2018)
//   m.indices   — [[start, end], ...] for match and groups (ES2022, `d` flag)


//============= 11. REGEX PITFALLS AND GOTCHAS =========================================

// 1.  GREEDY BY DEFAULT: `*` and `+` match as much as possible; use `*?`/`+?` for lazy
// 2.  CATASTROPHIC BACKTRACKING: nested quantifiers `(a+)+` can take exponential time
//     -> test with long non-matching input
// 3.  NOT ESCAPING USER INPUT: `new RegExp(userInput)` allows regex injection
//     -> use escapeRegex() before building RegExp from user data
// 4.  METACHARACTERS IN `.`: `.` matches any char EXCEPT newline (unless s flag)
// 5.  `^` AND `$` INSIDE CHARACTER CLASS: `[^abc]` means negation, not anchor
// 6.  `-` IN CHARACTER CLASS: `[a-z]` is a range; `[-a]` or `[a-]` is literal hyphen
// 7.  `]` IN CHARACTER CLASS: must be escaped `[\]]` or placed first `[]a]`
// 8.  `\d` IS ASCII DIGITS ONLY: `\d` matches [0-9], not Unicode digits
//     -> use `\p{N}` with `u` flag for Unicode numbers
// 9.  `\w` IS ASCII WORD CHARS: `\w` = [A-Za-z0-9_], not Unicode letters
//     -> use `\p{L}\p{N}_` with `u` flag for Unicode word chars
// 10. `\b` IS ASCII WORD BOUNDARY: `\b` uses `\w` semantics (ASCII)
//     -> `\b` may not match as expected for Unicode strings
// 11. `g` FLAG IS STATEFUL: `re.test()` / `re.exec()` advance `lastIndex`; reuse
//     a global regex on different strings and you get WRONG results
//     -> reset `re.lastIndex = 0` or use match/matchAll/without g
// 12. `g` FLAG WITH `match()`: returns array of ALL match STRINGS (no groups, no index)
//     -> use matchAll() to get groups and indices
// 13. `matchAll` REQUIRES `g` FLAG: throws TypeError without it
// 14. `replaceAll` REQUIRES `g` FLAG: throws TypeError for regex without g
//     (a string argument is implicitly global)
// 15. `$&` IN REPLACEMENT: `$&` is the whole match; `$1` is group 1; `$$` is `$`
// 16. BACKREFERENCES IN REPLACEMENT: `$1` refers to group 1; use `$<name>` for named
// 17. `$` AT END MATCHES BEFORE TRAILING NEWLINE: `abc$` matches "abc\n"
//     (because `$` matches before a final \n) — this is a subtle gotcha!
// 18. `m` FLAG CHANGES `^`/`$`: multiline mode makes them match line boundaries
// 19. `s` FLAG CHANGES `.`: dotAll makes `.` match newline
// 20. `u` FLAG FOR EMOJI: without `u`, `.` matches HALF an emoji; with `u`, full emoji
// 21. `y` FLAG IS STICKY: match must start at `lastIndex`; doesn't search forward
// 22. LOOKBEHIND REQUIRES ES2018+: older browsers may not support it
// 23. LOOKBEHIND CAN BE SLOW: variable-width lookbehind is expensive in V8
// 24. NO RECURSIVE REGEX IN JS: cannot match balanced parentheses of arbitrary depth
//     -> use a parser or iterative approach
// 25. NO POSSESSIVE QUANTIFIERS: `a*+`, `a++`, `a?+` — not supported in JS
//     -> use lazy with careful patterns instead
// 26. NO ATOMIC GROUPS: `(?>...)` — not supported in JS
// 27. NO CONDITIONAL GROUPS: `(?(1)yes|no)` — not supported in JS
// 28. NAMED GROUPS: ES2018+; older environments need fallback
// 29. `lastIndex` ON REGEX: `re.lastIndex = 0` to reset; `re.test()` doesn't reset
// 30. `String.match()` WITH G: no `index` property, no groups
//     -> use `String.matchAll()` or loop `exec()`
// 31. REGEX OBJECT IS STATEFUL: shared regex with `g` flag across functions can
//     cause bugs — reset lastIndex or create new regexes
// 32. EMPTY MATCHES: `/(a*)/` matches empty string at every position — be careful
//     -> use `matchAll` with loop that advances lastIndex
// 33. `[]` IS EMPTY CLASS: matches nothing; `[^]` is an error (empty negation)
// 34. `[^]` IS NOT "ANY CHAR": it's a syntax error in JS (though some engines allow
//     it to mean "any char" like `[\s\S]`)
// 35. `[\s\S]` MATCHES ANY CHAR (including newline) — common workaround for `.` with newline
// 36. `\0` IS NULL: not a backreference (use `\1`, not `\01`, for group 1)
// 37. BACKREFERENCES: `\1` through `\9`; `\10` is `\1` followed by `0`, not group 10
// 38. MULTIPLE BACKREFERENCES: `\1` and `\2` must be USED, not just captured
// 39. CASE-INSENSITIVE FLAG: `i` affects letters (A-Z, a-z) but not other chars
// 40. `new RegExp(pattern)` AND SPECIAL CHARS: `\\` needed for backslash;
//     `new RegExp("\\d")` = /\d/; `new RegExp("\d")` = /d/ (no backslash)
// 41. STRING LITERAL ESCAPING: `"\d"` is just "d" (backslash dropped); use `"\\d"` or `/\d/`
// 42. `String.raw` TAG: `String.raw`\d+`` gives `\d+` (backslashes preserved) —
//     useful for building regexes from templates
// 43. TESTING EMAIL WITH REGEX: RFC 5322 is complex — regex can't validate all cases
//     -> use a library or simple pattern with documented limitations
// 44. TESTING URLS: URLs are complex — use `URL` constructor for parsing
// 45. TESTING DATES: use Date parsing or libraries; regex only checks format
// 46. `split` WITH CAPTURE GROUPS: captured groups are INCLUDED in result array
//     "a1b".split(/(\d)/) === ["a", "1", "b"] — not ["a", "b"]
// 47. `split` WITH EMPTY REGEX: `"abc".split(//)` splits into chars, but behavior varies
//     -> prefer `"abc".split("")` or `Array.from("abc")`
// 48. `replace` WITH `$` IN STRING: `"abc".replace(/b/, "$")` — `$` is literal unless
//     followed by special char ($&, $1, $$, etc.)
// 49. `replace` REPLACEMENT FUNCTION: `str.replace(/x/g, (match, g1, offset, str) => ...)`
//     — arguments are (match, group1, ..., offset, string, namedGroups)
// 50. `lastIndex` NOT UPDATED BY `String.match(g)`: `match(g)` doesn't expose or use
//     lastIndex — it always scans from 0
// 51. `exec()` WITH `g` FLAG: must call repeatedly until null; each call advances lastIndex
// 52. REGEX LITERALS ARE SHARED: `/abc/` literal creates ONE RegExp per evaluation
//     — but with `g` flag, lastIndex persists across uses in the same scope
// 53. `with` STATEMENT: never use; also disables regex optimizations in some engines
// 54. `eval` AND REGEX: avoid eval (security); if needed, use `new RegExp` with escaped input
// 55. UNICODE SURROGATE PAIRS: without `u` flag, `[😀]` matches half an emoji
//     -> use `u` flag or `\u{1F600}`
// 56. `\p{...}` REQUIRES `u` OR `v` FLAG: without it, `\p` is `p` (literal)
// 57. `v` FLAG (ES2024): supersedes `u`, adds set operations in character classes
//     — NOT widely supported yet, use `u` for now
// 58. `d` FLAG (ES2022): adds `indices` to exec() results — for match positions
//     — NOT widely supported in older environments
// 59. REGEX PERFORMANCE: test with realistic inputs before production; backtests
//     can hide performance issues
// 60. `new RegExp` VS LITERAL: literal is faster (compiled once); constructor is
//     for dynamic patterns. Don't use `new RegExp` for fixed patterns.
// 61. THE `i` FLAG AND TURKISH "İ": case-insensitivity varies by locale for some
//     characters (Turkish İ/i) — rarely relevant, but a known edge case
// 62. `\B` IN CHARACTER CLASS: `\B` is NOT a valid class escape; only works outside
//     — `[\B]` is a syntax error or `B` literally
// 63. QUANTIFIER ON `^` OR `$`: `^+` is a syntax error — can't quantify anchors
// 64. QUANTIFIER ON LOOKAROUND: `(?=a)+` — valid but rarely useful; quantifies the
//     assertion (usually zero-width — repetitions are no-ops)
// 65. REGEX TO MATCH PASSWORD: regex can't encode arbitrary rules (e.g., no dictionary
//     words, no sequential chars) — combine regex with custom logic
// 66. TESTING FOR "PASSWORD NOT IN BREACH LIST": regex can't do this — need a
//     database/set of passwords
// 67. TESTING FOR "VALID JSON": regex can't validate JSON (nesting, escapes) —
//     use JSON.parse()
// 68. TESTING FOR "VALID HTML/XML": regex can't validate HTML — use a parser
// 69. TESTING FOR "BALANCED PARENTHESES": regex can't match arbitrary-depth nesting
//     — use a stack or parser
// 70. TESTING FOR "PRIME NUMBER": regex can't test primality (it's not a regular
//     language) — use math
// 71. TESTING FOR "PALINDROME": regex can't match arbitrary-length palindromes —
//     use reverse-and-compare
// 72. TESTING FOR "SAME NUMBER OF a'S AND b'S": regex can't count (not regular) —
//     use a parser
// 73. TESTING FOR "ANY NUMBER OF a'S FOLLOWED BY SAME NUMBER OF b'S": not regular —
//     use a parser
// 74. REGEX MATCHING LINE BREAKS: `\r\n` vs `\n` — patterns with `^`/`$` and `m` flag
//     handle both, but be aware of platform differences
// 75. BIG STRINGS: regex on very large strings (MB) can be slow — consider
//     streaming or indexed search (e.g., `indexOf` for literal substring)
// 76. REGEX AND INTL: sorting with locale, case folding differ — regex doesn't
//     use locale for `i` flag by default (uses Unicode simple case folding)
// 77. `unicode` VS `unicodeSets`: `u` flag doesn't allow set operations in classes
//     (e.g., `[a-z--aeiou]`); `v` flag does — but `v` is ES2024, limited support
// 78. `$` AND `\n` AT END: `"abc\n".match(/abc$/)` matches (because `$` matches
//     before final newline) — use `\z` (not in JS — use `(?![\s\S])` for true end)
//     Actually, JS doesn't have `\z`; to match true end-of-string without trailing newline,
//     use `/abc$(?![\s\S])/` — but this is subtle. In practice, use `/^abc$/` for
//     full-string match (doesn't include trailing \n in a way that surprises).
// 79. `$` WITHOUT `m` FLAG: matches end of string OR before a final `\n` — this is
//     rarely what you want for "full string" — use `\z` (not in JS) or `(?![\s\S])`
//     — Actually, for `^...$` with a single line, the trailing \n usually doesn't
//     cause issues; test carefully.
// 80. `new RegExp` WITH `flags` AS SECOND ARG: `new RegExp("abc", "gi")` — flags as
//     string; `new RegExp("abc", "GI")` throws (flags must be lowercase)
// 81. `re.flags`: returns flags in canonical order (dgimsuvy), not original order
// 82. `re.source`: the pattern string (without slashes)
// 83. `re.toString()`: `/pattern/flags`
// 84. `re.compile(pattern, flags)`: mutates existing regex (rarely used)
// 85. `Symbol.match`, `Symbol.replace`, `Symbol.search`, `Symbol.split` — custom
//     regex behavior via these symbols (advanced)
// 86. `RegExp.prototype[Symbol.matchAll]` — iterator protocol
// 87. `re.exec()` ON NON-STRING: coerces to string (via String()); `exec(null)` is
//     `exec("null")` — surprising
// 88. `re.test()` ON NON-STRING: same coercion
// 89. `str.match(re)` WITH NON-REGEX: coerces to `new RegExp(str)`
// 90. REGEX OBJECT AS KEY IN MAPS/SETS: two regexes with same pattern are DIFFERENT
//     objects — can't use as deduplication keys directly
// 91. `Object.prototype.toString.call(re)`: "[object RegExp]" — for type checking
// 92. `re instanceof RegExp`: true for all RegExp instances
// 93. CROSS-REALM: regexes from different iframes are not `instanceof` RegExp — use
//     duck typing or `Object.prototype.toString`
// 94. `RegExp` CONSTRUCTOR CAN BE SUBCLASSED: `class MyRegex extends RegExp` —
//     advanced, rarely needed
// 95. `lastIndex` ON NON-GLOBAL REGEX: ignored by `exec`/`test` — only g and y use it
// 96. `y` FLAG AND `lastIndex`: sticky only matches at `lastIndex`, doesn't search
// 97. `g` FLAG WITH `replace`: replaces ALL matches; `exec` returns one at a time
// 98. `g` FLAG WITH `split`: split ignores `g` — always splits on all occurrences
// 99. `g` FLAG WITH `search`: ignored — `search` always finds first match
// 100. REGEX AND `$` AT END WITH `s` FLAG: `s` (dotAll) doesn't affect `$` semantics


//============= 12. QUICK REFERENCE: REGEX IN JAVASCRIPT =========================================

// CHARACTERS:
//   .        any char (except newline without s flag)
//   ^        start of string (or line with m)
//   $        end of string (or line with m)
//   \d \D    digit / non-digit
//   \w \W    word / non-word
//   \s \S    whitespace / non-whitespace
//   \b \B    word boundary / non-boundary
//   \0       null char
//   \t \n \r \f \v   tab, newline, carriage return, form feed, vertical tab
//   \xHH     hex char
//   \uHHHH   Unicode char (u flag optional for BMP)
//   \u{H...} Unicode code point (u flag required)
//   \p{...}  Unicode property (u or v flag)
//   \P{...}  negated Unicode property
//
// QUANTIFIERS:
//   *        0 or more (greedy)
//   +        1 or more (greedy)
//   ?        0 or 1 (greedy)
//   {n}      exactly n
//   {n,}     n or more
//   {n,m}    n to m
//   *? +? ?? {n,}? {n,m}?   lazy versions
//
// GROUPS:
//   (...)            capturing group
//   (?:...)          non-capturing group
//   (?<name>...)     named capturing group (ES2018)
//   (?=...)          positive lookahead
//   (?!...)          negative lookahead
//   (?<=...)         positive lookbehind (ES2018)
//   (?<!...)         negative lookbehind (ES2018)
//   \1 \2 ...        backreferences to groups
//   \k<name>         backreference to named group
//
// CHARACTER CLASSES:
//   [abc]            a, b, or c
//   [a-z]            a to z
//   [^abc]           not a, b, or c
//   [\d\s]           digit or whitespace
//   [a-z0-9_]        word chars (same as \w)
//
// FLAGS:
//   g   global (all matches; stateful lastIndex)
//   i   ignore case
//   m   multiline (^ and $ match line boundaries)
//   s   dotAll (. matches newline) — ES2018
//   u   unicode (full code points; \p{...}) — ES2015
//   y   sticky (match at lastIndex)
//   d   hasIndices (exec returns match indices) — ES2022
//   v   unicodeSets (Unicode set operations) — ES2024
//
// METHODS:
//   re.test(str)          boolean — does str contain a match?
//   re.exec(str)          array — [match, group1, ...] with .index, .input, .groups; or null
//   str.match(re)         array — all matches (with g) or first match + groups (no g)
//   str.matchAll(re)      iterator — all matches + groups (requires g)
//   str.replace(re, repl) string — replace matches (with g: all; no g: first)
//   str.replaceAll(re, repl) string — replace all (requires g for regex) — ES2021
//   str.search(re)        number — index of first match or -1
//   str.split(re, limit)  array — split on regex (limit optional)
//
// REPLACEMENT PATTERNS:
//   $$      literal $
//   $&      matched substring
//   $`      text before match
//   $'      text after match
//   $n      group n (n = 1..99)
//   $<name> named group
//
// COMMON PATTERNS:
//   Email:        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//   URL:          /^https?:\/\/[^\s/$.?#].[^\s]*$/
//   Phone (US):   /^(\+1\s?)?(\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}$/
//   Hex color:    /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/
//   UUID:         /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
//   Date:         /^\d{4}-\d{2}-\d{2}$/
//   Time:         /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/
//   ZIP (US):     /^\d{5}(-\d{4})?$/
//   Password:     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/
//   Integer:      /^-?\d+$/
//   Float:        /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/
//   IPv4:         /^((25[0-5]|2[0-4]\d|[01]?\d?\d)\.){3}(25[0-5]|2[0-4]\d|[01]?\d?\d)$/
//   Numbers in text: /\d+/g
//   Words in text:   /\w+/g
//   Hashtags:     /#\w+/g
//   Mentions:     /@\w+/g
//
// COMMON IDIOMS:
//   Remove whitespace:       str.replace(/\s+/g, "")
//   Collapse whitespace:     str.replace(/\s+/g, " ")
//   Trim:                    str.trim()  (or str.replace(/^\s+|\s+$/g, ""))
//   Capitalize words:        str.replace(/\b\w/g, c => c.toUpperCase())
//   camelCase -> snake_case: str.replace(/([A-Z])/g, "_$1").toLowerCase()
//   snake_case -> camelCase: str.replace(/_(\w)/g, (_, c) => c.toUpperCase())
//   Remove non-alphanum:     str.replace(/[^a-z0-9]/gi, "")
//   Reverse string:          str.split("").reverse().join("")
//   All numbers:             str.match(/\d+/g)
//   All URLs:                str.match(/https?:\/\/[^\s]+/g)
//   Thousands separator:     str.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
//   Remove HTML tags:        str.replace(/<[^>]*>/g, "")
//   Escape for RegExp:       str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
//
// PERFORMANCE RULES:
//   - Literal /pattern/ over new RegExp() for static patterns
//   - Avoid nested quantifiers (ReDoS) — test with long non-matching input
//   - Use non-capturing groups (?:...) when you don't need the capture
//   - Use character classes [aeiou] instead of (a|e|i|o|u)
//   - Anchor with ^ and $ for full-string validation
//   - Reset lastIndex on global regexes between uses
//   - matchAll() requires g flag; returns iterator (convert with [...result])
//   - match(g) gives all matches without groups; matchAll(g) gives groups
//   - exec() with g flag maintains lastIndex — call until null
//   - $ in replacement is special — use $$ for literal $
//   - No recursive regex, no possessive quantifiers, no atomic groups
//   - Lookbehind requires ES2018+ (supported in all modern browsers and Node 8.10+)
//   - Unicode: use u flag for proper emoji/surrogate handling
//   - ReDoS is a real security issue — validate/limit user input