// ============================================================
// Scenario-Based String Questions in JavaScript
// Each scenario includes the question, solution, and tests.
// Run with: node string-scenarios.js
// ============================================================

// ============================================================
// 🟢 BASIC LEVEL
// ============================================================

// ------------------------------------------------------------
// Scenario 1: Username Validator
// ------------------------------------------------------------
// A registration form receives a username. The rules are:
//   - Must be at least 5 characters long
//   - Must not contain spaces
//   - Must start with a letter
//
// Write a function validateUsername(username) that returns true or false.
//
// Test with: "john_doe", "1john", "jo hn", "abc"
// ------------------------------------------------------------
function validateUsername(username) {
  if (username.length < 5) return false;
  if (/\s/.test(username)) return false;
  if (!/^[a-zA-Z]/.test(username)) return false;
  return true;
}

// ------------------------------------------------------------
// Scenario 2: Initials Generator
// ------------------------------------------------------------
// A company wants to display employee initials on ID cards.
// Given a full name like "Ada Lovelace" or "Alan Mathison Turing",
// write a function getInitials(fullName) that returns "A.L." or "A.M.T.".
// ------------------------------------------------------------
function getInitials(fullName) {
  return fullName
    .trim()
    .split(/\s+/)
    .map(word => word[0].toUpperCase())
    .join(".") + ".";
}

// ------------------------------------------------------------
// Scenario 3: Palindrome Check for Coupon Codes
// ------------------------------------------------------------
// An e-commerce app wants to flag "mirror" coupon codes (palindromes)
// for a special promo.
// Write isPalindrome(code) that ignores case and spaces.
//
// Examples:
//   isPalindrome("Race Car") -> true
//   isPalindrome("madam")    -> true
//   isPalindrome("hello")    -> false
// ------------------------------------------------------------
function isPalindrome(code) {
  const cleaned = code.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = [...cleaned].reverse().join("");
  return cleaned === reversed;
}

// ============================================================
// 🟡 INTERMEDIATE LEVEL
// ============================================================

// ------------------------------------------------------------
// Scenario 4: Sensitive Data Masking
// ------------------------------------------------------------
// A banking app must mask account numbers before showing them in logs.
// Write maskAccount(accountNumber) that keeps only the last 4 digits
// visible and replaces the rest with "*".
//
// Examples:
//   maskAccount("1234567890123456") -> "************3456"
//   maskAccount("98765")            -> "*8765"
// ------------------------------------------------------------
function maskAccount(accountNumber) {
  if (accountNumber.length <= 4) return accountNumber;
  const visible = accountNumber.slice(-4);
  return "*".repeat(accountNumber.length - 4) + visible;
}

// ------------------------------------------------------------
// Scenario 5: URL Slug Generator
// ------------------------------------------------------------
// A blog platform converts article titles into URL-friendly slugs.
// Write createSlug(title) that:
//   - Converts to lowercase
//   - Replaces spaces with hyphens
//   - Removes special characters (keep only letters, numbers, hyphens)
//
// Examples:
//   createSlug("Hello World!")              -> "hello-world"
//   createSlug("  JavaScript Strings 101 ") -> "javascript-strings-101"
// ------------------------------------------------------------
function createSlug(title) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// ------------------------------------------------------------
// Scenario 6: Word Counter for Chat App
// ------------------------------------------------------------
// A chat application shows a word count for long messages.
// Write countWords(message) that counts words, treating multiple
// spaces/newlines as a single separator.
//
// Examples:
//   countWords("Hello   world\nfrom JavaScript") -> 4
//   countWords("")                               -> 0
// ------------------------------------------------------------
function countWords(message) {
  const trimmed = message.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

// ------------------------------------------------------------
// Scenario 7: Truncate with Ellipsis
// ------------------------------------------------------------
// A news feed shows a preview of article text.
// Write truncate(text, maxLength) that cuts the text and appends "..."
// ONLY if it exceeds maxLength. The final output (including "...")
// should not exceed maxLength.
//
// Examples:
//   truncate("JavaScript is awesome", 15) -> "JavaScript ..."
//   truncate("Short text", 20)            -> "Short text"
// ------------------------------------------------------------
function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  if (maxLength <= 3) return ".".repeat(maxLength);
  return text.slice(0, maxLength - 3) + "...";
}

