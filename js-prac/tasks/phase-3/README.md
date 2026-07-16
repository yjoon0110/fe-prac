# Phase 3: Functions — Your Tasks

You’ll group logic into **functions**: name it, pass data in (**parameters**), optionally send a value back (**return**).

---

## Task 1: Declarations & calls (`01-function-declaration.js`)

1. Write a **function declaration** named `greet` that takes one parameter `name` and logs a message like `"Hello, Alice"` (use the `name` you receive).
2. Call `greet` with at least two different names so you see two lines of output.

Run: `node tasks/phase-3/01-function-declaration.js`

---

## Task 2: Parameters & return (`02-parameters-return.js`)

1. Write a function `add` that takes two parameters `a` and `b` and **returns** their sum (do not log inside `add`).
2. Call `add(5, 7)`, store the result in a variable, then `console.log` that variable.
3. Write a function `square` that takes one number and **returns** that number multiplied by itself. Log `square(4)`.

---

## Task 3: Arrow functions (`03-arrow-functions.js`)

1. Rewrite `add` from Task 2 as an **arrow function** assigned to `const addArrow = (a, b) => { ... }`. Use `return` as needed.
2. Write a **concise** arrow `const double = (n) => ...` that returns `n * 2` (you may use implicit return with no `{ }` if you like).
3. Log `addArrow(2, 3)` and `double(10)`.

---

## Task 4: Defaults & rest (`04-default-rest.js`)

1. Write a function `sayHi(name = "friend")` that logs `"Hi, "` plus the `name`. Call it **with** an argument and **without** an argument so both behaviors show.
2. Write a function `sumAll(...nums)` that uses **rest** (`...nums` becomes an array). Return the **sum** of all numbers passed in. Test with `sumAll(1, 2, 3)` and `sumAll(10)`.

---

## When you’re done

Say **“Phase 3 done”** and paste your code or key snippets if you want feedback. Next up is **Phase 4: Arrays & Objects** (`tasks/phase-4/`).
