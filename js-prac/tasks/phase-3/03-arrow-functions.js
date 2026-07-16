// ============================================
// Phase 3 — Task 3: Arrow functions
// ============================================
// 1. const addArrow = (a, b) => { return ... }  (same behavior as add).
// 2. const double = (n) => ...  (returns n * 2; concise arrow OK).
// 3. Log addArrow(2, 3) and double(10).
// Run: node tasks/phase-3/03-arrow-functions.js
// ============================================

// Your code below:

const addArrow = (a, b) => {
    return a + b;
}

const result = addArrow(2, 3);
console.log(result);

const double = (n) => {
    return n * 2;
}

console.log(double(10));