// ============================================================
// 🔴 ADVANCED LEVEL
// ============================================================

// ------------------------------------------------------------
// Scenario 8: Mini Template Engine
// ------------------------------------------------------------
// A notification system uses placeholders like {{name}} and {{orderId}}.
// Write renderTemplate(template, data) that replaces all placeholders
// with values from the data object. Handle missing keys gracefully
// (replace with "N/A").
//
// Example:
//   const tpl = "Hi {{name}}, your order {{orderId}} is ready.";
//   renderTemplate(tpl, { name: "Sara", orderId: 4521 });
//   -> "Hi Sara, your order 4521 is ready."
// ------------------------------------------------------------
function renderTemplate(template, data) {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return key in data ? data[key] : "N/A";
  });
}

// ------------------------------------------------------------
// Scenario 9: Character Frequency Analyzer
// ------------------------------------------------------------
// A password-strength analyzer checks for repeated characters.
// Write mostFrequentChar(str) that returns the character that appears
// most often (ignoring spaces, case-insensitive). If there's a tie,
// return the one that appears FIRST in the string.
//
// Examples:
//   mostFrequentChar("JavaScript") -> "a" (appears twice, first among ties)
//   mostFrequentChar("aabbcc")     -> "a"
// ------------------------------------------------------------
function mostFrequentChar(str) {
  const cleaned = str.toLowerCase().replace(/\s/g, "");
  const counts = {};
  let maxCount = 0;
  let result = "";

  for (const ch of cleaned) {
    counts[ch] = (counts[ch] || 0) + 1;
    if (counts[ch] > maxCount) {
      maxCount = counts[ch];
      result = ch;
    }
  }
  return result;
}

