// ============================================
// Phase 2 — Task 4: Conditionals + loop
// ============================================
// 1. const values = [3, 7, 2, 9, 4, 6];
// 2. for...of over values: if > 5 log "Big: " + number, else "Small: " + number
// Run: node 04-conditions-and-loop.js
// ============================================

// Your code below:

const values = [3, 7, 2, 9, 4, 6];

for (const value of values){
    if (value > 5){
        console.log("Big: " + value);
    }else{
        console.log("Small: " + value);
    }
}