// ============================================================
// Scenario-Based Array Questions in JavaScript
// Each scenario includes the question, solution, and tests.
// Run with: node array-scenarios.js
// ============================================================

// ============================================================
// 🟢 BASIC LEVEL
// ============================================================

// ------------------------------------------------------------
// Scenario 1: Duplicate Detector for Form Entries
// ------------------------------------------------------------
// A form collects email addresses. Before submitting, you must
// detect whether any email appears more than once.
// Write hasDuplicates(arr) that returns true if any value repeats,
// false otherwise.
//
// Examples:
//   hasDuplicates(["a@x.com", "b@x.com", "a@x.com"]) -> true
//   hasDuplicates([1, 2, 3, 4])                      -> false
// ------------------------------------------------------------
function hasDuplicates(arr) {
  return new Set(arr).size !== arr.length;
}

// ------------------------------------------------------------
// Scenario 2: Shopping Cart Total
// ------------------------------------------------------------
// An e-commerce cart holds item prices. Write cartTotal(prices)
// that returns the sum of all prices. Ignore non-numeric values.
//
// Examples:
//   cartTotal([19.99, 5.5, 10])         -> 35.49
//   cartTotal([100, "free", null, 50])  -> 150
// ------------------------------------------------------------
function cartTotal(prices) {
  return prices
    .filter(p => typeof p === "number" && !Number.isNaN(p))
    .reduce((sum, p) => sum + p, 0);
}

// ------------------------------------------------------------
// Scenario 3: Remove Falsy Values from Settings
// ------------------------------------------------------------
// A settings array may contain null, undefined, "", 0, false.
// Write cleanArray(arr) that removes all falsy values and returns
// a new array.
//
// Example:
//   cleanArray([0, 1, false, 2, "", 3, null, undefined, NaN])
//   -> [1, 2, 3]
// ------------------------------------------------------------
function cleanArray(arr) {
  return arr.filter(Boolean);
}

// ============================================================
// 🟡 INTERMEDIATE LEVEL
// ============================================================

// ------------------------------------------------------------
// Scenario 4: Flatten Nested Categories
// ------------------------------------------------------------
// A product catalog has nested category arrays of arbitrary depth.
// Write flattenDeep(arr) that returns a single flat array.
//
// Example:
//   flattenDeep([1, [2, [3, [4]], 5]])
//   -> [1, 2, 3, 4, 5]
// ------------------------------------------------------------
function flattenDeep(arr) {
  return arr.reduce(
    (acc, item) => acc.concat(Array.isArray(item) ? flattenDeep(item) : item),
    []
  );
}

// ------------------------------------------------------------
// Scenario 5: Pagination Helper
// ------------------------------------------------------------
// An API returns a large list of records. Write paginate(items,
// page, pageSize) that returns the items for the given 1-based
// page. Return [] for out-of-range pages.
//
// Examples:
//   paginate([1,2,3,4,5,6,7], 2, 3) -> [4, 5, 6]
//   paginate([1,2,3], 5, 3)         -> []
// ------------------------------------------------------------
function paginate(items, page, pageSize) {
  if (page < 1 || pageSize < 1) return [];
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

// ------------------------------------------------------------
// Scenario 6: Group Records by Field
// ------------------------------------------------------------
// An admin dashboard groups users by role. Write groupBy(arr, key)
// that returns an object mapping each value of key to an array of
// matching items.
//
// Example:
//   groupBy([
//     { name: "A", role: "admin" },
//     { name: "B", role: "user" },
//     { name: "C", role: "admin" }
//   ], "role")
//   -> { admin: [{name:"A",...},{name:"C",...}], user: [{name:"B",...}] }
// ------------------------------------------------------------
function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = item[key];
    if (!acc[k]) acc[k] = [];
    acc[k].push(item);
    return acc;
  }, {});
}

// ------------------------------------------------------------
// Scenario 7: Unique Values (Preserve Order)
// ------------------------------------------------------------
// A tag list contains duplicates. Write unique(arr) that returns
// unique values preserving first-occurrence order.
//
// Example:
//   unique([3, 1, 3, 2, 1, 4]) -> [3, 1, 2, 4]
// ------------------------------------------------------------
function unique(arr) {
  return [...new Set(arr)];
}

// ============================================================
// 🔴 ADVANCED LEVEL
// ============================================================

// ------------------------------------------------------------
// Scenario 8: Top N Scores Leaderboard
// ------------------------------------------------------------
// A game shows the top N players. Write topN(scores, n) that
// returns the n highest scores in descending order without
// mutating the original array.
//
// Example:
//   topN([45, 80, 60, 90, 70], 3) -> [90, 80, 70]
// ------------------------------------------------------------
function topN(scores, n) {
  return [...scores].sort((a, b) => b - a).slice(0, n);
}

// ------------------------------------------------------------
// Scenario 9: Merge and Dedupe Sorted Lists
// ------------------------------------------------------------
// A contact sync merges two sorted ID lists and removes duplicates.
// Write mergeUnique(a, b) that returns a sorted unique array.
//
// Example:
//   mergeUnique([1, 3, 5], [2, 3, 4, 5]) -> [1, 2, 3, 4, 5]
// ------------------------------------------------------------
function mergeUnique(a, b) {
  return [...new Set([...a, ...b])].sort((x, y) => x - y);
}

