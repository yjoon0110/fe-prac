// ============================================
// Phase 2 — Task 3: for...of loop
// ============================================
// 1. const fruits = ["apple", "banana", "cherry"]; loop with for...of, log each.
// 2. const numbers = [10, 20, 30]; loop with for...of, log each.
// Run: node 03-loop-for-of.js
// ============================================

// Your code below:

const fruits = ["apple", "banana", "cherry"];

for (const fruit of fruits){
    console.log(fruit);
}

const numbers = [10, 20, 30];

for (const number of numbers){
    console.log(number);
}

// to use for...in loop
for (const index in numbers){
    console.log(numbers[index]);
}