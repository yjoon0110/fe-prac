// ============================================
// Phase 4 — Task 3: forEach, map, filter
// ============================================
// const prices = [10, 25, 8, 40];
// 1. forEach: log "Price: " + each value.
// 2. map: withTax = each price * 1.1; log withTax.
// 3. filter: expensive = prices where each > 15; log expensive.
// Run: node tasks/phase-4/03-array-iteration.js
// ============================================

// Your code below:

const prices = [10, 25, 8, 40];

prices.forEach(price => console.log("Price: " + price));

const withTax = prices.map(price => price * 1.1);
console.log(withTax);

const expensive = prices.filter(price => price > 15);
console.log(expensive);