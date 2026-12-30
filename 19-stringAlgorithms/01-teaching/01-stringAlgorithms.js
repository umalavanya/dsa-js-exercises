//----------------------------------------------------------------------------------------------
//-------------------------- String Algorithms in JavaScript -----------------------------------
//----------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------

//============= 1. WHAT ARE STRING ALGORITHMS =========================================

// STRING ALGORITHMS are algorithms that operate on strings (sequences of characters)
// as the primary data type. They fall into several broad categories:
//
//   - STRING MATCHING:       find a pattern within a text (the focus of this file)
//   - STRING SORTING:        sort strings lexicographically (radix sort, MSD/LSD)
//   - STRING SEARCHING:      data structures for storing/retrieving strings (tries, BSTs)
//   - STRING PROCESSING:     compression (Huffman, LZW), parsing (regex, grammars),
//                            transformation (reversal, anagram check, edit distance)
//   - STRING HASHING:        map strings to integers (rolling hash, polynomial hash)
//   - SEQUENCE ALIGNMENT:    LCS, edit distance, DNA alignment (bioinformatics)
//   - SUFFIX STRUCTURES:     suffix trees, suffix arrays, suffix automata
//
// FORMAL DEFINITION OF STRING MATCHING:
//   Given a TEXT of length n and a PATTERN of length m (m <= n),
//   find all positions i in [0, n-m] such that text[i..i+m-1] === pattern.
//
// STRING MATCHING IS EVERYWHERE:
//   - Ctrl+F / grep / search engines
//   - DNA/protein sequence analysis
//   - Intrusion detection (Snort signatures)
//   - Spam filters, antivirus signatures
//   - Compilers (lexing identifiers and keywords)
//   - Text editors (syntax highlighting, find/replace)
//   - Plagiarism detection
//   - Spell checkers
//   - Network packet inspection (DPI)
//
// KEY CHALLENGE:
//   Naive matching is O(nm) — for n = 1,000,000 and m = 1,000, that's 10^9 operations.
//   Efficient algorithms (KMP, Boyer-Moore, Rabin-Karp, Aho-Corasick) bring this
//   down to O(n + m) or O(n/m) — orders of magnitude faster.
//
// TWO FUNDAMENTAL APPROACHES:
//   1. PREPROCESS THE PATTERN: KMP, Boyer-Moore, Aho-Corasick
//      — Build a failure function / automaton / bad-character table from the pattern.
//      — Then scan the text in O(n).
//   2. PREPROCESS THE TEXT: suffix trees, suffix arrays, suffix automata
//      — Build an index of the text once (O(n) or O(n log n)).
//      — Then answer each pattern query in O(m) or O(m log n).
//
// TRADE-OFF:
//   - Single pattern, single text:   preprocess pattern (KMP, Boyer-Moore)
//   - Single pattern, many texts:    preprocess pattern (build automaton once)
//   - Many patterns, single text:    Aho-Corasick (preprocess all patterns)
//   - Many pattern queries on same text: suffix tree/array (preprocess text once)


//============= 2. WHY ARE STRING MATCHING ALGORITHMS NECESSARY =========================================

// NAIVE STRING MATCHING IS O(nm) — CATASTROPHIC FOR LARGE INPUTS:
//   - Text: 1 GB file (n = 10^9), pattern: 1000 chars (m = 10^3) -> 10^12 ops
//   - Even for moderate sizes, nm can be billions of operations
//   - Adversarial patterns like "aaaa...ab" in "aaaa...a" trigger the worst case
//
// APPLICATIONS REQUIRING FAST STRING MATCHING:
//   1.  SEARCH ENGINES         — match query terms against billions of documents
//   2.  TEXT EDITORS           — Ctrl+F, find/replace, syntax highlighting
//   3.  BIOINFORMATICS         — match DNA/protein patterns in genomes (billions of bases)
//   4.  NETWORK SECURITY       — intrusion detection, packet inspection (Snort)
//   5.  ANTIVIRUS / SPAM       — signature matching against known malware/spam
//   6.  COMPILERS              — lexing keywords, identifiers, regex
//   7.  DATABASES              — LIKE queries, full-text search
//   8.  PLAGIARISM DETECTION   — find copied passages across documents
//   9.  SPELL CHECKERS         — suggest corrections via pattern matching
//   10. VERSION CONTROL        — diff algorithms (LCS-based)
//   11. LOG ANALYSIS           — grep huge log files for error patterns
//   12. DNA SEQUENCING         — align reads to reference genomes
//   13. DATA COMPRESSION       — LZ77/LZ78 (match repeated substrings)
//   14. NATURAL LANGUAGE       — tokenization, stemming, pattern extraction
//   15. COMPUTER SECURITY      — password cracking, rainbow tables
//
// REAL-WORLD EXAMPLES:
//   - grep on a 10 GB log file: KMP/BM makes it seconds instead of hours
//   - Google search: inverted index + ranking over billions of pages
//   - Snort IDS: Aho-Corasick matches thousands of attack signatures in one pass
//   - DNA alignment: suffix arrays/trees match patterns in O(m) after preprocessing
//   - Editor find/replace: Boyer-Moore is the practical default (sublinear average)
//
// KEY INSIGHT:
//   The naive algorithm re-examines characters it has already seen — O(nm).
//   KMP/Rabin-Karp/Z algorithm avoid re-examination — O(n+m).
//   Boyer-Moore skips characters — O(n/m) best case (sublinear!).
//   Aho-Corasick matches MANY patterns in one pass — O(n + m_total + z).


//============= 3. CLASSIFICATION OF STRING MATCHING ALGORITHMS =========================================

//---------------- 3.1 By Preprocessing Target -----------------
// PREPROCESS PATTERN:
//   - KMP (Longest Prefix Suffix / failure function)     — O(n+m)
//   - Boyer-Moore (bad character + good suffix)          — O(n/m) best, O(nm) worst
//   - Rabin-Karp (rolling hash)                          — O(n+m) avg, O(nm) worst
//   - Z-algorithm (Z-array)                              — O(n+m)
//   - Finite automaton (DFA)                             — O(n) scan, O(m*|Σ|) build
//
// PREPROCESS TEXT:
//   - Suffix tree                                        — O(n) build, O(m) query
//   - Suffix array                                       — O(n log n) build, O(m log n) query
//   - Suffix automaton                                   — O(n) build, O(m) query
//   - Inverted index (for many documents)                — O(total) build, O(1) lookup
//
// PREPROCESS NEITHER (streaming):
//   - Naive / brute force                                — O(nm), O(1) space
//   - Online KMP (compute LPS on the fly?)               — not standard, but possible
//
//---------------- 3.2 By Number of Patterns -----------------
// SINGLE PATTERN:    naive, KMP, Boyer-Moore, Rabin-Karp, Z-algorithm, DFA
// MULTIPLE PATTERNS: Aho-Corasick (trie + failure links), Wu-Manber, Commentz-Walter
//
//---------------- 3.3 By Determinism -----------------
// DETERMINISTIC:     naive, KMP, Boyer-Moore, Z-algorithm, DFA, Aho-Corasick
// PROBABILISTIC:     Rabin-Karp (hash collision -> verify; or Monte Carlo variant)
//                    Bloom-filter-based approximate matching
//
//---------------- 3.4 By Guarantee -----------------
// WORST-CASE LINEAR:     KMP, Z-algorithm, DFA, Aho-Corasick
// WORST-CASE QUADRATIC:  naive, Rabin-Karp (adversarial), Boyer-Moore (rare)
// SUBLINEAR AVERAGE:     Boyer-Moore (O(n/m) best), Commentz-Walter
//
//---------------- 3.5 By Approach -----------------
// CHARACTER-BY-CHARACTER:    naive, KMP
// HASH-BASED:                Rabin-Karp (rolling hash)
// AUTOMATON-BASED:           KMP (failure automaton), DFA, Aho-Corasick
// HEURISTIC SKIPPING:        Boyer-Moore (bad character + good suffix), Sunday
// SUFFIX-BASED:              suffix tree, suffix array, suffix automaton
// DIVIDE-AND-CONQUER:        Z-algorithm (on pattern + $ + text)
//
//---------------- 3.6 Summary Table of String Matching Algorithms -----------------
// ALGORITHM          | PREPROCESS | SEARCH (avg) | SEARCH (worst) | SPACE    | NOTES
// -------------------|------------|--------------|----------------|----------|-----------------------
// Naive / brute      | O(1)       | O(nm)        | O(nm)          | O(1)     | simplest; worst-case O(nm)
// KMP                | O(m)       | O(n)         | O(n)           | O(m)     | guaranteed O(n+m)
// Z-algorithm        | O(m)       | O(n)         | O(n)           | O(m+n)   | pattern + $ + text
// Rabin-Karp         | O(m)       | O(n+m)       | O(nm)          | O(1)     | rolling hash; verify matches
// Boyer-Moore        | O(m+|Σ|)   | O(n/m)       | O(nm)          | O(m+|Σ|) | fastest in practice
// Boyer-Moore-Horspool| O(m+|Σ|)  | O(n)         | O(nm)          | O(m+|Σ|) | simpler BM variant
// DFA (automaton)    | O(m|Σ|)    | O(n)         | O(n)           | O(m|Σ|)  | guaranteed O(n); build cost
// Aho-Corasick       | O(m_total) | O(n+z)       | O(n+z)         | O(m_total)| MULTIPLE patterns
// Suffix tree        | O(n)       | O(m)         | O(m)           | O(n)     | preprocess text; query O(m)
// Suffix array       | O(n log n) | O(m log n)   | O(m log n)     | O(n)     | simpler than suffix tree
// Suffix automaton   | O(n)       | O(m)         | O(m)           | O(n)     | smallest automaton
//
// KEY OBSERVATIONS:
// - Naive is O(nm) — catastrophic for adversarial input ("aaaa...ab" in "aaaa...a")
// - KMP guarantees O(n+m) — the classic linear-time algorithm
// - Boyer-Moore is FASTEST in practice (skips characters) — used by grep, editors
// - Rabin-Karp shines for MULTIPLE patterns and 2D matching (rolling hash)
// - Aho-Corasick is THE algorithm for many patterns (Snort, spam filters, lexers)
// - Suffix trees/arrays preprocess the TEXT once — best for many queries on same text
// - Suffix automaton is more space-efficient than suffix tree for the same queries
// - DFA gives O(n) scan with no failure transitions — but O(m|Σ|) build cost
// - In JavaScript, String.indexOf is optimized (naive with tricks) but NOT guaranteed O(n+m)
//   — for guaranteed linear time or adversarial input, implement KMP or use a library
//
//---------------- 3.7 Which String Matching Algorithm to Use? -----------------
// - Default in JS:            String.indexOf / includes (fast in practice, not worst-case)
// - Guaranteed O(n+m):        KMP
// - Fastest in practice:      Boyer-Moore (bad character + good suffix)
// - Multiple patterns:        Aho-Corasick
// - Many queries on same text: suffix tree / suffix array / suffix automaton
// - Rolling hash / 2D match:  Rabin-Karp
// - Streaming / online:       KMP (state can be carried across chunks)
// - Embedded / low memory:    KMP (O(m) space) or Z-algorithm
// - Adversarial input:        KMP / Z / DFA (guaranteed linear)
// - Need all occurrences:     KMP / Z / suffix array (with binary search)
// - Need longest common prefix: Z-algorithm / suffix array + LCP array
// - Need to find pattern in a trie: Aho-Corasick
// - DNA / protein sequences:  suffix array / suffix tree (bioinformatics standard)


//============= 4. STRING MATCHING — BRUTE FORCE METHOD =========================================

// The NAIVE (BRUTE FORCE) algorithm tries every starting position in the text and
// compares the pattern character by character.
//
// Time:  O((n - m + 1) * m) = O(nm) worst
//        O(n) best (first character mismatches everywhere)
// Space: O(1) — no preprocessing
//
// WHY IT'S O(nm) WORST:
//   Text = "aaaaaaaaab", Pattern = "aaab"
//   At each position i, we match 3 characters then fail on the 4th.
//   We restart from i+1 and re-match the SAME 3 characters.
//   Total: (n - m + 1) * m ≈ nm comparisons.
//
// WHY IT'S OFTEN FINE IN PRACTICE:
//   - Random text: the first character usually mismatches — O(n) average
//   - Small patterns: constant factor is tiny (no preprocessing)
//   - Modern CPUs: branch prediction and cache make it very fast
//   - JavaScript's String.indexOf uses optimized naive variants for short patterns
//
// PRACTICAL: fine for short patterns / random text; catastrophic for adversarial input.

function naiveStringSearch(text, pattern) {
  const n = text.length ;
  const m = pattern.length ;
  if (m === 0) return [0] ;
  if (m > n) return [] ;
  const matches = [] ;
  for (let i = 0; i <= n - m; i++) {
    let j = 0 ;
    while (j < m && text[i + j] === pattern[j]) j++ ;
    if (j === m) matches.push(i) ;
  }
  return matches ;
}
console.log(naiveStringSearch("ababcabcab", "abc")) ; // [2, 5]
console.log(naiveStringSearch("aaaaab", "aab")) ;      // [3]

// Naive search returning only the FIRST occurrence (early exit)
function naiveFirstMatch(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return 0 ;
  for (let i = 0; i <= n - m; i++) {
    let j = 0 ;
    while (j < m && text[i + j] === pattern[j]) j++ ;
    if (j === m) return i ;
  }
  return -1 ;
}
console.log(naiveFirstMatch("ababcabcab", "abc")) ; // 2
console.log(naiveFirstMatch("ababcabcab", "xyz")) ; // -1

// Naive search with a custom character comparator (case-insensitive, etc.)
function naiveCaseInsensitive(text, pattern) {
  return naiveStringSearch(text.toLowerCase(), pattern.toLowerCase()) ;
}
console.log(naiveCaseInsensitive("AbABCabCAB", "abc")) ; // [0, 2, 5, 8]

// Naive search on a stream — process text in chunks, carry partial-match state
// (This is NOT efficient for naive — KMP is the proper streaming algorithm.)
function naiveStreamingSearch(chunks, pattern) {
  const matches = [] ;
  let offset = 0 ;
  let carry = "" ;              // leftover text from previous chunk (length m-1)
  for (const chunk of chunks) {
    const text = carry + chunk ;
    const chunkMatches = naiveStringSearch(text, pattern) ;
    for (const idx of chunkMatches) {
      const globalIdx = offset - carry.length + idx ;
      if (globalIdx >= 0) matches.push(globalIdx) ;
    }
    offset += chunk.length ;
    carry = text.slice(Math.max(0, text.length - (pattern.length - 1))) ;
  }
  return matches ;
}
console.log(naiveStreamingSearch(["abab", "cabc", "ab"], "abc")) ; // [2, 5]


//============= 5. ROBIN KARP STRING MATCHING ALGORITHM =========================================