// ------------------------------------------------------------
// Scenario 10: CSV Row Parser
// ------------------------------------------------------------
// A data import tool reads a CSV line like:
//   John,"Doe, Jr.",30,"New York, NY"
// Write parseCSVRow(row) that correctly splits fields, respecting
// quoted values that contain commas.
//
// Example:
//   parseCSVRow('John,"Doe, Jr.",30,"New York, NY"')
//   -> ["John", "Doe, Jr.", "30", "New York, NY"]
// ------------------------------------------------------------
function parseCSVRow(row) {
  const fields = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < row.length; i++) {
    const ch = row[i];
    if (ch === '"') {
      if (inQuotes && row[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      fields.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}

// ------------------------------------------------------------
// Scenario 11: Anagram Grouping
// ------------------------------------------------------------
// A word game groups anagrams together.
// Given an array of words, write groupAnagrams(words) that returns
// groups of anagrams.
//
// Example:
//   groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
//   -> [["eat","tea","ate"], ["tan","nat"], ["bat"]]
// ------------------------------------------------------------
function groupAnagrams(words) {
  const map = new Map();
  for (const word of words) {
    const key = [...word].sort().join("");
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(word);
  }
  return [...map.values()];
}

// ------------------------------------------------------------
// Scenario 12: Run-Length Encoding
// ------------------------------------------------------------
// A compression utility uses run-length encoding on strings.
// Write encode(str) that replaces consecutive repeated characters
// with the character followed by the count.
//
// Examples:
//   encode("aaabbc") -> "a3b2c1"
//   encode("abcd")   -> "a1b1c1d1"
// ------------------------------------------------------------
function encode(str) {
  if (str.length === 0) return "";
  let result = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result += str[i - 1] + count;
      count = 1;
    }
  }
  return result;
}

// ------------------------------------------------------------
// Scenario 13: Longest Common Prefix (File Paths)
// ------------------------------------------------------------
// A file browser needs to display the shared folder prefix of
// several paths.
// Write longestCommonPrefix(paths) that returns the longest common
// starting substring.
//
// Example:
//   longestCommonPrefix(["/home/user/docs", "/home/user/pics", "/home/user/music"])
//   -> "/home/user/"
// ------------------------------------------------------------
function longestCommonPrefix(paths) {
  if (paths.length === 0) return "";
  let prefix = paths[0];
  for (let i = 1; i < paths.length; i++) {
    while (!paths[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") return "";
    }
  }
  return prefix;
}

// ============================================================
// TESTS
// ============================================================

function assertEqual(actual, expected, label) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  const status = a === e ? "✅" : "❌";
  console.log(`${status} ${label}`);
  if (a !== e) {
    console.log(`   expected: ${e}`);
    console.log(`   actual:   ${a}`);
  }
}

console.log("\n=== Scenario 1: validateUsername ===");
assertEqual(validateUsername("john_doe"), true, 'validateUsername("john_doe")');
assertEqual(validateUsername("1john"), false, 'validateUsername("1john")');
assertEqual(validateUsername("jo hn"), false, 'validateUsername("jo hn")');
assertEqual(validateUsername("abc"), false, 'validateUsername("abc")');

console.log("\n=== Scenario 2: getInitials ===");
assertEqual(getInitials("Ada Lovelace"), "A.L.", 'getInitials("Ada Lovelace")');
assertEqual(getInitials("Alan Mathison Turing"), "A.M.T.", 'getInitials("Alan Mathison Turing")');

console.log("\n=== Scenario 3: isPalindrome ===");
assertEqual(isPalindrome("Race Car"), true, 'isPalindrome("Race Car")');
assertEqual(isPalindrome("madam"), true, 'isPalindrome("madam")');
assertEqual(isPalindrome("hello"), false, 'isPalindrome("hello")');

console.log("\n=== Scenario 4: maskAccount ===");
assertEqual(maskAccount("1234567890123456"), "************3456", 'maskAccount(16 digits)');
assertEqual(maskAccount("98765"), "*8765", 'maskAccount("98765")');

console.log("\n=== Scenario 5: createSlug ===");
assertEqual(createSlug("Hello World!"), "hello-world", 'createSlug("Hello World!")');
assertEqual(createSlug("  JavaScript Strings 101 "), "javascript-strings-101", 'createSlug("  JavaScript Strings 101 ")');

console.log("\n=== Scenario 6: countWords ===");
assertEqual(countWords("Hello   world\nfrom JavaScript"), 4, "countWords(multi-space)");
assertEqual(countWords(""), 0, "countWords(empty)");

console.log("\n=== Scenario 7: truncate ===");
assertEqual(truncate("JavaScript is awesome", 15), "JavaScript ...", "truncate(15)");
assertEqual(truncate("Short text", 20), "Short text", "truncate(short)");

console.log("\n=== Scenario 8: renderTemplate ===");
assertEqual(
  renderTemplate("Hi {{name}}, your order {{orderId}} is ready.", { name: "Sara", orderId: 4521 }),
  "Hi Sara, your order 4521 is ready.",
  "renderTemplate(basic)"
);
assertEqual(
  renderTemplate("Hello {{missing}}!", {}),
  "Hello N/A!",
  "renderTemplate(missing key)"
);

console.log("\n=== Scenario 9: mostFrequentChar ===");
assertEqual(mostFrequentChar("JavaScript"), "a", 'mostFrequentChar("JavaScript")');
assertEqual(mostFrequentChar("aabbcc"), "a", 'mostFrequentChar("aabbcc")');

console.log("\n=== Scenario 10: parseCSVRow ===");
assertEqual(
  parseCSVRow('John,"Doe, Jr.",30,"New York, NY"'),
  ["John", "Doe, Jr.", "30", "New York, NY"],
  "parseCSVRow(quoted commas)"
);

console.log("\n=== Scenario 11: groupAnagrams ===");
assertEqual(
  groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]),
  [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
  "groupAnagrams"
);

console.log("\n=== Scenario 12: encode ===");
assertEqual(encode("aaabbc"), "a3b2c1", 'encode("aaabbc")');
assertEqual(encode("abcd"), "a1b1c1d1", 'encode("abcd")');

console.log("\n=== Scenario 13: longestCommonPrefix ===");
assertEqual(
  longestCommonPrefix(["/home/user/docs", "/home/user/pics", "/home/user/music"]),
  "/home/user/",
  "longestCommonPrefix"
);
assertEqual(longestCommonPrefix(["abc", "abd", "ab"]), "ab", "longestCommonPrefix(ab)");
assertEqual(longestCommonPrefix(["x", "y"]), "", "longestCommonPrefix(none)");

console.log("\nAll tests completed.");