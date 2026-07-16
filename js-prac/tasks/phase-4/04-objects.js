// ============================================
// Phase 4 — Task 4: Objects & nesting
// ============================================
// 1. const user = { name: "Alex", age: 30, city: "Paris" };
// 2. Log user.name and user["city"].
// 3. Add user.email; log it.
// 4. const team = { lead: { name: "Sam", role: "Engineer" } }; log team.lead.name.
// Run: node tasks/phase-4/04-objects.js
// ============================================

// Your code below:

const user = { name: "Alex", age: 30, city: "Paris" };

console.log(user.name);
console.log(user.city);

user.email = "alex@example.com";
console.log(user.email);

const team = { lead: { name: "Sam", role: "Engineer" } };
console.log(team.lead.name);

console.log(user, team)