// RABIN-KARP uses a ROLLING HASH to compare the pattern with each window of the text
// in O(1) per shift (after O(m) initial hash computation).
//
// KEY IDEA:
//   1. Compute hash(pattern) — O(m)
//   2. Compute hash(text[0..m-1]) — O(m)
//   3. Slide the window: hash of next window is updated in O(1) by
//      removing the outgoing character and adding the incoming character:
//        h' = (h - text[i] * base^(m-1)) * base + text[i+m]   (mod prime)
//   4. If hashes match, VERIFY character-by-character (to avoid false positives
//      from hash collisions) — this is the "Las Vegas" variant.
//   5. If hashes don't match, no need to compare characters — skip.
//
// Time:  O(n + m) AVERAGE (hash computation + O(1) per shift + rare verification)
//        O(nm) WORST (adversarial hash collisions — all windows hash-match pattern)
// Space: O(1) — only a few hash values
//
// WHY IT'S IMPORTANT:
//   - Rolling hash allows O(1) window updates — no O(m) recomputation per shift
//   - Multiple-pattern matching: hash each pattern, then scan text once
//   - 2D pattern matching: hash each row, then match row hashes
//   - Plagiarism detection: compare document fingerprints
//   - rsync: rolling hash finds differing blocks
//
// HASH COLLISION HANDLING:
//   - Monte Carlo variant: don't verify — accept small error probability
//   - Las Vegas variant:    verify on hash match — guaranteed correct, O(nm) worst
//   - Use a LARGE prime modulus (e.g., 10^9 + 7) to make collisions rare
//   - Use a good base (e.g., 256 or a random value) — base > alphabet size
//
// NOTE: In JS, use 32-bit or 53-bit safe integer arithmetic; for large mod,
//       use BigInt or split-multiplication. The demo uses mod 10^9+7 with Math.imul-safe ops.

function rabinKarpSearch(text, pattern, base = 256, mod = 1_000_000_007) {
  const n = text.length ;
  const m = pattern.length ;
  if (m === 0) return [0] ;
  if (m > n) return [] ;

  // Compute base^(m-1) mod mod
  let h = 1 ;
  for (let i = 0; i < m - 1; i++) h = (h * base) % mod ;

  // Compute initial hashes
  let pHash = 0, tHash = 0 ;
  for (let i = 0; i < m; i++) {
    pHash = (pHash * base + pattern.charCodeAt(i)) % mod ;
    tHash = (tHash * base + text.charCodeAt(i)) % mod ;
  }

  const matches = [] ;
  for (let i = 0; i <= n - m; i++) {
    if (pHash === tHash) {
      // VERIFY character-by-character to avoid hash-collision false positives
      let ok = true ;
      for (let j = 0; j < m; j++) {
        if (text[i + j] !== pattern[j]) { ok = false ; break ; }
      }
      if (ok) matches.push(i) ;
    }
    // Roll the hash to the next window
    if (i < n - m) {
      tHash = (tHash - text.charCodeAt(i) * h) % mod ;
      if (tHash < 0) tHash += mod ;                 // keep positive
      tHash = (tHash * base + text.charCodeAt(i + m)) % mod ;
    }
  }
  return matches ;
}
console.log(rabinKarpSearch("ababcabcab", "abc")) ; // [2, 5]
console.log(rabinKarpSearch("aaaaab", "aab")) ;      // [3]

// Rabin-Karp for MULTIPLE patterns of the same length (multi-pattern matching):
// Hash all patterns, then scan the text once; compare window hash to pattern hashes.
function rabinKarpMulti(text, patterns, base = 256, mod = 1_000_000_007) {
  if (patterns.length === 0) return [] ;
  const m = patterns[0].length ;
  // Assume all patterns have the same length (for simplicity)
  // Hash each pattern -> Map<hash, pattern[]>
  const patternHashes = new Map() ;
  for (const p of patterns) {
    if (p.length !== m) continue ;
    let h = 0 ;
    for (let i = 0; i < m; i++) h = (h * base + p.charCodeAt(i)) % mod ;
    if (!patternHashes.has(h)) patternHashes.set(h, []) ;
    patternHashes.get(h).push(p) ;
  }
  const n = text.length ;
  if (m > n) return [] ;
  let hPow = 1 ;
  for (let i = 0; i < m - 1; i++) hPow = (hPow * base) % mod ;
  let tHash = 0 ;
  for (let i = 0; i < m; i++) tHash = (tHash * base + text.charCodeAt(i)) % mod ;
  const results = [] ;
  for (let i = 0; i <= n - m; i++) {
    if (patternHashes.has(tHash)) {
      const candidates = patternHashes.get(tHash) ;
      const window = text.slice(i, i + m) ;
      for (const p of candidates) {
        if (p === window) results.push({ index: i, pattern: p }) ;
      }
    }
    if (i < n - m) {
      tHash = (tHash - text.charCodeAt(i) * hPow) % mod ;
      if (tHash < 0) tHash += mod ;
      tHash = (tHash * base + text.charCodeAt(i + m)) % mod ;
    }
  }
  return results ;
}
console.log(rabinKarpMulti("ushers", ["he", "she", "hers", "his"])) ;
// [{index:2, pattern:"he"}, {index:1, pattern:"she"}, {index:2, pattern:"hers"}]
// (Note: order may vary; all matches reported)

// Rabin-Karp for 2D pattern matching:
// Given a 2D text matrix and a 2D pattern, find all occurrences.
// Approach: hash each row of the pattern; for each text row window, hash the rows
// and compare; on match, verify the 2D submatrix.
function rabinKarp2D(text2D, pattern2D, base = 256, mod = 1_000_000_007) {
  const n = text2D.length, m = pattern2D.length ;
  const cols = text2D[0].length, pcols = pattern2D[0].length ;
  if (m > n || pcols > cols) return [] ;

  // Hash each row of pattern (as a string)
  const rowHash = (row) => {
    let h = 0 ;
    for (let i = 0; i < row.length; i++) h = (h * base + row.charCodeAt(i)) % mod ;
    return h ;
  } ;
  const patternRowHashes = pattern2D.map(rowHash) ;

  const results = [] ;
  // Slide the 2D window: for each top row i, for each left col j
  for (let i = 0; i <= n - m; i++) {
    for (let j = 0; j <= cols - pcols; j++) {
      let allMatch = true ;
      for (let r = 0; r < m; r++) {
        const rowSlice = text2D[i + r].slice(j, j + pcols) ;
        if (rowHash(rowSlice) !== patternRowHashes[r]) { allMatch = false ; break ; }
      }
      if (allMatch) {
        // Verify character-by-character
        let ok = true ;
        for (let r = 0; r < m && ok; r++) {
          for (let c = 0; c < pcols; c++) {
            if (text2D[i + r][j + c] !== pattern2D[r][c]) { ok = false ; break ; }
          }
        }
        if (ok) results.push({ row: i, col: j }) ;
      }
    }
  }
  return results ;
}
console.log(rabinKarp2D(
  ["abcd", "efgh", "ijkl"],
  ["fg", "jk"]
)) ; // [{ row: 1, col: 1 }]

// Rabin-Karp Pitfalls:
//   1. Hash collision false positives — always verify on match
//   2. Bad base (e.g., 1) — all hashes collapse, O(nm)
//   3. Modulo arithmetic overflow in JS — use numbers < 2^53 or Math.imul
//   4. Negative mod values — normalize with (h + mod) % mod
//   5. Base must be larger than alphabet size — 256 for ASCII, 65536 for Unicode
//   6. For adversarial input, hash collisions can be forced — use random base + large mod
//   7. Rolling hash requires computing base^(m-1) mod — don't recompute per shift
//   8. Not stable across languages — charCodeAt returns UTF-16 code units (surrogates are 2 units)
//   9. Multiple patterns: all must be same length (or group by length)
//  10. 2D matching: row-hash collisions can cause false positives — verify the whole submatrix


//============= 6. STRING MATCHING WITH FINITE AUTOMATA =========================================

// A FINITE AUTOMATON (DFA — Deterministic Finite Automaton) for string matching
// preprocesses the PATTERN into a state machine with m+1 states (0..m).
//
// STATES:
//   - State q means "the last q characters of the text match the first q characters
//     of the pattern" (i.e., we've matched a prefix of length q).
//   - State m is the ACCEPT state — the full pattern has been matched.
//
// TRANSITION FUNCTION:
//   delta(q, c) = the length of the longest prefix of the pattern that is a suffix
//                 of (pattern[0..q-1] + c)
//
// BUILD:
//   - Precompute delta[q][c] for all q in [0, m] and all characters c in alphabet Σ.
//   - Build time: O(m * |Σ|) — using dynamic programming
//   - Space: O(m * |Σ|)
//
// SCAN:
//   - Start in state 0.
//   - For each character c in the text: q = delta[q][c].
//   - If q === m: match found at position i - m + 1; then q = delta[m][c] (or fallback
//     to allow overlapping matches — see KMP failure link).
//
// Time:  O(n) SCAN (after O(m|Σ|) build) — GUARANTEED linear in text length
// Space: O(m|Σ|) — the transition table (can be large for large alphabets)
//
// PROS:
//   - O(n) guaranteed scan — no failure links, no backtracking
//   - Simple scan loop — one table lookup per character
//   - Can be extended to handle regex (Thompson's construction)
//   - Useful when the same pattern is matched against MANY texts
//
// CONS:
//   - O(m|Σ|) build time and space — expensive for large alphabets (Unicode = 65536+)
//   - For a single text, KMP is more space-efficient (O(m) vs O(m|Σ|))
//   - Building the DFA requires careful DP — easy to get wrong
//
// NOTE: KMP IS a DFA — its failure function is a compressed representation of the
//       automaton's transitions. KMP avoids the O(|Σ|) factor by computing transitions
//       on the fly with a while-loop fallback.
//
// PRACTICAL: used when:
//   - The pattern is matched against MANY texts (build once, scan many)
//   - The alphabet is small (DNA: 4 chars; binary: 2 chars)
//   - You want the simplest O(n) scan loop
//   - You're building a lexer or regex engine (DFA-based)

// Build the DFA transition table for a pattern over an explicit alphabet.
function buildDFA(pattern, alphabet) {
  const m = pattern.length ;
  const delta = new Map() ;
  for (const c of alphabet) {
    delta.set(c, new Array(m + 1).fill(0)) ;
  }
  // State 0: delta(0, c) = 1 if c === pattern[0], else 0
  for (const c of alphabet) {
    delta.get(c)[0] = (c === pattern[0]) ? 1 : 0 ;
  }
  // State q > 0: delta(q, c) = longest prefix of pattern that is a suffix of
  // (pattern[0..q-1] + c)
  for (let q = 1; q <= m; q++) {
    for (const c of alphabet) {
      if (q < m && c === pattern[q]) {
        // Direct extension: we matched pattern[0..q-1] and c === pattern[q]
        delta.get(c)[q] = q + 1 ;
      } else {
        // Fallback: find longest prefix of pattern that is a suffix of
        // (pattern[0..q-1] + c). Use the DFA's own transition from delta(q-1, c)?
        // Actually the standard DP: delta(q, c) = delta(q-1, c) if c !== pattern[q]...
        // Better: use the KMP failure function. But for a pure DFA build, we can
        // compute by checking all prefixes of pattern[0..q-1]+c.
        // Here we use: if c !== pattern[q], fall back to delta(fail[q], c).
        // For a from-scratch build, compute fail[q] first (KMP-style), then use it.
        // For simplicity, compute directly:
        const candidate = pattern.slice(0, q) + c ;
        let best = 0 ;
        for (let len = Math.min(q + 1, m) ; len > 0; len--) {
          if (candidate.endsWith(pattern.slice(0, len))) { best = len ; break ; }
        }
        delta.get(c)[q] = best ;
      }
    }
  }
  return delta ;
}

// Better DFA build using KMP failure links (O(m|Σ|) with correct fallback):
function buildDFAFast(pattern, alphabet) {
  const m = pattern.length ;
  // First compute failure function (KMP)
  const fail = new Array(m + 1).fill(0) ;
  fail[0] = 0 ;
  fail[1] = 0 ;
  for (let q = 1; q < m; q++) {
    let k = fail[q] ;
    while (k > 0 && pattern[q] !== pattern[k]) k = fail[k] ;
    if (pattern[q] === pattern[k]) k++ ;
    fail[q + 1] = k ;
  }
  // Build delta table
  const delta = new Map() ;
  for (const c of alphabet) delta.set(c, new Array(m + 1).fill(0)) ;
  for (const c of alphabet) delta.get(c)[0] = (c === pattern[0]) ? 1 : 0 ;
  for (let q = 1; q < m; q++) {
    for (const c of alphabet) {
      if (c === pattern[q]) delta.get(c)[q] = q + 1 ;
      else delta.get(c)[q] = delta.get(c)[fail[q]] ;
    }
  }
  // State m: transition to fail[m] on any character (allow overlapping matches)
  for (const c of alphabet) delta.get(c)[m] = delta.get(c)[fail[m]] ;
  return delta ;
}

// Scan text using the DFA
function dfaSearch(text, pattern, alphabet) {
  const m = pattern.length ;
  if (m === 0) return [0] ;
  const delta = buildDFAFast(pattern, alphabet) ;
  const matches = [] ;
  let q = 0 ;
  for (let i = 0; i < text.length; i++) {
    const c = text[i] ;
    q = delta.has(c) ? delta.get(c)[q] : 0 ;
    if (q === m) {
      matches.push(i - m + 1) ;
      // For overlapping matches, continue from the fallback state.
      // (The state is already set to delta[m][c] = delta[fail[m]][c] in buildDFAFast.)
    }
  }
  return matches ;
}
const alphabet = [...new Set("abc".split(""))] ;
console.log(dfaSearch("ababcabcab", "abc", alphabet)) ; // [2, 5]

// Note: in the above dfaSearch, after a match q becomes delta[m][c] (the fallback
// state). This allows overlapping matches. For non-overlapping, reset q = 0.

// DFA Pitfalls:
//   1. Alphabet must be explicit — for Unicode, |Σ| is huge (build cost explodes)
//   2. Building the transition table with naive suffix search is O(m²|Σ|) — use KMP failure links
//   3. Off-by-one in state transitions — test with patterns that have self-overlap ("aaa")
//   4. State m transition must use failure link — otherwise miss overlapping matches
//   5. For large alphabets, use KMP (O(m) space) or sparse transitions (Map-based per state)
//   6. In JS, Map-based delta is slower than array-based; for small alphabets, use array indexed by charCode
//   7. If alphabet is unknown, build transitions lazily (only for chars encountered)
//   8. DFA is a compressed representation of KMP — KMP's failure function is the key insight
//   9. Multiple patterns: use Aho-Corasick (trie + failure links = DFA on trie)
//  10. For regex, DFA construction is more complex (Thompson NFA + subset construction)


//============= 7. KMP ALGORITHM (KNUTH-MORRIS-PRATT) =========================================

// KMP is the classic O(n+m) string matching algorithm. It preprocesses the PATTERN
// into a FAILURE FUNCTION (also called LPS — Longest Prefix which is also Suffix).
//
// KEY IDEA:
//   When a mismatch occurs at pattern[j] after matching pattern[0..j-1], we know
//   that pattern[0..j-1] matched the text. Instead of restarting from j=0,
//   we use the failure function to skip ahead: find the longest PROPER prefix of
//   pattern[0..j-1] that is also a SUFFIX of pattern[0..j-1] — that prefix must
//   match the end of the already-matched text, so we can resume from there.
//
// FAILURE FUNCTION (LPS array):
//   lps[i] = length of the longest PROPER prefix of pattern[0..i] that is also a suffix.
//   - lps[0] = 0 always (no proper prefix of a 1-char string)
//   - Example: pattern = "ababcabab"
//     lps = [0, 0, 1, 2, 0, 1, 2, 3, 4]
//     Explanation:
//       "a"        -> 0
//       "ab"       -> 0
//       "aba"      -> 1 ("a" is prefix and suffix)
//       "abab"     -> 2 ("ab")
//       "ababc"    -> 0
//       "ababca"   -> 1 ("a")
//       "ababcab"  -> 2 ("ab")
//       "ababcaba" -> 3 ("aba")
//       "ababcabab"-> 4 ("abab")
//
// SEARCH ALGORITHM:
//   i = 0 (text), j = 0 (pattern)
//   while i < n:
//     if text[i] === pattern[j]: i++, j++
//     if j === m: match at i-m; j = lps[j-1] (continue for overlapping)
//     else if i < n and text[i] !== pattern[j]:
//       if j !== 0: j = lps[j-1]   (use failure function — don't restart i)
//       else: i++                  (no prefix to fall back to)
//
// Time:  O(n + m) — guaranteed (each character in text processed once, each
//        fallback step uses already-computed lps)
// Space: O(m) — lps array
//
// PROS:
//   - Guaranteed O(n+m) worst case
//   - O(m) space (no O(m|Σ|) automaton)
//   - Streaming: can process text one character at a time (state is just i, j)
//   - Extensible: shortest period, longest border, repeated substrings
//
// CONS:
//   - Slower than Boyer-Moore in practice for large alphabets (KMP doesn't skip)
//   - Failure function can be tricky to compute correctly (off-by-one bugs)
//   - Not the best choice when multiple patterns are involved (use Aho-Corasick)
//
// PRACTICAL: used when guaranteed linear time is required (adversarial input),
//            for streaming data, and as a building block for other algorithms
//            (Aho-Corasick, Z-algorithm variants, borders/periods).

