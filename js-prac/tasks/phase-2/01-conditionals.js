// ============================================
// Phase 2 — Task 1: Conditionals
// ============================================
// 1. Create score (e.g. 85). Use if/else if/else to log "A", "B", "C", or "Need to improve".
// 2. Use === and >= (strict equality). Try different score values.
// Run: node 01-conditionals.js
// ============================================

// Your code below:

let score = 85;

if( score >= 90){
    console.log("A");
}else if( score >= 80){
    console.log("B");
}else if( score >= 70){
    console.log("C");
}else{
    console.log("Need to improve");
}