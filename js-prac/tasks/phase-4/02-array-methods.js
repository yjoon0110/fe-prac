// ============================================
// Phase 4 — Task 2: slice, includes, indexOf
// ============================================
// 1. const nums = [1, 2, 3, 4, 5];
// 2. const middle = nums.slice(1, 4); log middle (expect [2, 3, 4]).
// 3. Log nums — should still be [1, 2, 3, 4, 5].
// 4. Log nums.includes(3) and nums.indexOf(5).
// Run: node tasks/phase-4/02-array-methods.js
// ============================================

// Your code below:

const nums = [1, 2, 3, 4, 5];

const middle = nums.slice(1, 4);
console.log(middle);

console.log(nums);

console.log(nums.includes(3));
console.log(nums.indexOf(5));