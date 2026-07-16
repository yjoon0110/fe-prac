// ============================================
// Phase 4 — Task 1: Array basics
// ============================================
// 1. const colors = ["red", "green", "blue"];
// 2. Log first (index 0) and last (colors.length - 1).
// 3. Log colors.length.
// 4. colors.push("yellow"); log colors (or log after push).
// Run: node tasks/phase-4/01-arrays-basics.js
// ============================================

// Your code below:
const colors = ["red", "green", "blue"];

console.log(colors[0]);
console.log(colors[colors.length - 1]);
console.log(colors.length);

colors.push("yellow");
console.log(colors);