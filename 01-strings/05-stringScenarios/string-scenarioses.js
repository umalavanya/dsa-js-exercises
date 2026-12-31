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
function validateUsername(username){
    if(username.length < 5) return false;
    if(/\s/.test(username)) false;
    if(!/^[a-A-Z]/.test(username)) return false;
    return true;

}

console.log("\n=== Scenario 1: validateUsername ===");
assertEqual(validateUsername("john_doe"), true, 'validateUsername("john_doe")');
assertEqual(validateUsername("1john"), false, 'validateUsername("1john")');
assertEqual(validateUsername("jo hn"), false, 'validateUsername("jo hn")');
assertEqual(validateUsername("abc"), false, 'validateUsername("abc")');

