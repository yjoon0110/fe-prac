# Phase 5: Intermediate Concepts — Your Tasks

Callbacks, errors, **ES modules** (`.mjs`), destructuring, and spread/rest.

---

## Task 1: Callbacks & higher-order functions (`01-callbacks-hof.js`)

1. `const triple = (n) => n * 3;` — use `.map(triple)` on `[1, 2, 3]` and log the result.
2. Write a function `formatNames(names, formatter)` where `formatter` is a **function** `(name) => string`. Return `names.map(formatter)`.  
   Call it with `["alex", "sam"]` and a formatter that returns `"Hi, "` plus the name with the **first letter uppercased** (e.g. `"Hi, Alex"`). Log the returned array.

---

## Task 2: `try` / `catch` / `throw` (`02-try-catch.js`)

1. Wrap invalid JSON in `try` / `catch`, e.g. `JSON.parse("not valid json")`. In `catch`, log something like `"Parse failed"` and the error’s `.message`.
2. Write `divide(a, b)` that **throws** `new Error("Cannot divide by zero")` if `b === 0`, otherwise returns `a / b`.  
   Call `divide(10, 2)` and log the result. Call `divide(1, 0)` inside `try` / `catch` and log you caught it.

---

## Task 3: ES modules — `import` / `export` (`math.mjs` + `03-es-modules.mjs`)

This repo has no `package.json`, so we use **`.mjs`** so Node treats files as ES modules.

1. Open `math.mjs`: it exports `add` and `multiply`. Do not remove the exports.
2. In `03-es-modules.mjs`, complete the `import` line and log `add(2, 3)` and `multiply(4, 5)`.

From **project root**:

```bash
node tasks/phase-5/03-es-modules.mjs
```

Or from `tasks/phase-5`:

```bash
node 03-es-modules.mjs
```

---

## Task 4: Destructuring & spread (`04-destructuring-spread.js`)

1. Array: `const [first, second] = [100, 200, 300];` — log `first` and `second`.
2. Object: `const movie = { title: "Inception", year: 2010, director: "Nolan" };` — use destructuring to get `title` and `year` into variables, then log them.
3. Object spread: start from `const base = { x: 1, y: 2 };` — build `const extended = { ...base, z: 3 };` and log `extended`.
4. Array spread: `const a = [1, 2];` `const b = [3, 4];` — `const combined = [...a, ...b];` — log `combined`.

---

## When you’re done

Say **“Phase 5 done”** for a review. Next is **Phase 6** (closures, `this`, classes, async, event loop) in `tasks/phase-6/`.