// Build the LPS (failure) array — O(m)
function buildLPS(pattern) {
  const m = pattern.length ;
  const lps = new Array(m).fill(0) ;
  let len = 0 ;      // length of the longest prefix that is also a suffix
  let i = 1 ;
  while (i < m) {
    if (pattern[i] === pattern[len]) {
      lps[i] = ++len ;
      i++ ;
    } else if (len > 0) {
      len = lps[len - 1] ;   // fall back
    } else {
      lps[i] = 0 ;
      i++ ;
    }
  }
  return lps ;
}
console.log(buildLPS("ababcabab")) ; // [0, 0, 1, 2, 0, 1, 2, 3, 4]
console.log(buildLPS("aaa")) ;       // [0, 1, 2]
console.log(buildLPS("abc")) ;       // [0, 0, 0]

// Full KMP search — finds ALL matches (including overlapping)
function kmpSearch(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return [0] ;
  const lps = buildLPS(pattern) ;
  const matches = [] ;
  let i = 0, j = 0 ;
  while (i < n) {
    if (text[i] === pattern[j]) {
      i++ ; j++ ;
    }
    if (j === m) {
      matches.push(i - m) ;
      j = lps[j - 1] ;   // allow overlapping matches
    } else if (i < n && text[i] !== pattern[j]) {
      if (j !== 0) j = lps[j - 1] ;   // fall back using LPS
      else i++ ;                       // no fallback, advance text
    }
  }
  return matches ;
}
console.log(kmpSearch("ababcabcab", "abc")) ; // [2, 5]
console.log(kmpSearch("aaaaa", "aa")) ;       // [0, 1, 2, 3] (overlapping)
console.log(kmpSearch("aaaaa", "aaa")) ;      // [0, 1, 2] (overlapping)

// First-match-only variant (early exit — can stop on first match)
function kmpFirstMatch(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return 0 ;
  const lps = buildLPS(pattern) ;
  let i = 0, j = 0 ;
  while (i < n) {
    if (text[i] === pattern[j]) { i++ ; j++ ; }
    if (j === m) return i - m ;
    if (i < n && text[i] !== pattern[j]) {
      if (j !== 0) j = lps[j - 1] ;
      else i++ ;
    }
  }
  return -1 ;
}

// KMP-based: find the SHORTEST PERIOD of a string
// A string s has period p if s[i] === s[i+p] for all valid i.
// The smallest period is p = n - lps[n-1].
// If n % p === 0, the string is a repetition of p characters.
function shortestPeriod(s) {
  const lps = buildLPS(s) ;
  const p = s.length - lps[s.length - 1] ;
  return s.length % p === 0 ? p : s.length ;
}
console.log(shortestPeriod("ababab")) ;   // 2
console.log(shortestPeriod("abcabc")) ;   // 3
console.log(shortestPeriod("abcd")) ;     // 4 (not periodic)

// KMP-based: find the LONGEST BORDER of a string (longest proper prefix that is suffix)
function longestBorder(s) {
  return buildLPS(s)[s.length - 1] ;
}
console.log(longestBorder("ababcabab")) ; // 4 ("abab")

// KMP-based: all borders of a string (via failure chain)
function allBorders(s) {
  const lps = buildLPS(s) ;
  const borders = [] ;
  let len = lps[s.length - 1] ;
  while (len > 0) {
    borders.push(len) ;
    len = lps[len - 1] ;
  }
  return borders ;
}
console.log(allBorders("ababcabab")) ; // [4, 2]

// KMP streaming search: process text in chunks, carry state (i, j, lps)
class KMPStreaming {
  constructor(pattern) {
    this.pattern = pattern ;
    this.lps = buildLPS(pattern) ;
    this.j = 0 ;               // current matched prefix length
    this.totalOffset = 0 ;     // total characters processed so far
  }
  feed(chunk) {
    const matches = [] ;
    const m = this.pattern.length ;
    for (let k = 0; k < chunk.length; k++) {
      const c = chunk[k] ;
      while (this.j > 0 && c !== this.pattern[this.j]) {
        this.j = this.lps[this.j - 1] ;
      }
      if (c === this.pattern[this.j]) this.j++ ;
      if (this.j === m) {
        matches.push(this.totalOffset + k - m + 1) ;
        this.j = this.lps[this.j - 1] ;
      }
    }
    this.totalOffset += chunk.length ;
    return matches ;
  }
}
const kmpStream = new KMPStreaming("abc") ;
console.log(kmpStream.feed("abab")) ;     // []
console.log(kmpStream.feed("cabc")) ;     // [2, 5]

// KMP Pitfalls:
//   1. lps[0] must be 0 — common bug is to set it wrong
//   2. The fallback loop uses lps[len-1] — not lps[len]
//   3. After a match, set j = lps[j-1] for overlapping matches (not j = 0)
//   4. The outer loop: check match BEFORE mismatch fallback — order matters
//   5. Off-by-one: i advances only on match OR j===0 mismatch — don't double-advance
//   6. When j === 0 and mismatch, i++ — otherwise infinite loop
//   7. lps computation: the inner while uses lps[len-1], not lps[len]
//   8. For empty pattern: handle m === 0 separately
//   9. Unicode: charCodeAt uses UTF-16 code units — surrogate pairs (emoji) are 2 units
//      -> use codePointAt / Array.from for proper Unicode handling
//  10. KMP finds overlapping matches — if you want non-overlapping, set j = 0 after match
//  11. KMP is O(n+m) but with a larger constant than Boyer-Moore for random text
//  12. KMP does NOT skip characters — it examines every text character at least once
//  13. For case-insensitive matching, normalize both pattern and text first
//  14. Pattern longer than text: return [] early
//  15. Pattern with all same chars ("aaa"): lps = [0,1,2], matches overlap correctly


//============= 8. BOYER-MOORE ALGORITHM =========================================

// BOYER-MOORE (BM) is the FASTEST general-purpose string matching algorithm in
// practice. It scans the pattern RIGHT-TO-LEFT and uses two heuristics to SKIP
// characters in the text:
//
//   1. BAD CHARACTER RULE:  when a mismatch occurs at pattern[j] vs text[i+j],
//      look up the rightmost occurrence of text[i+j] in the pattern BEFORE j.
//      Shift so that occurrence aligns with text[i+j]. If text[i+j] doesn't
//      appear in the pattern at all, shift past it entirely (skip m chars).
//
//   2. GOOD SUFFIX RULE:    when a suffix of the pattern matches the text but
//      the preceding character mismatches, find the rightmost occurrence of
//      that suffix in the pattern (preceded by a different character) and shift
//      to align it. If the suffix doesn't reappear, shift past the matched part.
//
// Shift = max(bad-character shift, good-suffix shift)
//
// Time:  O(n/m) BEST (sublinear! — skips most text characters for large alphabets)
//        O(n)   AVERAGE (with good suffix rule)
//        O(nm)  WORST (rare; adversarial patterns)
// Space: O(m + |Σ|) — bad-character table + good-suffix table
//
// WHY IT'S FAST:
//   - For a random text over a large alphabet (e.g., English, 26+ chars), the
//     first comparison (pattern[m-1] vs text[i+m-1]) usually mismatches and the
//     bad-character rule skips m characters — O(n/m) comparisons!
//   - Example: searching "example" (m=7) in random text: ~1 comparison per 7 text chars
//   - This is SUBLINEAR — faster than reading the whole text!
//
// VARIANTS:
//   - Boyer-Moore-Horspool (BMH): bad-character rule only, simplified, still fast
//   - Sunday's algorithm:         BMH variant with lookahead character
//   - Turbo-BM:                   BM with O(n) guaranteed (extra bookkeeping)
//   - Apostolico-Giancarlo:       BM variant with O(n) worst case
//
// PRACTICAL: used by grep, text editors (Emacs, Vim), diff tools, and many
//            standard libraries (including Java's String.indexOf for long patterns).
//            In JavaScript, V8's String.indexOf uses a mix of naive and optimized
//            algorithms (two-way for long patterns, which is BM-like).
//
// NOTE: The full Boyer-Moore with good-suffix rule is complex to implement correctly.
//       The bad-character-only variant (Boyer-Moore-Horspool) is much simpler and
//       is what most people mean by "Boyer-Moore" in practice.

//---------------- 8.1 Boyer-Moore-Horspool (simplified — bad character only) -----------------
// Precompute: for each character c, the rightmost occurrence in pattern[0..m-2]
// (excluding the last character — that's the trick in Horspool).
// On mismatch at text[i+j], shift by (m - 1 - lastOccurrence[text[i+m-1]]).

function boyerMooreHorspool(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return [0] ;
  if (m > n) return [] ;

  // Build bad-character shift table using pattern[0..m-2] (Horspool)
  // shift[c] = distance from the RIGHT END to the last occurrence of c in pattern[0..m-2]
  // Default: m (character not in pattern -> shift whole pattern)
  const shift = new Map() ;
  for (let i = 0; i < m - 1; i++) {
    shift.set(pattern[i], m - 1 - i) ;   // distance from position m-1
  }

  const matches = [] ;
  let i = 0 ;
  while (i <= n - m) {
    let j = m - 1 ;
    while (j >= 0 && pattern[j] === text[i + j]) j-- ;
    if (j < 0) {
      matches.push(i) ;
      i += 1 ;     // shift by 1 to find overlapping matches
    } else {
      // Use the character at the RIGHT END of the current window (text[i+m-1])
      const c = text[i + m - 1] ;
      const s = shift.get(c) ?? m ;
      i += Math.max(1, s) ;
    }
  }
  return matches ;
}
console.log(boyerMooreHorspool("ababcabcab", "abc")) ; // [2, 5]
console.log(boyerMooreHorspool("abcabcabc", "abc")) ;  // [0, 3, 6]

//---------------- 8.2 Full Boyer-Moore (bad character + good suffix) -----------------
// Bad-character table: for each c, rightmost occurrence in pattern[0..m-1].
// Good-suffix table: for each suffix length k (1..m), the shift when a suffix of
// length k matches but the preceding character mismatches.
//
// Full implementation (following the standard formulation):

function boyerMoore(text, pattern) {
  const n = text.length, m = pattern.length ;
  if (m === 0) return [0] ;
  if (m > n) return [] ;

  // 1. Bad-character table: last occurrence of each character in pattern
  const badChar = new Map() ;
  for (let i = 0; i < m; i++) badChar.set(pattern[i], i) ;

  // 2. Good-suffix table:
  //    goodSuffix[k] = shift amount when a suffix of length k matches (k = 1..m)
  //    Algorithm:
  //      - Compute border array of pattern (longest proper border of each suffix)
  //      - For each suffix, find the rightmost occurrence of the suffix in the pattern
  //        that is preceded by a different character -> shift to align it
  //      - If no such occurrence, shift to the longest border of the suffix
  const goodSuffix = new Array(m + 1).fill(m) ;
  const border = new Array(m + 1).fill(0) ;
  // Compute border array (KMP-style, on reversed pattern)
  {
    let i = m, j = m + 1 ;
    border[i] = j ;
    while (i > 0) {
      while (j <= m && pattern[i - 1] !== pattern[j - 1]) {
        if (goodSuffix[j] === m) goodSuffix[j] = j - i ;
        j = border[j] ;
      }
      i-- ; j-- ;
      border[i] = j ;
    }
    j = border[0] ;
    for (i = 0; i <= m; i++) {
      if (goodSuffix[i] === m) goodSuffix[i] = j ;
      if (i === j) j = border[j] ;
    }
  }

  const matches = [] ;
  let i = 0 ;   // shift of pattern relative to text
  while (i <= n - m) {
    let j = m - 1 ;
    while (j >= 0 && pattern[j] === text[i + j]) j-- ;
    if (j < 0) {
      matches.push(i) ;
      i += goodSuffix[0] ;   // shift for next match (good suffix of full pattern)
    } else {
      const badShift = j - (badChar.get(text[i + j]) ?? -1) ;
      const goodShift = goodSuffix[j + 1] ;
      i += Math.max(1, badShift, goodShift) ;
    }
  }
  return matches ;
}
console.log(boyerMoore("ababcabcab", "abc")) ; // [2, 5]
console.log(boyerMoore("abcabcabc", "abc")) ;  // [0, 3, 6]

//---------------- 8.3 Boyer-Moore Step Visualization (bad character rule) -----------------
// For teaching: print each shift step
function boyerMooreTrace(text, pattern) {
  const n = text.length, m = pattern.length ;
  const badChar = new Map() ;
  for (let i = 0; i < m; i++) badChar.set(pattern[i], i) ;
  const trace = [] ;
  let i = 0 ;
  while (i <= n - m) {
    trace.push({ shift: i, window: text.slice(i, i + m) }) ;
    let j = m - 1 ;
    while (j >= 0 && pattern[j] === text[i + j]) j-- ;
    if (j < 0) { i += 1 ; }
    else {
      const badShift = j - (badChar.get(text[i + j]) ?? -1) ;
      i += Math.max(1, badShift) ;
    }
  }
  return trace ;
}
console.log(boyerMooreTrace("ababcabcab", "abc")) ;
// Shows each shift and the window compared

// Boyer-Moore Pitfalls:
//   1. Good-suffix table is notoriously tricky — off-by-one bugs are common
//   2. Bad-character shift can be NEGATIVE (if the character appears AFTER j) —
//      clamp to at least 1
//   3. The Horspool variant uses pattern[0..m-2] (excludes last char) — different
//      from full BM which uses all of pattern[0..m-1]
//   4. For overlapping matches, full BM shifts by goodSuffix[0] (not 1) —
//      may MISS overlapping matches if not careful. Use Horspool for simplicity.
//   5. Alphabet size matters: large alphabet = better skipping (O(n/m) best)
//      small alphabet (DNA, binary) = less skipping, approaches O(n)
//   6. In JS, Map-based badChar is slower than array (for ASCII, use Int32Array(256))
//   7. Unicode: charCodeAt returns UTF-16 units — surrogates are 2 units
//   8. Case-insensitive: normalize before matching
//   9. Empty pattern: handle m === 0
//  10. Pattern longer than text: return [] early
//  11. The full BM implementation above is the "preprocessed good suffix" version;
//      some textbooks use a different formulation — be careful with off-by-ones
//  12. Boyer-Moore is NOT guaranteed O(n) — adversarial patterns can be O(nm)
//      (e.g., pattern = "aaaa...aab", text = "aaaa...a")
//  13. For guaranteed O(n), use KMP or Turbo-BM (with extra bookkeeping)
//  14. In practice, Boyer-Moore-Horspool (simpler, no good-suffix) is often used
//      because the good-suffix rule adds complexity for marginal gain
//  15. BM scans right-to-left — for streaming (left-to-right) data, use KMP


