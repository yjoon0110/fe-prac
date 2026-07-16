# Phase 2: Control Flow & Logic — Your Tasks

You'll use **conditionals** (`if` / `else`) and **loops** (`for`, `while`, `for...of`) to make decisions and repeat actions.

---

## Task 1: Conditionals (`01-conditionals.js`)

1. Create a variable `score` (e.g. `85`). Write an `if` / `else if` / `else` that logs:
   - `"A"` if score is 90 or above
   - `"B"` if score is 80 or above (and below 90)
   - `"C"` if score is 70 or above (and below 80)
   - `"Need to improve"` otherwise

2. Use **strict equality**: `===` and `!==` (not `==` / `!=`). Example: `if (score >= 90) { ... }`

Run the file and try different `score` values to see each branch.

---

## Task 2: Loops — `for` (`02-loop-for.js`)

1. Write a `for` loop that logs the numbers **1 to 5** (each on its own line).
   - Start with `let i = 1`, condition `i <= 5`, increment `i++`.

2. Write a second loop that logs the numbers **0 to 4** (so you see the difference between 1-based and 0-based).

Run the file and check the output.

---

## Task 3: Loops — `for...of` (`03-loop-for-of.js`)

1. Create an array: `const fruits = ["apple", "banana", "cherry"];`
2. Loop over it with `for...of` and log each fruit:
   ```js
   for (const fruit of fruits) {
     console.log(fruit);
   }
   ```
3. In the same file, create an array `numbers = [10, 20, 30]` and use `for...of` to log each number.

Run the file.

---

## Task 4: Combine conditionals + loop (`04-conditions-and-loop.js`)

1. Create an array: `const values = [3, 7, 2, 9, 4, 6];`
2. Loop over `values` with `for...of`. Inside the loop:
   - If the number is **greater than 5**, log `"Big: "` and the number.
   - Otherwise log `"Small: "` and the number.

Example output:
```
Small: 3
Big: 7
Small: 2
Big: 9
Small: 4
Big: 6
```

---

## When you're done

Reply with **"Phase 2 done"** and paste your code (or the parts you wrote). I'll review and give you Phase 3 (Functions).