// ------------------------------------------------------------
// Scenario 10: Sliding Window Maximum Sum
// ------------------------------------------------------------
// A sales dashboard shows the best K consecutive days of revenue.
// Write maxWindowSum(arr, k) that returns the maximum sum of any
// contiguous subarray of length k. Return null if k > arr.length.
//
// Examples:
//   maxWindowSum([2, 1, 5, 1, 3, 2], 3) -> 9   // [5,1,3]
//   maxWindowSum([1, 2], 5)             -> null
// ------------------------------------------------------------
function maxWindowSum(arr, k) {
  if (k > arr.length || k <= 0) return null;
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];
  let maxSum = windowSum;
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    if (windowSum > maxSum) maxSum = windowSum;
  }
  return maxSum;
}

// ------------------------------------------------------------
// Scenario 11: Rotate Array by K Steps
// ------------------------------------------------------------
// A carousel rotates items by k positions. Write rotate(arr, k)
// that returns a new array rotated to the right by k steps.
// Handle k > arr.length and negative k.
//
// Examples:
//   rotate([1,2,3,4,5], 2)  -> [4,5,1,2,3]
//   rotate([1,2,3,4,5], 7)  -> [4,5,1,2,3]
//   rotate([1,2,3,4,5], -1) -> [2,3,4,5,1]
// ------------------------------------------------------------
function rotate(arr, k) {
  if (arr.length === 0) return [];
  const n = arr.length;
  const steps = ((k % n) + n) % n;
  return [...arr.slice(n - steps), ...arr.slice(0, n - steps)];
}

// ------------------------------------------------------------
// Scenario 12: Intersection of Two Arrays
// ------------------------------------------------------------
// A "friends in common" feature needs common IDs between two lists.
// Write intersection(a, b) that returns unique common values.
//
// Example:
//   intersection([1, 2, 2, 3], [2, 3, 4]) -> [2, 3]
// ------------------------------------------------------------
function intersection(a, b) {
  const setB = new Set(b);
  return [...new Set(a)].filter(x => setB.has(x));
}

// ------------------------------------------------------------
// Scenario 13: Move Zeros to End
// ------------------------------------------------------------
// A data cleaner moves all zeros to the end while keeping the
// order of non-zero elements. Write moveZeros(arr) that returns
// a new array.
//
// Example:
//   moveZeros([0, 1, 0, 3, 12]) -> [1, 3, 12, 0, 0]
// ------------------------------------------------------------
function moveZeros(arr) {
  const nonZeros = arr.filter(x => x !== 0);
  const zeros = arr.filter(x => x === 0);
  return [...nonZeros, ...zeros];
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

console.log("\n=== Scenario 1: hasDuplicates ===");
assertEqual(hasDuplicates(["a@x.com", "b@x.com", "a@x.com"]), true, "hasDuplicates(dupes)");
assertEqual(hasDuplicates([1, 2, 3, 4]), false, "hasDuplicates(unique)");

console.log("\n=== Scenario 2: cartTotal ===");
assertEqual(cartTotal([19.99, 5.5, 10]), 35.49, "cartTotal(prices)");
assertEqual(cartTotal([100, "free", null, 50]), 150, "cartTotal(mixed)");

console.log("\n=== Scenario 3: cleanArray ===");
assertEqual(cleanArray([0, 1, false, 2, "", 3, null, undefined, NaN]), [1, 2, 3], "cleanArray");

console.log("\n=== Scenario 4: flattenDeep ===");
assertEqual(flattenDeep([1, [2, [3, [4]], 5]]), [1, 2, 3, 4, 5], "flattenDeep");

console.log("\n=== Scenario 5: paginate ===");
assertEqual(paginate([1, 2, 3, 4, 5, 6, 7], 2, 3), [4, 5, 6], "paginate(page 2)");
assertEqual(paginate([1, 2, 3], 5, 3), [], "paginate(out of range)");

console.log("\n=== Scenario 6: groupBy ===");
assertEqual(
  groupBy(
    [
      { name: "A", role: "admin" },
      { name: "B", role: "user" },
      { name: "C", role: "admin" },
    ],
    "role"
  ),
  {
    admin: [
      { name: "A", role: "admin" },
      { name: "C", role: "admin" },
    ],
    user: [{ name: "B", role: "user" }],
  },
  "groupBy(role)"
);

console.log("\n=== Scenario 7: unique ===");
assertEqual(unique([3, 1, 3, 2, 1, 4]), [3, 1, 2, 4], "unique(order preserved)");

console.log("\n=== Scenario 8: topN ===");
assertEqual(topN([45, 80, 60, 90, 70], 3), [90, 80, 70], "topN(3)");
const originalScores = [45, 80, 60, 90, 70];
topN(originalScores, 3);
assertEqual(originalScores, [45, 80, 60, 90, 70], "topN(does not mutate)");

console.log("\n=== Scenario 9: mergeUnique ===");
assertEqual(mergeUnique([1, 3, 5], [2, 3, 4, 5]), [1, 2, 3, 4, 5], "mergeUnique");

console.log("\n=== Scenario 10: maxWindowSum ===");
assertEqual(maxWindowSum([2, 1, 5, 1, 3, 2], 3), 9, "maxWindowSum(k=3)");
assertEqual(maxWindowSum([1, 2], 5), null, "maxWindowSum(k>len)");

console.log("\n=== Scenario 11: rotate ===");
assertEqual(rotate([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3], "rotate(k=2)");
assertEqual(rotate([1, 2, 3, 4, 5], 7), [4, 5, 1, 2, 3], "rotate(k=7)");
assertEqual(rotate([1, 2, 3, 4, 5], -1), [2, 3, 4, 5, 1], "rotate(k=-1)");

console.log("\n=== Scenario 12: intersection ===");
assertEqual(intersection([1, 2, 2, 3], [2, 3, 4]), [2, 3], "intersection");

console.log("\n=== Scenario 13: moveZeros ===");
assertEqual(moveZeros([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0], "moveZeros");

console.log("\nAll tests completed.");