//============= 9. DATA STRUCTURES FOR STORING STRINGS =========================================

// When you have MANY strings and need FAST operations (search, prefix, range, sort),
// you need a data structure specialized for strings — not just a hash table.
//
// OPERATIONS ON STRING SETS/DICTIONARIES:
//   - insert(s)        — add a string
//   - delete(s)        — remove a string
//   - search(s)        — exact match (is s in the set?)
//   - prefix(p)        — all strings starting with p (autocomplete)
//   - range(lo, hi)    — all strings in lexicographic range [lo, hi]
//   - longestPrefix(p) — longest common prefix of all strings with prefix p
//   - min() / max()    — lexicographically smallest/largest string
//   - successor(s)     — smallest string > s (lexicographic)
//   - predecessor(s)   — largest string < s
//   - sort()           — all strings in lexicographic order
//
// MAIN DATA STRUCTURES:
//   1. HASH TABLE (for strings)      — O(L) exact match, no order, no prefix
//   2. BINARY SEARCH TREE (BST)      — O(L log n) exact, O(L log n + k) range, ordered
//   3. TRIE (prefix tree)            — O(L) exact/insert/delete, O(L + k) prefix, ordered
//   4. TERNARY SEARCH TREE (TST)     — O(L + log n) average, O(L + k) prefix, space-efficient
//   5. SUFFIX TREE                   — O(n) preprocess text, O(m) substring queries
//   6. SUFFIX ARRAY                  — O(n log n) preprocess, O(m log n) queries
//   7. SUFFIX AUTOMATON              — O(n) preprocess, O(m) queries
//   8. RADIX TREE (compressed trie)  — O(L) with compressed edges, less space than trie
//   9. DAWG (directed acyclic word graph) — minimal DFA for a set of strings
//
// COMPARISON:
//   HASH TABLE:   exact match O(L), NO prefix, NO order, O(nL) space (stores full strings)
//   BST:          O(L log n) exact, O(L log n + k) range, O(nL) space (stores full strings)
//   TRIE:         O(L) exact/prefix, ordered, O(nL) space (shared prefixes!), alphabet-dependent
//   TST:          O(L + log n) exact/prefix, ordered, O(nL) space (less than trie), alphabet-independent
//   SUFFIX TREE:  O(m) substring query, O(n) space, complex to build
//   SUFFIX ARRAY: O(m log n) query, O(n) space, simpler than suffix tree
//   SUFFIX AUTOMATON: O(m) query, O(n) space, smallest automaton


//============= 10. HASH TABLES FOR STRINGS =========================================

// A HASH TABLE for strings uses a STRING HASH FUNCTION (polynomial rolling hash,
// FNV, MurmurHash, SipHash) to map strings to array indices.
//
// KEY OPERATIONS:
//   - insert(s):  hash(s) -> bucket; add s
//   - search(s):  hash(s) -> bucket; compare s with entries in bucket
//   - delete(s):  hash(s) -> bucket; remove s
//
// COMPLEXITY:
//   - insert/search/delete: O(L) average — L = string length (for hashing) + O(1) bucket
//   - No prefix queries, no range queries, no sorted iteration
//   - Space: O(nL) — stores full strings (plus hash table overhead)
//
// WHY HASH TABLES ARE GOOD FOR STRINGS:
//   - O(L) exact match — independent of n (number of strings)
//   - Simple to implement
//   - Fast in practice (V8 Map/Set use SipHash for strings)
//
// WHY HASH TABLES ARE BAD FOR STRINGS:
//   - NO prefix search (autocomplete impossible)
//   - NO range queries (lexicographic range impossible)
//   - NO sorted iteration
//   - NO longest common prefix
//   - NO predecessor/successor
//   - Space: O(nL) — no prefix sharing (unlike tries)
//   - Worst case O(nL) if all strings collide
//
// PRACTICAL: use a hash table (Map/Set) when you ONLY need exact-match lookups.
//            Use a trie/TST/BST when you need prefix/range/order queries.

// DEMO — String hash table (separate chaining):
class StringHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity ;
    this.size = 0 ;
    this.buckets = Array.from({ length: capacity }, () => []) ;
  }
  _hash(s) {
    // djb2 hash
    let h = 5381 ;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0 ;
    return h % this.capacity ;
  }
  insert(s) {
    const idx = this._hash(s) ;
    const bucket = this.buckets[idx] ;
    if (!bucket.includes(s)) { bucket.push(s) ; this.size++ ; }
    if (this.size / this.capacity > 0.75) this._resize() ;
  }
  search(s) {
    return this.buckets[this._hash(s)].includes(s) ;
  }
  delete(s) {
    const bucket = this.buckets[this._hash(s)] ;
    const idx = bucket.indexOf(s) ;
    if (idx === -1) return false ;
    bucket.splice(idx, 1) ;
    this.size-- ;
    return true ;
  }
  _resize() {
    const old = this.buckets ;
    this.capacity *= 2 ;
    this.size = 0 ;
    this.buckets = Array.from({ length: this.capacity }, () => []) ;
    for (const bucket of old) for (const s of bucket) this.insert(s) ;
  }
}
const sht = new StringHashTable() ;
sht.insert("apple") ; sht.insert("banana") ; sht.insert("cherry") ;
console.log(sht.search("banana")) ;  // true
console.log(sht.search("grape")) ;   // false
console.log(sht.delete("banana")) ;  // true

// DEMO — Built-in Map/Set for strings (uses optimized hashing in V8):
const stringSet = new Set(["apple", "banana", "cherry"]) ;
console.log(stringSet.has("banana")) ;  // true
console.log(stringSet.has("grape")) ;   // false

// String Hashing Pitfalls:
//   1. Poor string hash (e.g., sum of char codes) — anagrams collide ("abc" vs "cba")!
//   2. hash = string.length only — all same-length strings collide — O(n) lookup
//   3. hash = first character only — all strings starting with same char collide
//   4. Polynomial hash with small base (e.g., 2) — "ab" and "ba" can collide
//   5. Polynomial hash with base 1 — all strings of same length collide
//   6. Unicode: charCodeAt returns UTF-16 units — surrogate pairs are 2 units
//      -> use codePointAt for proper Unicode hashing
//   7. Adversarial strings can force collisions (hash flooding) — use randomized
//      hashing (SipHash) or universal hashing
//   8. Hash collision -> O(L) string comparison in bucket — total O(L + chain length)
//   9. Mutable strings (in languages where strings are mutable) — don't mutate keys
//  10. For case-insensitive sets, normalize (toLowerCase) before inserting
//  11. Anagrams: if you want "abc" and "cba" to be DIFFERENT keys, polynomial hash works;
//      if you want them to be the SAME key (anagram group), sort the string first
//  12. Hash tables do NOT support prefix/range — use trie/TST/BST for those


//============= 11. BINARY SEARCH TREES FOR STRINGS =========================================

// A BINARY SEARCH TREE (BST) stores strings ordered LEXICOGRAPHICALLY:
//   left subtree < node < right subtree (string comparison via <, localeCompare, etc.)
//
// KEY OPERATIONS:
//   - insert(s):        O(L log n) average (L comparisons, each O(L) for string compare)
//                       O(L n) worst (degenerate tree)
//   - search(s):        O(L log n) average, O(L n) worst
//   - delete(s):        O(L log n) average
//   - min() / max():    O(L log n) — leftmost/rightmost node
//   - successor(s):     O(L log n) — next string in lexicographic order
//   - predecessor(s):   O(L log n)
//   - range(lo, hi):    O(L log n + k) — all strings in [lo, hi]
//   - sorted():         O(n) — in-order traversal
//   - prefix(p):        O(L log n + k) — all strings starting with p
//                       (find p's position, then walk successors while they have prefix p)
//
// WHY BSTs FOR STRINGS:
//   - Supports ORDERED operations (min, max, successor, predecessor, range)
//   - O(L log n) exact match — depends on both length and count
//   - Sorted iteration (in-order traversal)
//   - Prefix queries possible (via range [p, p + "\uffff") or successor walk)
//
// WHY BSTs ARE NOT IDEAL FOR STRINGS:
//   - O(L log n) per operation — trie is O(L) (independent of n)
//   - String comparison is O(L) — each node visit is O(L)
//   - Space: O(nL) — stores full strings (no prefix sharing)
//   - Prefix queries are O(L log n + k) — trie is O(L + k)
//   - Degenerate on sorted input — need a BALANCED BST (AVL, Red-Black)
//
// PRACTICAL: use a balanced BST (AVL, Red-Black, or a library like "sorted-btree")
//            when you need ordered string operations AND can't use a trie (e.g.,
//            large alphabet, memory constraints, or need for arbitrary string keys
//            with ordering). For PREFIX-heavy workloads, use a trie/TST.

class StringBSTNode {
  constructor(key) {
    this.key = key ;
    this.left = null ;
    this.right = null ;
  }
}

class StringBST {
  constructor() { this.root = null ; }
  insert(key) {
    const insert = (node) => {
      if (!node) return new StringBSTNode(key) ;
      if (key < node.key) node.left = insert(node.left) ;
      else if (key > node.key) node.right = insert(node.right) ;
      // else duplicate — ignore (or update)
      return node ;
    } ;
    this.root = insert(this.root) ;
  }
  search(key) {
    let node = this.root ;
    while (node) {
      if (key === node.key) return true ;
      node = key < node.key ? node.left : node.right ;
    }
    return false ;
  }
  delete(key) {
    const deleteNode = (node) => {
      if (!node) return null ;
      if (key < node.key) { node.left = deleteNode(node.left) ; return node ; }
      if (key > node.key) { node.right = deleteNode(node.right) ; return node ; }
      // Found — remove
      if (!node.left) return node.right ;
      if (!node.right) return node.left ;
      // Two children: replace with successor
      let succ = node.right ;
      while (succ.left) succ = succ.left ;
      node.key = succ.key ;
      node.right = deleteNode(succ.key) ;
      return node ;
    } ;
    this.root = deleteNode(this.root) ;
  }
  min() {
    if (!this.root) return undefined ;
    let node = this.root ;
    while (node.left) node = node.left ;
    return node.key ;
  }
  max() {
    if (!this.root) return undefined ;
    let node = this.root ;
    while (node.right) node = node.right ;
    return node.key ;
  }
  successor(key) {
    let node = this.root, succ = undefined ;
    while (node) {
      if (key < node.key) { succ = node.key ; node = node.left ; }
      else node = node.right ;
    }
    return succ ;
  }
  predecessor(key) {
    let node = this.root, pred = undefined ;
    while (node) {
      if (key > node.key) { pred = node.key ; node = node.right ; }
      else node = node.left ;
    }
    return pred ;
  }
  sorted() {
    const result = [] ;
    const inorder = (node) => {
      if (!node) return ;
      inorder(node.left) ;
      result.push(node.key) ;
      inorder(node.right) ;
    } ;
    inorder(this.root) ;
    return result ;
  }
  range(lo, hi) {
    const result = [] ;
    const search = (node) => {
      if (!node) return ;
      if (node.key > lo) search(node.left) ;
      if (node.key >= lo && node.key <= hi) result.push(node.key) ;
      if (node.key < hi) search(node.right) ;
    } ;
    search(this.root) ;
    return result ;
  }
  // Prefix query: all strings starting with prefix
  prefixSearch(prefix) {
    const result = [] ;
    const start = prefix ;
    const end = prefix + "\uffff" ;   // highest char in BMP (for ASCII strings)
    return this.range(start, end) ;
  }
}
const bst = new StringBST() ;
["cherry", "apple", "banana", "date", "apricot"].forEach(s => bst.insert(s)) ;
console.log(bst.sorted()) ;              // ["apple", "apricot", "banana", "cherry", "date"]
console.log(bst.search("banana")) ;      // true
console.log(bst.min()) ;                 // "apple"
console.log(bst.max()) ;                 // "date"
console.log(bst.successor("banana")) ;   // "cherry"
console.log(bst.predecessor("banana")) ; // "apricot"
console.log(bst.range("b", "d")) ;       // ["banana", "cherry", "date"]
console.log(bst.prefixSearch("ap")) ;    // ["apple", "apricot"]

// String BST Pitfalls:
//   1. Plain BST degrades to O(n) on sorted input — use a BALANCED BST (AVL, Red-Black)
//   2. String comparison is O(L) — each node visit costs O(L)
//   3. Prefix search via range [p, p+"\uffff") works for ASCII but NOT Unicode
//      (use p + "\u{10FFFF}" or a successor walk instead)
//   4. Locale-dependent comparison: < uses UTF-16 code unit order, not locale order
//      -> use localeCompare for human-friendly order (but slower)
//   5. Case sensitivity: "Apple" < "apple" (uppercase < lowercase in code units)
//      -> normalize (toLowerCase) for case-insensitive BST
//   6. Duplicate keys: decide policy (ignore, count, or replace)
//   7. Delete with two children: must find successor/predecessor — common bug
//   8. Min/max on empty tree: return undefined (don't crash)
//   9. Successor/predecessor: careful with exact-match vs strict-inequality semantics
//  10. Range query: the recursion must handle both sides correctly — easy to miss
//  11. Space: O(nL) — no prefix sharing (unlike trie)
//  12. For prefix-heavy workloads, trie/TST is much faster (O(L) vs O(L log n))
//  13. For exact-match only, hash table is faster (O(L) vs O(L log n))
//  14. In JS, no built-in balanced BST — use a library or implement AVL/Red-Black
//  15. Comparison: < is faster than localeCompare; use < for internal ordering,
//      localeCompare only when locale order is required


//============= 12. TRIES (PREFIX TREES) =========================================

// A TRIE (from "retrieval", pronounced "try") is a tree where each node represents
// a PREFIX of a string, and each EDGE represents a CHARACTER. Strings are stored
// as paths from the root to terminal nodes.
//
// STRUCTURE:
//   - Root: represents the empty string ""
//   - Each node has a Map<character, childNode> (or array for small alphabets)
//   - A node may be marked as END OF WORD (terminal)
//   - A node may store a VALUE (for dictionary/map use)
//
// EXAMPLE — Insert "apple", "app", "apricot", "banana":
//   root
//    ├── a
//    │   ├── p
//    │   │   ├── p (END: "app")
//    │   │   │   └── l
//    │   │   │       └── e (END: "apple")
//    │   │   └── r
//    │   │       └── i
//    │   │           └── c
//    │   │               └── o
//    │   │                   └── t (END: "apricot")
//    └── b
//        └── a
//            └── n
//                └── a
//                    └── n
//                        └── a (END: "banana")
//
// KEY OPERATIONS:
//   - insert(s):        O(L) — walk/create L nodes
//   - search(s):        O(L) — walk L nodes, check END flag
//   - delete(s):        O(L) — walk, unmark END, prune empty nodes bottom-up
//   - prefix(p):        O(L + k) — walk to p's node, DFS collect all terminal descendants
//   - startsWith(p):    O(L) — walk to p's node, check if any terminal descendant exists
//   - longestPrefix(p): O(L) — walk, track last terminal node
//   - allStrings():     O(nL) — DFS all terminal nodes
//   - sorted():         O(nL) — DFS in character order (lexicographic!)
//
// COMPLEXITY:
//   - insert/search/delete: O(L) — independent of n (number of strings)!
//   - prefix search: O(L + k) — k = number of results
//   - space: O(nL * alphabet_factor) — but SHARED PREFIXES reduce space
//   - For a set of strings with common prefixes, trie can be MUCH smaller than hash table
//
// WHY TRIES ARE GREAT FOR STRINGS:
//   - O(L) exact match (independent of n)
//   - O(L + k) prefix search (autocomplete!)
//   - O(L + k) range search (via DFS in character order)
//   - LEXICOGRAPHIC order for free (DFS in sorted character order)
//   - Longest common prefix (LCP) of a set
//   - Space-efficient when strings share prefixes (e.g., URLs, file paths, dictionary words)
//   - Word break / segmentation problems (DP + trie)
//   - Spell check (edit distance on trie)
//   - IP routing (longest prefix match)
//
// WHY TRIES CAN BE BAD:
//   - SPACE: each node has a Map/array of children — for large alphabets (Unicode),
//     memory per node is high (though sparse Maps help)
//   - Worst-case space: O(nL) — no sharing if strings share no prefixes
//   - Slower than hash table for pure exact-match (pointer chasing, cache misses)
//   - Building a trie from a huge dictionary can be memory-intensive
//   - Alphabet size matters: for Unicode (65536+ chars), per-node arrays are wasteful;
//     use Maps (sparse) or compressed tries (radix trees)
//
// VARIANTS:
//   - COMPRESSED TRIE (Radix Tree / Patricia Trie): compress single-child chains
//     — reduces space, O(L) still
//   - TERNARY SEARCH TREE (TST): binary tree of characters — space-efficient
//   - SUFFIX TREE: trie of all suffixes of a text — O(n) build, O(m) substring query
//   - DAWG / Minimal DFA: minimize a trie (merge equivalent subtrees)
//   - AHO-CORASICK AUTOMATON: trie + failure links (multi-pattern search)
//
// PRACTICAL: the go-to for autocomplete, prefix search, IP routing, spell check,
//            word games (Boggle, Scrabble), and DNA sequence indexing.

