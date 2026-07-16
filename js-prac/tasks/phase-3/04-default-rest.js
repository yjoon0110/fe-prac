// ============================================
// Phase 3 — Task 4: Default parameters & rest
// ============================================
// 1. sayHi(name = "friend") logs "Hi, " + name. Call with and without an arg.
// 2. sumAll(...nums) returns the sum of all arguments. Test sumAll(1,2,3) and sumAll(10).
// Run: node tasks/phase-3/04-default-rest.js
// ============================================

// Your code below:

function sayHi(name = "friend"){
    console.log("Hi, " + name);
}

sayHi("Alice");
sayHi();

const sumAll = (...nums) => {
    return nums.reduce((acc, curr) => acc + curr, 0);
}

console.log(sumAll(1, 2, 3));
console.log(sumAll(10));