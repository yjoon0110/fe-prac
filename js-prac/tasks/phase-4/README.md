# Phase 4: Arrays & Objects — Your Tasks

You’ll work with **ordered lists** (arrays) and **labeled data** (objects): read, change, and loop over them.

---

## Task 1: Array basics (`01-arrays-basics.js`)

1. Create `const colors = ["red", "green", "blue"];`
2. Log the **first** item (index `0`) and the **last** item (use `colors.length - 1`).
3. Log how many items there are: `colors.length`.
4. Use `.push("yellow")` to add another color, then log `colors` (or log after the push).

---

## Task 2: `slice`, `includes`, `indexOf` (`02-array-methods.js`)

1. `const nums = [1, 2, 3, 4, 5];`
2. `const middle = nums.slice(1, 4);` — log `middle` (you should see `[2, 3, 4]`).
3. Log `nums` again — it should **still** be `[1, 2, 3, 4, 5]` (`slice` does not mutate the original).
4. Log `nums.includes(3)` and `nums.indexOf(5)`.

---

## Task 3: `forEach`, `map`, `filter` (`03-array-iteration.js`)

Use `const prices = [10, 25, 8, 40];`

1. **`forEach`:** log a line for each price, e.g. `"Price: 10"`.
2. **`map`:** build `withTax` where each price is multiplied by `1.1`. Log `withTax`.
3. **`filter`:** build `expensive` with only prices **greater than** `15`. Log `expensive`.

---

## Task 4: Objects & nesting (`04-objects.js`)

1. `const user = { name: "Alex", age: 30, city: "Paris" };`
2. Log `user.name` and `user["city"]` (dot vs bracket notation).
3. Add `user.email = "alex@example.com"` (or any string). Log `user.email`.
4. `const team = { lead: { name: "Sam", role: "Engineer" } };` — log `team.lead.name`.

---

## Run from project root

```bash
node tasks/phase-4/01-arrays-basics.js
```

---

## When you’re done

Say **“Phase 4 done”** and paste snippets if you want feedback. Next is **Phase 5** (callbacks, `try/catch`, modules, destructuring, spread/rest) in `tasks/phase-5/`.