class TrieNode {
  constructor() {
    this.children = new Map() ;   // char -> TrieNode
    this.isEnd = false ;
    this.value = undefined ;      // optional value for dictionary use
  }
}

class Trie {
  constructor() { this.root = new TrieNode() ; }

  insert(word, value = true) {
    let node = this.root ;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode()) ;
      node = node.children.get(ch) ;
    }
    node.isEnd = true ;
    node.value = value ;
  }

  search(word) {
    let node = this.root ;
    for (const ch of word) {
      if (!node.children.has(ch)) return false ;
      node = node.children.get(ch) ;
    }
    return node.isEnd ;
  }

  getValue(word) {
    let node = this.root ;
    for (const ch of word) {
      if (!node.children.has(ch)) return undefined ;
      node = node.children.get(ch) ;
    }
    return node.isEnd ? node.value : undefined ;
  }

  startsWith(prefix) {
    let node = this.root ;
    for (const ch of prefix) {
      if (!node.children.has(ch)) return false ;
      node = node.children.get(ch) ;
    }
    return true ;   // prefix exists (may or may not be a complete word)
  }

  delete(word) {
    const path = [] ;          // stack of [parent, char] along the path
    let node = this.root ;
    for (const ch of word) {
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

  // All strings with the given prefix — O(L + k)
  prefixSearch(prefix) {
    let node = this.root ;
    for (const ch of prefix) {
      if (!node.children.has(ch)) return [] ;
      node = node.children.get(ch) ;
    }
    const result = [] ;
    const dfs = (n, path) => {
      if (n.isEnd) result.push(path) ;
      for (const [ch, child] of n.children) {
        dfs(child, path + ch) ;
      }
    } ;
    dfs(node, prefix) ;
    return result ;
  }

  // All strings in lexicographic order — O(nL)
  sorted() {
    const result = [] ;
    const dfs = (n, path) => {
      if (n.isEnd) result.push(path) ;
      // Sort children by character for lexicographic order
      const entries = [...n.children.entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0) ;
      for (const [ch, child] of entries) {
        dfs(child, path + ch) ;
      }
    } ;
    dfs(this.root, "") ;
    return result ;
  }

  // Longest common prefix of all strings in the trie
  longestCommonPrefix() {
    let node = this.root ;
    let prefix = "" ;
    while (node.children.size === 1 && !node.isEnd) {
      const [ch, child] = node.children.entries().next().value ;
      prefix += ch ;
      node = child ;
    }
    return prefix ;
  }

  // Longest common prefix of a given set of strings (using the trie)
  longestPrefixOf(word) {
    let node = this.root ;
    let best = 0 ;
    let i = 0 ;
    for (const ch of word) {
      if (!node.children.has(ch)) break ;
      node = node.children.get(ch) ;
      i++ ;
      if (node.isEnd) best = i ;   // last complete word along the path
    }
    return word.slice(0, best) ;
  }
}

const trie = new Trie() ;
["apple", "app", "apricot", "banana", "band", "bandana"].forEach(s => trie.insert(s)) ;
console.log(trie.search("app")) ;          // true
console.log(trie.search("ap")) ;           // false (prefix, not word)
console.log(trie.startsWith("ap")) ;       // true
console.log(trie.prefixSearch("ap")) ;     // ["app", "apple", "apricot"]
console.log(trie.prefixSearch("ban")) ;    // ["banana", "band", "bandana"]
console.log(trie.sorted()) ;               // lexicographic order
console.log(trie.longestCommonPrefix()) ;  // "" (no common prefix across all)
console.log(trie.longestPrefixOf("applepie")) ; // "apple"
console.log(trie.delete("app")) ;          // true
console.log(trie.search("app")) ;          // false
console.log(trie.prefixSearch("ap")) ;     // ["apple", "apricot"]

// Trie with counts (for frequency / autocomplete ranking):
class CountingTrie {
  constructor() {
    this.root = new TrieNode() ;
    this.root.count = 0 ;
  }
  insert(word, weight = 1) {
    let node = this.root ;
    node.count = (node.count || 0) + weight ;
    for (const ch of word) {
      if (!node.children.has(ch)) {
        const child = new TrieNode() ;
        child.count = 0 ;
        node.children.set(ch, child) ;
      }
      node = node.children.get(ch) ;
      node.count = (node.count || 0) + weight ;
    }
    node.isEnd = true ;
    node.value = weight ;
  }
  // Top k completions for a prefix (by count) — O(L + k log k)
  topKPrefix(prefix, k = 10) {
    let node = this.root ;
    for (const ch of prefix) {
      if (!node.children.has(ch)) return [] ;
      node = node.children.get(ch) ;
    }
    const candidates = [] ;
    const dfs = (n, path) => {
      if (n.isEnd) candidates.push({ word: path, count: n.count }) ;
      for (const [ch, child] of n.children) dfs(child, path + ch) ;
    } ;
    dfs(node, prefix) ;
    candidates.sort((a, b) => b.count - a.count) ;
    return candidates.slice(0, k) ;
  }
}
const ct = new CountingTrie() ;
ct.insert("apple", 10) ;
ct.insert("app", 5) ;
ct.insert("apricot", 3) ;
ct.insert("banana", 20) ;
console.log(ct.topKPrefix("ap", 2)) ;   // [{word:"apple",count:10},{word:"app",count:5}]

// Radix Tree (compressed trie) — compress single-child chains to save space:
class RadixNode {
  constructor(prefix = "") {
    this.prefix = prefix ;       // edge label (compressed path)
    this.children = new Map() ;  // first char of child's prefix -> RadixNode
    this.isEnd = false ;
  }
}
class RadixTree {
  constructor() { this.root = new RadixNode() ; }
  insert(word) {
    let node = this.root ;
    let i = 0 ;
    while (i < word.length) {
      const ch = word[i] ;
      if (!node.children.has(ch)) {
        // Create new edge with the rest of the word
        const child = new RadixNode(word.slice(i)) ;
        child.isEnd = true ;
        node.children.set(ch, child) ;
        return ;
      }
      const child = node.children.get(ch) ;
      // Find longest common prefix of word[i..] and child.prefix
      let k = 0 ;
      while (k < child.prefix.length && i + k < word.length && child.prefix[k] === word[i + k]) k++ ;
      if (k < child.prefix.length) {
        // Split the edge
        const split = new RadixNode(child.prefix.slice(0, k)) ;
        child.prefix = child.prefix.slice(k) ;
        split.children.set(child.prefix[0], child) ;
        node.children.set(ch, split) ;
        if (i + k === word.length) {
          split.isEnd = true ;
          return ;
        }
        const remainder = new RadixNode(word.slice(i + k)) ;
        remainder.isEnd = true ;
        split.children.set(word[i + k], remainder) ;
        return ;
      }
      i += k ;
      node = child ;
    }
    node.isEnd = true ;
  }
  search(word) {
    let node = this.root ;
    let i = 0 ;
    while (i < word.length) {
      const ch = word[i] ;
      if (!node.children.has(ch)) return false ;
      node = node.children.get(ch) ;
      if (!word.startsWith(node.prefix, i)) return false ;
      i += node.prefix.length ;
    }
    return node.isEnd ;
  }
}
const radix = new RadixTree() ;
["apple", "app", "apricot", "banana"].forEach(s => radix.insert(s)) ;
console.log(radix.search("app")) ;     // true
console.log(radix.search("ap")) ;      // false
console.log(radix.search("banana")) ;  // true

// Trie Pitfalls:
//   1. Memory: each node with a Map is heavy; for large dictionaries, use arrays
//      (small alphabet) or compressed tries (radix)
//   2. Unicode: iterating a string with for...of yields code points (good); but
//      "ab".length is 2, "😀".length is 2 (surrogate pair) — use Array.from for safety
//   3. Delete must PRUNE empty nodes bottom-up — otherwise memory leaks
//   4. Prefix search must distinguish "prefix exists" (startsWith) from "word exists" (search)
//   5. Root node: don't mark it as end unless empty string is a valid word
//   6. sorted(): DFS must visit children in character order — Map iteration order is
//      insertion order, NOT sorted! Must sort children explicitly.
//   7. Recursion depth: O(L) — for very long strings (L > 10^4), use iterative DFS
//   8. Longest common prefix: must stop at a terminal node (a word can be a prefix of others)
//   9. Case sensitivity: normalize (toLowerCase) for case-insensitive trie
//  10. Space for large alphabets: Map per node is expensive; consider:
//      - Array(26) for lowercase ASCII (faster, but wastes space if sparse)
//      - Sorted array of children (binary search)
//      - Ternary search tree (TST) for space efficiency
//  11. Aho-Corasick is a trie + failure links — use it for MULTI-pattern matching
//  12. Suffix tree is a trie of all suffixes — O(n) space for a text of length n
//  13. Trie is O(L) per operation — INDEPENDENT of the number of words (n)
//  14. For pure exact-match, hash table is faster (cache-friendly, no pointer chasing)
//  15. For sorted iteration, trie is O(nL); BST sorted() is also O(n) after build
//  16. For range queries, trie's DFS is naturally in lexicographic order
//  17. Top-k prefix: collect all matches, sort by weight — O(L + k log k)
//      (or use a max-heap for O(L + k) with heapify)
//  18. Empty string: handle carefully — root as end-of-word or not


//============= 13. TERNARY SEARCH TREES (TSTs) =========================================

// A TERNARY SEARCH TREE (TST) is a hybrid between a BST and a trie:
//   - Each node has THREE children: LESS, EQUAL, GREATER
//   - Each node stores ONE CHARACTER
//   - Strings are stored as paths where the EQUAL branch advances to the next char
//
// STRUCTURE:
//   node = { char, left, mid, right, isEnd, value }
//   - left:    characters LESS than node.char
//   - mid:     characters EQUAL to node.char (advance to next character)
//   - right:   characters GREATER than node.char
//
// EXAMPLE — Insert "apple", "app", "apricot", "banana":
//   (root: 'a')
//     left: null
//     mid: 'p'  (next char after 'a')
//       left: null
//       mid: 'p'  (next char after 'ap')
//         left: null
//         mid: 'l'  (for "apple")
//           mid: 'e' (END: "apple")
//         right: 'r' (for "apricot")
//           mid: 'i' -> 'c' -> 'o' -> 't' (END)
//         (node 'p' itself is END: "app")
//     right: 'b' (for "banana")
//       mid: 'a' -> 'n' -> 'a' -> 'n' -> 'a' (END)
//
// KEY OPERATIONS:
//   - insert(s):        O(L + log n) average — walk chars, BST-like search on siblings
//   - search(s):        O(L + log n) average — independent of alphabet size
//   - prefix(p):        O(L + log n + k) — walk to p's node, DFS collect
//   - sorted():         O(nL) — in-order DFS (mid-order: equal, then mid recursively)
//   - longestPrefix:    O(L + log n)
//
// COMPLEXITY:
//   - Time: O(L + log n) average — L = string length, n = number of strings
//     (The log n factor comes from BST search among siblings at each level)
//   - Worst: O(L + n) per operation if the sibling BSTs are degenerate
//     (use balanced TST or randomize to avoid — or use a trie for O(L) guaranteed)
//   - Space: O(nL) — same as trie but with LESS overhead per node (no Map!)
//     Actually: TST uses 3 pointers per node vs trie's Map (which has more overhead).
//     For large alphabets, TST can be MUCH more space-efficient than trie.
//
// WHY TSTs:
//   - SPACE-EFFICIENT: only 3 pointers per node (vs trie's Map of children)
//   - ALPHABET-INDEPENDENT: handles any character set (Unicode) without a large array
//   - O(L + log n) average — slightly slower than trie's O(L) but MUCH less space
//   - Supports ORDERED operations (sorted iteration, range, predecessor/successor)
//   - Prefix search in O(L + log n + k) — autocomplete-friendly
//   - Easier to implement than a balanced BST for strings (no rotations needed
//     for the average case; can use randomized BST for balance)
//
// WHY NOT TSTs:
//   - O(L + log n) vs trie's O(L) — slightly slower for exact match
//   - Worst case O(L + n) with unbalanced sibling BSTs
//   - Pointer-chasing (3 pointers per node) — cache-unfriendly
//   - Complex to implement correctly (especially delete with pruning)
//   - For small alphabets (DNA: 4 chars), trie with array(4) is faster and simpler
//
// PRACTICAL: used in:
//   - Autocomplete / spell check (with large dictionaries)
//   - IP routing tables
//   - Any string dictionary where SPACE matters and alphabet is large
//   - When you need ORDERED operations but can't afford a full trie
//   - In JavaScript: libraries like "ternary-search-tree" on npm

class TSTNode {
  constructor(char) {
    this.char = char ;
    this.left = null ;   // chars < char
    this.mid = null ;    // chars === char (next character)
    this.right = null ;  // chars > char
    this.isEnd = false ;
    this.value = undefined ;
  }
}

class TernarySearchTree {
  constructor() { this.root = null ; }

  insert(word, value = true) {
    if (word.length === 0) return ;
    this.root = this._insert(this.root, word, 0, value) ;
  }
  _insert(node, word, idx, value) {
    const ch = word[idx] ;
    if (!node) node = new TSTNode(ch) ;
    if (ch < node.char) {
      node.left = this._insert(node.left, word, idx, value) ;
    } else if (ch > node.char) {
      node.right = this._insert(node.right, word, idx, value) ;
    } else {
      // ch === node.char
      if (idx === word.length - 1) {
        node.isEnd = true ;
        node.value = value ;
      } else {
        node.mid = this._insert(node.mid, word, idx + 1, value) ;
      }
    }
    return node ;
  }

  search(word) {
    return this._search(this.root, word, 0) !== null ;
  }
  getValue(word) {
    const node = this._search(this.root, word, 0) ;
    return node ? node.value : undefined ;
  }
  _search(node, word, idx) {
    if (!node) return null ;
    const ch = word[idx] ;
    if (ch < node.char) return this._search(node.left, word, idx) ;
    if (ch > node.char) return this._search(node.right, word, idx) ;
    // ch === node.char
    if (idx === word.length - 1) return node.isEnd ? node : null ;
    return this._search(node.mid, word, idx + 1) ;
  }

  startsWith(prefix) {
    if (prefix.length === 0) return this.root !== null ;
    return this._startsWith(this.root, prefix, 0) ;
  }
  _startsWith(node, prefix, idx) {
    if (!node) return false ;
    const ch = prefix[idx] ;
    if (ch < node.char) return this._startsWith(node.left, prefix, idx) ;
    if (ch > node.char) return this._startsWith(node.right, prefix, idx) ;
    if (idx === prefix.length - 1) return true ;
    return this._startsWith(node.mid, prefix, idx + 1) ;
  }

  prefixSearch(prefix) {
    const result = [] ;
    if (prefix.length === 0) {
      this._collect(this.root, "", result) ;
      return result ;
    }
    // Walk to the node for prefix
    const node = this._findNode(this.root, prefix, 0) ;
    if (!node) return [] ;
    // If the last prefix char is at a node, collect all words with this prefix
    // The node's mid subtree contains continuations; but we also need the node
    // itself if prefix is a complete word.
    // Actually, for TST, after finding the last char node:
    // - If node.isEnd, prefix is a word
    // - node.mid contains all continuations
    // - But we also need to handle the case where prefix continues... wait,
    //   _findNode returns the node whose char is the LAST char of prefix.
    //   Then we collect: if node.isEnd, add prefix; then traverse node.mid for
    //   longer words.
    if (node.isEnd) result.push(prefix) ;
    this._collect(node.mid, prefix, result) ;
    return result ;
  }
  _findNode(node, word, idx) {
    if (!node) return null ;
    const ch = word[idx] ;
    if (ch < node.char) return this._findNode(node.left, word, idx) ;
    if (ch > node.char) return this._findNode(node.right, word, idx) ;
    if (idx === word.length - 1) return node ;
    return this._findNode(node.mid, word, idx + 1) ;
  }
  _collect(node, path, result) {
    if (!node) return ;
    // In-order: left, current, right — but for lexicographic order, we want
    // sorted order: left subtree, current char, right subtree.
    this._collect(node.left, path, result) ;
    if (node.isEnd) result.push(path + node.char) ;
    this._collect(node.mid, path + node.char, result) ;
    this._collect(node.right, path, result) ;
  }

  sorted() {
    const result = [] ;
    this._collect(this.root, "", result) ;
    return result ;
  }

  delete(word) {
    this.root = this._delete(this.root, word, 0) ;
  }
  _delete(node, word, idx) {
    if (!node) return null ;
    const ch = word[idx] ;
    if (ch < node.char) {
      node.left = this._delete(node.left, word, idx) ;
    } else if (ch > node.char) {
      node.right = this._delete(node.right, word, idx) ;
    } else {
      if (idx === word.length - 1) {
        node.isEnd = false ;
        node.value = undefined ;
      } else {
        node.mid = this._delete(node.mid, word, idx + 1) ;
      }
    }
    // Prune empty nodes
    if (!node.left && !node.mid && !node.right && !node.isEnd) return null ;
    return node ;
  }
}

const tst = new TernarySearchTree() ;
["apple", "app", "apricot", "banana", "band", "bandana"].forEach(s => tst.insert(s)) ;
console.log(tst.search("app")) ;         // true
console.log(tst.search("ap")) ;          // false
console.log(tst.startsWith("ap")) ;      // true
console.log(tst.prefixSearch("ap")) ;    // ["app", "apple", "apricot"]
console.log(tst.prefixSearch("ban")) ;   // ["banana", "band", "bandana"]
console.log(tst.sorted()) ;              // lexicographic order
console.log(tst.delete("app")) ;         // (void)
console.log(tst.search("app")) ;         // false
console.log(tst.prefixSearch("ap")) ;    // ["apple", "apricot"]

// TST Pitfalls:
//   1. Unbalanced sibling BSTs -> O(n) per level -> O(L + n) worst
//      -> Randomize insertion order, or use a balanced TST (complex)
//   2. Delete must PRUNE empty nodes — otherwise memory leaks and search bugs
//   3. Prefix search: after finding the prefix's last char node, must collect
//      node.mid (continuations) AND check node.isEnd
//   4. Sorted traversal: in-order on left, current char, right — but MID is
//      recursive (continuation). Order: left, (if isEnd: current), mid, right.
//   5. Root node: the first character of any word is at the root or its siblings
//      (the root is a TSTNode with some char, not a dummy)
//   6. Empty string: handle separately (can't be in a TST without special root)
//   7. Unicode: char comparison with < compares UTF-16 code units — surrogate pairs
//      are 2 units; for proper Unicode, use code points (Array.from(word))
//   8. Case sensitivity: normalize before inserting
//   9. Duplicate insertion: update value/isEnd (or ignore, depending on policy)
//  10. TST is O(L + log n) average — for n huge, log n grows; for small n, great
//  11. Space: 3 pointers per node — for n strings of length L, O(nL) nodes worst
//      but prefix sharing reduces this in practice
//  12. For DNA (alphabet size 4): trie with Array(4) is FASTER and simpler than TST
//  13. For exact-match only: hash table is faster (O(L) vs O(L + log n))
//  14. For prefix-heavy: trie or TST — TST is more space-efficient for large alphabets
//  15. For ordered iteration: TST in-order is O(nL); BST sorted() is O(n) after build
//  16. Randomized TST: use a random priority per node (treap-style) for balance
//  17. For a set of strings with shared prefixes, TST shares prefixes (like trie)
//  18. Comparisons: use < on characters (UTF-16 code units), not localeCompare
//      (localeCompare is slow and locale-dependent)
//  19. TST is NOT the same as a trie — the LEFT/RIGHT branches are BST-style
//      sibling navigation, MID is trie-style continuation
//  20. Deleting a node with children: don't remove the node — just unmark isEnd;
//      only prune if node has no children AND is not end


//============= 14. COMPARING BSTs, TRIES, AND TSTs =========================================

// FEATURE              | BST (balanced)         | TRIE                  | TST
// ---------------------|------------------------|-----------------------|-----------------------
// Exact search         | O(L log n)             | O(L)                  | O(L + log n) avg
// Insert               | O(L log n)             | O(L)                  | O(L + log n) avg
// Delete               | O(L log n)             | O(L)                  | O(L + log n) avg
// Prefix search        | O(L log n + k)         | O(L + k)              | O(L + log n + k)
// Range [lo, hi]       | O(L log n + k)         | O(L + k) (DFS)        | O(L + log n + k)
// Sorted iteration     | O(n) (in-order)        | O(nL) (DFS)           | O(nL) (DFS)
// Min / Max            | O(L log n)             | O(L)                  | O(L + log n)
// Successor/Predecessor| O(L log n)             | O(L) (DFS next)       | O(L + log n)
// Longest common prefix| O(L log n) (2 queries)| O(L)                  | O(L + log n)
// Space                | O(nL) (no sharing)     | O(nL) worst, shared   | O(nL) worst, shared
// Space per node       | 2 pointers + string    | Map of children + flag| 3 pointers + char
// Alphabet-independent | YES                    | NO (Map/array per node)| YES
// Cache-friendly       | moderate               | poor (pointer chasing)| poor
// Implementation       | moderate (AVL/RB)      | simple                | moderate
// Worst case           | O(L log n) balanced    | O(L) guaranteed       | O(L + n) unbalanced
// Prefix-heavy         | SLOW (log n factor)    | FASTEST               | moderate
// Exact-match-heavy    | moderate               | fast (O(L))           | moderate (O(L+log n))
// Memory (large alpha) | moderate               | HIGH (Maps)           | LOW (3 pointers)
// Memory (small alpha) | moderate               | LOW (array)           | moderate
// Autocomplete         | okay (prefix range)    | BEST                  | good
// Sorting strings      | O(nL log n) via sort   | O(nL) DFS            | O(nL) DFS
// DNA (4 chars)        | bad (log n)            | BEST (array(4))       | okay
// Unicode (huge alpha) | good                   | bad (huge Maps)       | BEST
//
// COMPARISON SUMMARY:
//
// BST vs TRIE:
//   - BST:  O(L log n) exact, ordered, space O(nL), alphabet-independent
//   - TRIE: O(L) exact, ordered, space O(nL) with prefix sharing, alphabet-dependent
//   - TRIE wins for: prefix search, exact match (small n), ordered iteration
//   - BST wins for:   large alphabets (Unicode), memory-constrained, arbitrary keys
//   - BST is O(L log n) because each level is a string comparison (O(L)) — slow
//   - TRIE is O(L) because each level is one character — independent of n
//
// TRIE vs TST:
//   - TRIE:  O(L) exact, fast, but Map per node is heavy for large alphabets
//   - TST:   O(L + log n) exact, space-efficient (3 pointers), alphabet-independent
//   - TRIE wins for: small alphabets (DNA, lowercase ASCII), speed-critical
//   - TST wins for:  large alphabets (Unicode), memory-constrained, general strings
//   - TST's log n factor comes from BST-style sibling search
//   - Randomize TST insertion order to keep the log n factor small
//   - For n <= 10^6, log n <= 20 — TST is competitive with trie
//
// BST vs TST:
//   - BST:  O(L log n) exact, string comparisons at each node (O(L) each) -> O(L log n)
//   - TST:  O(L + log n) exact, character comparison at each node (O(1) each) -> O(L + log n)
//   - TST is FASTER than BST for strings because it compares characters, not whole strings
//   - BST stores full strings; TST stores one character per node
//   - TST shares prefixes (like trie); BST does not
//
// DECISION GUIDE:
//   - Exact match only, no order needed:          hash table (O(L) average)
//   - Exact match + order + small alphabet:       trie (O(L))
//   - Exact match + order + large alphabet:       TST (O(L + log n) avg)
//   - Exact match + order + arbitrary keys:       balanced BST (O(L log n))
//   - Prefix search / autocomplete (small alpha): trie
//   - Prefix search / autocomplete (large alpha): TST
//   - Prefix search (few strings):                sorted array + binary search
//   - Memory-constrained:                         TST or radix tree
//   - Speed-critical, small alphabet:             trie with array children
//   - DNA/binary/alphabet <= 26:                  trie
//   - Unicode/general strings:                    TST
//   - Need range + prefix:                        trie or TST (both support)
//   - Need sorted iteration:                      trie or TST (DFS)
//   - Very long strings (L > 100):                TST (trie can use too much memory)
//   - Very many strings (n > 10^6):               trie (O(L) vs TST's O(L + log n))
//   - Text indexing (substring search):           suffix tree / suffix array
//   - Multi-pattern matching:                     Aho-Corasick (trie + failure links)


//============= 15. SUFFIX TREES =========================================

// A SUFFIX TREE is a compressed trie of ALL SUFFIXES of a text. It is one of the
// most powerful data structures for string processing.
//
// DEFINITION:
//   Given a text T of length n, a suffix tree is a COMPRESSED TRIE containing
//   all n suffixes of T (typically T is terminated with a unique sentinel '$').
//
// EXAMPLE — Text = "banana$" (suffixes: "banana$", "anana$", "nana$", "ana$",
// "na$", "a$", "$"):
//
//   root
//    ├── $ (suffix "$" — leaf)
//    ├── a
//    │   ├── $ (suffix "a$" — leaf)
//    │   └── n
//    │       ├── a
//    │       │   ├── $ (suffix "ana$" — leaf)
//    │       │   └── n
//    │       │       └── a$ (suffix "anana$" — leaf)
//    │       └── ... (other suffixes)
//    ├── b
//    │   └── a
//    │       └── n
//    │           └── a
//    │               └── n
//    │                   └── a$ (suffix "banana$" — leaf)
//    └── n
//        ├── a
//        │   ├── $ (suffix "na$" — leaf)
//        │   └── n
//        │       └── a$ (suffix "nana$" — leaf)
//        └── ... (other suffixes)
//
// KEY PROPERTIES:
//   - Size: O(n) nodes and edges (for text of length n) — despite representing n
//     suffixes! The compression (each edge is a substring, not a single char) is key.
//   - Build: O(n) with Ukkonen's algorithm (complex); O(n log n) with simpler methods
//     (build suffix array + LCP, then convert to suffix tree)
//   - All suffixes share prefixes — compressed edges store the shared part once
//
// OPERATIONS:
//   - search(pattern):    O(m) — walk the tree following pattern characters.
//                         If a path exists, the pattern is a substring of the text.
//   - find all occurrences: O(m + k) — walk to pattern's node, then list all leaves
//                         in its subtree (each leaf is a suffix starting position).
//   - longest repeated substring:  O(n) — deepest internal node.
//   - longest common substring of two texts: O(n1 + n2) — generalized suffix tree.
//   - longest palindrome:  O(n) — for T + reverse(T).
//   - count occurrences:   O(m + k) — number of leaves in pattern's subtree.
//   - longest common prefix (LCP) of two suffixes: O(1) — via LCA (lowest common
//     ancestor) preprocessing (optional).
//   - all suffixes sorted:  O(n) — in-order traversal (suffix array for free).
//
// COMPLEXITY:
//   - Build:    O(n) with Ukkonen's algorithm (complex, error-prone)
//               O(n log n) simpler (build suffix array, then LCP, then tree)
//   - Space:    O(n) — ~2n nodes, each with edge labels (start, end) in the text
//               (edge labels are substrings, not copied strings — pointers into text)
//   - Search:   O(m) — independent of n!
//   - All occurrences: O(m + k) — k = number of occurrences
//
// WHY SUFFIX TREES ARE POWERFUL:
//   - O(m) substring search — independent of text length (after O(n) build)
//   - Many string problems reduce to simple tree traversals:
//     * longest repeated substring (deepest internal node)
//     * longest common substring (deepest common node of two texts' suffix trees)
//     * longest palindrome (T + reverse(T) suffix tree)
//     * pattern matching (walk the tree)
//     * number of occurrences (count leaves in subtree)
//   - Multiple pattern queries on the SAME text are all O(m) — preprocess once!
//
// WHY SUFFIX TREES ARE RARELY USED IN PRACTICE:
//   - Ukkonen's algorithm is notoriously complex to implement correctly
//   - Large constant factors (memory, pointer chasing)
//   - Suffix ARRAY is simpler, more memory-efficient, and nearly as fast
//     (O(m log n) query vs O(m) — but O(m log n) is often fine)
//   - Suffix AUTOMATON is smaller (O(n) space, often less than suffix tree)
//   - In JavaScript: no built-in, and pure-JS suffix tree is memory-heavy
//   - Libraries exist ("suffix-tree" npm) but suffix array is more common
//
// PRACTICAL USES (historically and still conceptually):
//   - Bioinformatics: genome indexing (though suffix arrays/ FM-index dominate now)
//   - Text editors / search: substring queries
//   - Compression: Burrows-Wheeler Transform uses suffix sorting
//   - Data compression: LZ77 / LZ78 / LZW are related
//   - Plagiarism detection
//   - Computational biology: multiple sequence alignment
//
// NOTE: In modern practice, SUFFIX ARRAYS (with LCP and binary search) or
//       FM-INDEXES (based on BWT and rank/select) have largely replaced suffix
//       trees for most applications. Suffix trees remain important conceptually
//       and in some specialized bioinformatics applications.
//
// IMPLEMENTATION SKETCH (simplified — not Ukkonen's O(n) build, but a naive
// O(n²) build for pedagogical purposes; real implementation should use Ukkonen
// or suffix-array-to-suffix-tree conversion):

class SuffixTreeNode {
  constructor() {
    this.children = new Map() ;   // char -> SuffixTreeNode
    this.start = -1 ;             // leaf: starting position of suffix in text
    this.isEnd = false ;          // true if this node ends a suffix
  }
}

// NAIVE suffix tree build — O(n²) time, O(n²) space in the worst case
// (This is NOT Ukkonen's algorithm; it's pedagogical only.)
// For real use, implement Ukkonen's O(n) algorithm or build a suffix array instead.
class NaiveSuffixTree {
  constructor(text) {
    this.text = text + "$" ;      // append unique sentinel
    this.n = this.text.length ;
    this.root = new SuffixTreeNode() ;
    // Insert every suffix into a trie (no compression here — this is a suffix trie,
    // not a suffix tree; compression would merge single-child chains.)
    for (let i = 0; i < this.n; i++) {
      let node = this.root ;
      for (let j = i; j < this.n; j++) {
        const ch = this.text[j] ;
        if (!node.children.has(ch)) {
          node.children.set(ch, new SuffixTreeNode()) ;
        }
        node = node.children.get(ch) ;
      }
      node.isEnd = true ;
      node.start = i ;
    }
  }
  // Search pattern: O(m) for suffix TREE (compressed); O(m) for suffix TRIE too
  // (but trie has O(n²) space — this demo is for illustration only)
  search(pattern) {
    let node = this.root ;
    for (const ch of pattern) {
      if (!node.children.has(ch)) return false ;
      node = node.children.get(ch) ;
    }
    return true ;   // path exists -> pattern is a substring
  }
  // All occurrences: walk to pattern's node, collect all leaf starts in subtree
  findAllOccurrences(pattern) {
    let node = this.root ;
    for (const ch of pattern) {
      if (!node.children.has(ch)) return [] ;
      node = node.children.get(ch) ;
    }
    const results = [] ;
    const dfs = (n) => {
      if (n.isEnd) results.push(n.start) ;
      for (const child of n.children.values()) dfs(child) ;
    } ;
    dfs(node) ;
    return results.sort((a, b) => a - b) ;
  }
  // Count occurrences of pattern (number of leaves in pattern's subtree)
  countOccurrences(pattern) {
    return this.findAllOccurrences(pattern).length ;
  }
  // Longest repeated substring — deepest internal node (node with >= 2 leaves)
  // Naive: find the deepest node whose subtree has >= 2 leaves
  longestRepeatedSubstring() {
    let best = { length: 0, substring: "" } ;
    const dfs = (node, path) => {
      if (node.isEnd && node.children.size === 0) return 1 ;   // leaf
      let leafCount = 0 ;
      for (const [ch, child] of node.children) {
        leafCount += dfs(child, path + ch) ;
      }
      // Internal node (not root) with >= 2 leaves -> repeated substring candidate
      if (node !== this.root && leafCount >= 2 && path.length > best.length) {
        best = { length: path.length, substring: path } ;
      }
      return leafCount ;
    } ;
    dfs(this.root, "") ;
    return best ;
  }
}

// WARNING: The class above is a SUFFIX TRIE (not compressed) — O(n²) space in
// the worst case (e.g., "aaaa...a" creates n(n+1)/2 nodes).
// A true suffix TREE (compressed) has O(n) space, but building it requires
// Ukkonen's algorithm or suffix-array conversion. For real use in JS, use a
// suffix array (Section 16) which is simpler and more practical.

// DEMO — Suffix TRIE for small texts (pedagogical):
const st = new NaiveSuffixTree("banana") ;
console.log(st.search("ana")) ;              // true
console.log(st.search("banana")) ;           // true
console.log(st.search("xyz")) ;              // false
console.log(st.findAllOccurrences("ana")) ;  // [1, 3]  (positions in "banana")
console.log(st.countOccurrences("na")) ;     // 2 (positions 2, 4)
console.log(st.longestRepeatedSubstring()) ; // { length: 3, substring: "ana" }

// Suffix Tree Pitfalls:
//   1. Naive suffix trie is O(n²) space — must use compression (suffix tree) or suffix array
//   2. Ukkonen's algorithm is O(n) but complex — many bugs in implementation
//   3. Sentinel character: MUST be unique (not in alphabet) — ensures each suffix ends
//      at a leaf and no suffix is a prefix of another
//   4. Edge labels are (start, end) indices into the text — don't copy strings
//   5. In JS, strings are immutable — substrings via indices work; be careful with slicing
//   6. Unicode: suffix tree over code units may split surrogate pairs — use code points
//   7. Generalized suffix tree (multiple texts): use a UNIQUE sentinel per text
//   8. Longest repeated substring: deepest INTERNAL node (with >= 2 leaves) — not a leaf
//   9. Longest common substring of two texts: deepest node with leaves from BOTH texts
//  10. Longest palindrome: build suffix tree of T + "#" + reverse(T); find longest
//      common substring with leaves from both sides
//  11. Suffix tree can be converted to suffix array (in-order traversal of leaves) —
//      suffix array is more practical in most languages
//  12. Suffix array + LCP array gives similar functionality to suffix tree —
//      often preferred (simpler, less memory)
//  13. FM-index (based on Burrows-Wheeler Transform) is the modern compressed index
//      — used by Bowtie, BWA, bowtie2 in bioinformatics
//  14. In JS: no built-in suffix tree; for real use, implement suffix array
//      (Section 16) or use a library
//  15. Suffix tree is O(m) query — suffix array with binary search is O(m log n);
//      for very long patterns (m > log n), suffix tree is faster
//  16. Suffix tree memory: ~2n nodes, each with Map of children (heavy in JS) —
//      suffix array uses ~n integers (Int32Array) — much lighter
//  17. Suffix automaton (Section 17) is another O(n)-space structure with O(m) query
//      — often simpler than suffix tree
//  18. Real-world: suffix trees used in compression (BWT), bioinformatics,
//      and as a building block for other string algorithms
//  19. For many pattern queries on the same text, preprocess with suffix array/tree
//  20. For a SINGLE pattern query, KMP is simpler and faster (O(n + m))


//============= 16. SUFFIX ARRAYS (PRACTICAL ALTERNATIVE TO SUFFIX TREES) =========================================

// A SUFFIX ARRAY is a sorted array of all suffixes of a text (by their starting indices).
// It is simpler, more memory-efficient, and nearly as powerful as a suffix tree.
//
// DEFINITION:
//   Given text T of length n, the suffix array SA is an array of indices [0..n-1]
//   such that suffixes T[SA[0]..], T[SA[1]..], ..., T[SA[n-1]..] are in
//   lexicographic order.
//
// EXAMPLE — Text = "banana":
//   Suffixes:
//     0: banana
//     1: anana
//     2: nana
//     3: ana
//     4: na
//     5: a
//   Sorted suffixes:
//     5: a
//     3: ana
//     1: anana
//     0: banana
//     4: na
//     2: nana
//   Suffix array SA = [5, 3, 1, 0, 4, 2]
//
// OPERATIONS:
//   - Build:  O(n log n) — simple prefix-doubling; O(n) with SA-IS (complex)
//   - Search(pattern): O(m log n) — binary search the suffix array (compare pattern
//     with suffix at SA[mid])
//   - All occurrences: O(m log n + k) — binary search for range, list k results
//   - Longest common prefix (LCP) of adjacent suffixes: LCP array (Kasai's O(n) algorithm)
//   - Longest repeated substring: max LCP value
//   - Longest common substring of two texts: via generalized suffix array
//   - Number of occurrences: O(m log n) — range size from binary search
//   - Suffix array + LCP = SUFFIX TREE functionality with less space
//
// COMPLEXITY:
//   - Build:  O(n log n) simple (prefix doubling), O(n) with SA-IS
//   - Space:  O(n) integers — much less than suffix tree's O(n) nodes (Maps/pointers)
//   - Search: O(m log n) — m = pattern length, n = text length
//   - All occurrences: O(m log n + k)
//
// WHY SUFFIX ARRAYS BEAT SUFFIX TREES IN PRACTICE:
//   - MUCH SIMPLER to implement (prefix doubling is ~20 lines)
//   - MUCH LESS MEMORY (integers, not tree nodes with Maps)
//   - Cache-friendly (contiguous array of integers)
//   - O(m log n) search is fast enough for almost all applications
//   - O(n) build with SA-IS is possible (though complex)
//   - Suffix array + LCP array can simulate most suffix tree operations
//   - Used by: bowtie, BWA (bioinformatics), FM-index, compression tools
//
// PRACTICAL USES:
//   - Bioinformatics (genome indexing)
//   - Full-text search (FM-index, BWT-based)
//   - Data compression (BWT, LZ77)
//   - Plagiarism detection
//   - Longest common substring / repeated substring
//   - Pattern matching in large texts
//   - In JavaScript: implement prefix-doubling or use a library

// DEMO — Suffix Array (prefix doubling, O(n log n)):

function buildSuffixArray(text) {
  const n = text.length ;
  // Initial ranks: character code
  let sa = Array.from({ length: n }, (_, i) => i) ;
  let rank = new Array(n) ;
  for (let i = 0; i < n; i++) rank[i] = text.charCodeAt(i) ;
  let k = 1 ;
  while (k < n) {
    // Sort by (rank[i], rank[i+k]) — use comparison-based sort for clarity
    // (For O(n log n), use radix sort on the pairs)
    const compare = (i, j) => {
      if (rank[i] !== rank[j]) return rank[i] - rank[j] ;
      const ri = i + k < n ? rank[i + k] : -1 ;
      const rj = j + k < n ? rank[j + k] : -1 ;
      return ri - rj ;
    } ;
    sa.sort(compare) ;
    // Recompute ranks
    const newRank = new Array(n) ;
    newRank[sa[0]] = 0 ;
    for (let i = 1; i < n; i++) {
      newRank[sa[i]] = newRank[sa[i - 1]] + (compare(sa[i - 1], sa[i]) !== 0 ? 1 : 0) ;
    }
    rank = newRank ;
    if (rank[sa[n - 1]] === n - 1) break ;   // all distinct ranks
    k *= 2 ;
  }
  return sa ;
}
console.log(buildSuffixArray("banana")) ;   // [5, 3, 1, 0, 4, 2]
console.log(buildSuffixArray("abab")) ;     // [2, 0, 3, 1]

// Search pattern in suffix array — O(m log n)
function suffixArraySearch(text, sa, pattern) {
  const m = pattern.length ;
  const n = text.length ;
  let lo = 0, hi = n - 1 ;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1) ;
    const cmp = text.slice(sa[mid], sa[mid] + m).localeCompare(pattern) ;
    if (cmp === 0) return sa[mid] ;
    if (cmp < 0) lo = mid + 1 ;
    else hi = mid - 1 ;
  }
  return -1 ;
}
console.log(suffixArraySearch("banana", buildSuffixArray("banana"), "ana")) ; // 3

// All occurrences of pattern via suffix array — O(m log n + k)
function suffixArrayAllOccurrences(text, sa, pattern) {
  const m = pattern.length ;
  const n = text.length ;
  // Find leftmost index where suffix >= pattern
  let lo = 0, hi = n ;
  while (lo < hi) {
    const mid = (lo + hi) >> 1 ;
    const suffix = text.slice(sa[mid], sa[mid] + m) ;
    if (suffix < pattern) lo = mid + 1 ;
    else hi = mid ;
  }
  const left = lo ;
  // Find rightmost index where suffix starts with pattern
  lo = left ; hi = n ;
  while (lo < hi) {
    const mid = (lo + hi) >> 1 ;
    const suffix = text.slice(sa[mid], sa[mid] + m) ;
    if (suffix <= pattern + "\uffff") lo = mid + 1 ;
    else hi = mid ;
  }
  const right = lo ;
  const results = [] ;
  for (let i = left; i < right; i++) results.push(sa[i]) ;
  return results.sort((a, b) => a - b) ;
}
const sa = buildSuffixArray("banana") ;
console.log(suffixArrayAllOccurrences("banana", sa, "ana")) ; // [1, 3]

// LCP array (Kasai's algorithm) — O(n)
function buildLCPArray(text, sa) {
  const n = text.length ;
  const rank = new Array(n) ;
  for (let i = 0; i < n; i++) rank[sa[i]] = i ;
  const lcp = new Array(n).fill(0) ;
  let h = 0 ;
  for (let i = 0; i < n; i++) {
    if (rank[i] > 0) {
      const j = sa[rank[i] - 1] ;
      while (i + h < n && j + h < n && text[i + h] === text[j + h]) h++ ;
      lcp[rank[i]] = h ;
      if (h > 0) h-- ;
    }
  }
  return lcp ;
}
console.log(buildLCPArray("banana", sa)) ;   // [0, 1, 3, 0, 0, 2]

// Longest repeated substring via LCP array
function longestRepeatedSubstring(text) {
  const sa = buildSuffixArray(text) ;
  const lcp = buildLCPArray(text, sa) ;
  let maxLen = 0, maxIdx = -1 ;
  for (let i = 1; i < lcp.length; i++) {
    if (lcp[i] > maxLen) { maxLen = lcp[i] ; maxIdx = i ; }
  }
  return { length: maxLen, substring: text.slice(sa[maxIdx], sa[maxIdx] + maxLen) } ;
}
console.log(longestRepeatedSubstring("banana")) ;  // { length: 3, substring: "ana" }
console.log(longestRepeatedSubstring("ababa")) ;   // { length: 3, substring: "aba" }

// Suffix Array Pitfalls:
//   1. Prefix-doubling O(n log n) sort: use radix sort for O(n log n) total; JS sort
//      with comparator is O(n log n) per iteration -> O(n log² n) total
//   2. Kasai's LCP: must handle rank[i] === 0 (first suffix) — lcp[0] = 0
//   3. Binary search: "suffix < pattern" comparison — compare at most m chars
//      (optimization: compare using slice and localeCompare for simplicity, but
//       character-by-character is faster)
//   4. Sentinel character: for suffix array, sentinel is optional but helps
//      distinguish suffixes (e.g., "a" vs "aa")
//   5. Unicode: charCodeAt uses UTF-16 code units — for proper Unicode, use
//      codePointAt or convert to an array of code points
//   6. Memory: O(n) integers — much less than suffix tree but still significant
//      for huge texts (n = 10^9 -> 4 GB for Int32Array)
//   7. SA-IS algorithm (O(n)) is complex — prefix doubling is simpler and fast enough
//   8. Suffix array + LCP + RMQ gives O(1) LCP queries between any two suffixes
//      (sparse table for range minimum on LCP array)
//   9. Generalization: concatenate texts with unique sentinels for multi-text queries
//  10. FM-index (based on BWT) is the modern compressed index — supports O(m) query
//      with O(n) bits space (used by Bowtie, BWA)
//  11. In JS, for n > 10^6, prefix-doubling with Array.sort may be slow —
//      use typed arrays and radix sort, or a library
//  12. Suffix array search: if the pattern is shorter than the suffix, compare
//      only m chars (don't compare the full suffix)
//  13. For all occurrences, find the range [left, right) where suffixes start with
//      pattern — both binary searches must use the same comparison semantics
//  14. Suffix array is O(n log n) to build; for ONE pattern query on a static text,
//      KMP O(n + m) may be faster overall (build cost amortizes only over many queries)
//  15. For real bioinformatics-scale indexing, FM-index / BWT is used, not plain
//      suffix arrays, because of memory and cache efficiency


//============= 17. SUFFIX AUTOMATON (CONCEPTUAL) =========================================

// A SUFFIX AUTOMATON (also called DAWG — Directed Acyclic Word Graph) is a minimal
// DFA recognizing all suffixes of a text. It has O(n) states (at most 2n-1) and
// O(n) transitions — smaller than a suffix tree.
//
// KEY PROPERTIES:
//   - O(n) states and transitions — the SMALLEST automaton for all suffixes
//   - O(n) build time (online — add characters one by one)
//   - O(m) pattern query — walk the automaton
//   - Each state represents an EQUIVALENCE CLASS of substrings with the same set
//     of end positions (endpos set)
//   - The length of the longest substring represented by a state is `len[state]`
//   - The suffix link (link[state]) points to the state representing the longest
//     proper suffix of the substrings in `state` that has a different endpos set
//
// OPERATIONS:
//   - Build: O(n) — online, character by character
//   - Search(pattern): O(m) — walk transitions; if path exists, pattern is a substring
//   - Count occurrences: each state stores `occ` count (propagate via suffix links)
//   - First occurrence: min end position in the state's endpos set
//   - Longest common substring of two texts: build for one, traverse with the other
//   - Number of distinct substrings: sum of (len[state] - len[link[state]]) over states
//   - k-th smallest substring: DP on the automaton
//
// WHY SUFFIX AUTOMATON:
//   - SMALLEST structure for substring queries — O(n) states, often fewer than suffix tree
//   - Simple to build (online, no Ukkonen complexity)
//   - O(m) query — same as suffix tree
//   - Counts occurrences naturally (via endpos propagation)
//   - Used in: competitive programming, string algorithms, DNA analysis
//
// WHY NOT SUFFIX AUTOMATON:
//   - Less intuitive than suffix tree/array
//   - Not a tree — transitions can point to earlier states (DAG)
//   - Fewer textbook descriptions than suffix trees
//   - In practice, suffix arrays are more commonly used (simpler)
//
// DEMO — Suffix Automaton (simplified):

class SuffixAutomatonState {
  constructor() {
    this.len = 0 ;              // max length of substrings in this state
    this.link = -1 ;            // suffix link (index of another state)
    this.next = new Map() ;     // char -> state index
    this.occ = 1 ;              // occurrence count (for counting)
  }
}

class SuffixAutomaton {
  constructor() {
    this.states = [new SuffixAutomatonState()] ;
    this.last = 0 ;             // index of the state for the whole text so far
  }
  extend(ch) {
    const cur = this.states.length ;
    this.states.push(new SuffixAutomatonState()) ;
    this.states[cur].len = this.states[this.last].len + 1 ;
    let p = this.last ;
    while (p !== -1 && !this.states[p].next.has(ch)) {
      this.states[p].next.set(ch, cur) ;
      p = this.states[p].link ;
    }
    if (p === -1) {
      this.states[cur].link = 0 ;
    } else {
      const q = this.states[p].next.get(ch) ;
      if (this.states[p].len + 1 === this.states[q].len) {
        this.states[cur].link = q ;
      } else {
        // Clone state q
        const clone = this.states.length ;
        this.states.push(new SuffixAutomatonState()) ;
        this.states[clone].len = this.states[p].len + 1 ;
        this.states[clone].next = new Map(this.states[q].next) ;
        this.states[clone].link = this.states[q].link ;
        this.states[clone].occ = 0 ;   // clones don't represent new occurrences
        while (p !== -1 && this.states[p].next.get(ch) === q) {
          this.states[p].next.set(ch, clone) ;
          p = this.states[p].link ;
        }
        this.states[q].link = clone ;
        this.states[cur].link = clone ;
      }
    }
    this.last = cur ;
  }
  build(text) {
    for (const ch of text) this.extend(ch) ;
  }
  contains(pattern) {
    let state = 0 ;
    for (const ch of pattern) {
      if (!this.states[state].next.has(ch)) return false ;
      state = this.states[state].next.get(ch) ;
    }
    return true ;
  }
  countOccurrences(pattern) {
    let state = 0 ;
    for (const ch of pattern) {
      if (!this.states[state].next.has(ch)) return 0 ;
      state = this.states[state].next.get(ch) ;
    }
    // Propagate counts via suffix links (in decreasing len order)
    const sorted = this.states.map((s, i) => i).sort((a, b) => this.states[b].len - this.states[a].len) ;
    const occ = this.states.map(s => s.occ) ;
    for (const v of sorted) {
      const link = this.states[v].link ;
      if (link > 0) occ[link] += occ[v] ;
    }
    return occ[state] ;
  }
  // Number of distinct substrings
  countDistinctSubstrings() {
    let total = 0 ;
    for (let i = 1; i < this.states.length; i++) {
      total += this.states[i].len - this.states[this.states[i].link].len ;
    }
    return total ;
  }
}
const sam = new SuffixAutomaton() ;
sam.build("banana") ;
console.log(sam.contains("ana")) ;            // true
console.log(sam.contains("xyz")) ;            // false
console.log(sam.countOccurrences("ana")) ;    // 2
console.log(sam.countDistinctSubstrings()) ;  // 15 distinct substrings of "banana"

// Suffix Automaton Pitfalls:
//   1. Clone states: must copy `next` and `link`, set `occ = 0` (clones don't add occurrences)
//   2. Occurrence counting: propagate `occ` via suffix links in DECREASING `len` order
//      (topological order of the DAG)
//   3. The root (state 0) has link = -1 and len = 0
//   4. The `len` of a state is the MAX length of substrings it represents;
//      the MIN length is len[link[state]] + 1
//   5. Number of states: at most 2n - 1 (n = text length) — O(n)
//   6. Number of transitions: O(n * alphabet) worst, O(n) typical
//   7. For multiple pattern queries on the same text, preprocess once
//   8. In JS, Map per state is heavy — for large n (10^6), use typed arrays
//      with a fixed alphabet (e.g., 26 for lowercase)
//   9. Unicode: iterating with for...of yields code points; charCodeAt yields units —
//      be consistent
//  10. For longest common substring of two texts: build SAM for one, then traverse
//      with the other (maintain current state and matched length)
//  11. For k-th smallest substring: DP count paths from each state, then walk
//  12. Suffix automaton is a DAG (transitions go to states with larger `len`),
//      not a tree — recursion on transitions may revisit states
//  13. For sorting substrings or lexicographic order, use DFS on the DAG
//  14. In practice, suffix arrays are simpler and more common in JS;
//      suffix automaton is for competitive programming / specialized needs
//  15. The suffix automaton's states correspond to equivalence classes of
//      substrings by their `endpos` set — the theory is elegant but abstract


//============= 18. COMMON PITFALLS (ALL STRING ALGORITHMS) =========================================

// 1.  NAIVE MATCHING ON ADVERSARIAL INPUT: "aaaa...ab" in "aaaa...a" -> O(nm)
// 2.  KMP LPS OFF-BY-ONE: lps[0] must be 0; fallback uses lps[len-1], not lps[len]
// 3.  KMP AFTER MATCH: set j = lps[j-1] for overlapping; j = 0 for non-overlapping
// 4.  KMP OUTER LOOP: check match before mismatch fallback (order matters)
// 5.  BOYER-MOORE BAD-CHAR SHIFT CAN BE NEGATIVE: clamp to >= 1
// 6.  BOYER-MOORE GOOD-SUFFIX TABLE: notoriously bug-prone; test with "aaa" patterns
// 7.  BOYER-MOORE OVERLAPPING: full BM may miss overlaps; Horspool is simpler
// 8.  RABIN-KARP HASH COLLISION: always verify character-by-character on hash match
// 9.  RABIN-KARP BASE: must be > alphabet size; 256 for ASCII, 65536 for Unicode
// 10. RABIN-KARP MODULO: use large prime (10^9+7); normalize negative mod
// 11. RABIN-KARP OVERFLOW: in JS, numbers > 2^53 lose precision; use Math.imul or BigInt
// 12. DFA ALPHABET: build cost O(m|Σ|) — for Unicode (65536+), use KMP instead
// 13. DFA STATE m TRANSITION: must use failure link — else miss overlapping matches
// 14. Z-ALGORITHM: z[0] is typically 0 (not n); use pattern + "$" + text for search
// 15. SUFFIX TREE NAIVE BUILD: O(n²) — use Ukkonen O(n) or suffix array instead
// 16. SUFFIX TREE SENTINEL: must be unique (not in alphabet) — else suffix is prefix
// 17. SUFFIX ARRAY BUILD: prefix-doubling with JS sort is O(n log² n) — use radix
// 18. SUFFIX ARRAY LCP: Kasai's algorithm — lcp[0] = 0; handle rank[i] === 0
// 19. SUFFIX ARRAY BINARY SEARCH: compare only m chars (not full suffix)
// 20. TRIE DELETE: must prune empty nodes bottom-up — else memory leak
// 21. TRIE SORTED(): Map iteration is insertion order, NOT sorted — sort children
// 22. TRIE MEMORY: Map per node is heavy for large alphabets — use TST or radix tree
// 23. TRIE UNICODE: for...of yields code points (good); .length counts UTF-16 units
// 24. TST UNBALANCED: sibling BSTs degrade to O(n) — randomize insertion order
// 25. TST PREFIX: after finding prefix node, check isEnd AND collect mid subtree
// 26. TST SORTED: in-order must visit left, current, mid, right (not just left/right)
// 27. TST DELETE: must prune empty nodes (no children, not isEnd)
// 28. STRING BST: O(L log n) — each comparison is O(L); trie is O(L)
// 29. STRING BST PREFIX: range [p, p+"\uffff") works for ASCII, not Unicode
// 30. STRING BST LOCALE: < uses code unit order, not locale order — use localeCompare
// 31. HASH TABLE FOR STRINGS: NO prefix/range queries — use trie/TST/BST
// 32. STRING HASH FUNCTION: sum of char codes collides anagrams — use polynomial
// 33. STRING HASH FUNCTION: base must be prime/odd; 31 or 33 is good
// 34. STRING HASH FUNCTION: Unicode — charCodeAt gives UTF-16 units (surrogates = 2)
// 35. HASH FLOODING: adversarial strings can force collisions — use SipHash
// 36. AHO-CORASICK: build failure links via BFS; merge outputs from failure nodes
// 37. AHO-CORASICK: report ALL matches at each position (multiple patterns can end)
// 38. Z-ALGORITHM: careful with z[i] when i <= r — use min(r - i + 1, z[i - l])
// 39. EMPTY PATTERN: handle m === 0 separately (match at every position or just 0)
// 40. PATTERN LONGER THAN TEXT: return [] early (avoid out-of-bounds)
// 41. CASE SENSITIVITY: "Apple" !== "apple" — normalize (toLowerCase) if needed
// 42. UNICODE: JS strings are UTF-16 — emoji are 2 code units; use codePointAt
// 43. REGEX CATASTROPHIC BACKTRACKING: avoid (a+)+ on long strings — use linear algorithms
// 44. INDEXOF PERFORMANCE: V8's indexOf is fast in practice but NOT guaranteed O(n+m)
//     — for adversarial input or guaranteed linear, use KMP
// 45. STRING IMMUTABILITY: JS strings are immutable — slicing creates new strings
//     — for large texts, avoid repeated slice() in loops (use indices)
// 46. MEMORY FOR SUFFIX STRUCTURES: suffix tree/array/automaton are O(n) — for
//     n = 10^9 (1 GB text), you need ~4-12 GB RAM — use FM-index or external algorithms
// 47. MULTIPLE PATTERNS: naive/KMP per pattern is O(k(n+m)); Aho-Corasick is O(n + m_total + z)
// 48. STREAMING: naive/KMP carry state; Boyer-Moore needs full text (reverse scan)
// 49. ROLLING HASH: must compute base^(m-1) mod once — not per shift
// 50. SUFFIX AUTOMATON: clone states have occ = 0; propagate counts in decreasing len order


//============= 19. QUICK REFERENCE: STRING ALGORITHMS =========================================

// ALGORITHM          | PREPROCESS | SEARCH (avg) | SEARCH (worst) | SPACE      | USE CASE
// -------------------|------------|--------------|----------------|------------|------------------------------
// Naive              | O(1)       | O(nm)        | O(nm)          | O(1)       | tiny patterns; teaching
// KMP                | O(m)       | O(n+m)       | O(n+m)         | O(m)       | guaranteed linear; streaming
// Z-algorithm        | O(m)       | O(n+m)       | O(n+m)         | O(m+n)     | LCP; pattern matching
// Rabin-Karp         | O(m)       | O(n+m)       | O(nm)          | O(1)       | multi-pattern; 2D; rolling hash
// Boyer-Moore        | O(m+|Σ|)   | O(n/m)       | O(nm)          | O(m+|Σ|)   | fastest in practice
// BM-Horspool        | O(m+|Σ|)   | O(n)         | O(nm)          | O(m+|Σ|)   | simpler BM variant
// DFA                | O(m|Σ|)    | O(n)         | O(n)           | O(m|Σ|)    | many texts, same pattern
// Aho-Corasick       | O(m_total) | O(n+z)       | O(n+z)         | O(m_total) | MULTIPLE patterns
// Suffix Tree        | O(n)       | O(m)         | O(m)           | O(n)       | many queries, same text
// Suffix Array       | O(n log n) | O(m log n)   | O(m log n)     | O(n)       | practical text index
// Suffix Automaton   | O(n)       | O(m)         | O(m)           | O(n)       | smallest substring index
// Trie               | O(nL)      | O(L)         | O(L)           | O(nL)      | prefix search, autocomplete
// TST                | O(nL)      | O(L+log n)   | O(L+n)         | O(nL)      | space-efficient prefix search
// String BST         | O(nL log n)| O(L log n)   | O(L n)         | O(nL)      | ordered string ops
// String Hash Table  | O(nL)      | O(L)         | O(nL)          | O(nL)      | exact match only
//
// WHEN TO USE WHAT:
//   - Single pattern, single text, guaranteed linear:    KMP
//   - Single pattern, single text, fastest in practice:  Boyer-Moore
//   - Multiple patterns, single text:                    Aho-Corasick
//   - Many queries on same text:                         suffix array/tree/automaton
//   - Prefix search / autocomplete:                      trie (small alpha) or TST (large alpha)
//   - Ordered string dictionary:                         TST / balanced BST
//   - Exact match only:                                  hash table / Map / Set
//   - Rolling hash / 2D matching:                        Rabin-Karp
//   - Streaming / online:                                KMP (carry state)
//   - Bioinformatic indexing:                            suffix array / FM-index (BWT)
//   - Memory-constrained:                                TST or suffix array (not tree)
//   - DNA / small alphabet:                              trie with array children
//   - Unicode / large alphabet:                          TST or suffix array
//   - Longest common prefix/prefix queries:              trie, Z-algorithm, suffix array+LCP
//   - Longest repeated substring:                        suffix array + LCP
//   - Longest palindrome:                                suffix tree of T + reverse(T)
//   - Text compression (BWT/LZ):                         suffix array / suffix automaton
//
// JAVASCRIPT BUILT-INS:
//   - str.indexOf(pattern)       — naive-ish optimized; not guaranteed O(n+m)
//   - str.includes(pattern)      — same as indexOf >= 0
//   - str.startsWith/endsWith    — prefix/suffix check
//   - str.search(regex)          — regex-based (can be slow on adversarial input)
//   - str.match/matchAll         — regex matches
//   - str.split/replace          — pattern-based operations
//   - new Set(arr) / Map         — hash tables for strings (SipHash in V8)
//   - No built-in trie, TST, suffix array, KMP, Boyer-Moore, Aho-Corasick
//     -> implement yourself or use npm libraries
//
// NPM LIBRARIES (for reference):
//   - "aho-corasick"             — multi-pattern matching
//   - "suffix-tree" / "suffix-array" — text indexing
//   - "trie" / "ternary-search-tree" — prefix search
//   - "string-search"            — KMP / Boyer-Moore implementations
//   - "fast-search"              — optimized string searching