# js-reactivation

A 20-day JavaScript refresher, written as small runnable files. Each file is one day's work: experiments, the expected output as a comment next to each line, and short notes on what I learned.

Everything runs with plain Node.js, no packages:

```bash
node week-1-the-ground-floor/02-types.js
```

`01-declarations.js` ends with a deliberate `TypeError` (reassigning a `const`). That is the point of the file.

## Contents

### Week 1 — The ground floor (`week-1-the-ground-floor/`)

| File | Day | Covers |
|---|---|---|
| `01-declarations.js` | 1 | `const`, `let`, `var`: initialisation, reassignment, redeclaration; why `arr.push()` works on a `const` array but `arr = [...]` does not |
| `02-types.js` | 2 | `typeof` for every type (including the `null` quirk), `Number()` vs `parseInt()`, `String()`, implicit coercion with `+` and `-` |
| `03-printing.js` | 3 | Predicting `console.log` output, the depth limit that prints `[Object]`, `JSON.stringify` with indent, replacer array and replacer function |
| `04-arrays-basics.js` | 4 | `push` / `pop` / `unshift` / `shift` return values, `indexOf` / `includes` / `at`, `slice` vs `splice`, `concat`, `join`, `reverse` |
| `05-sorting.js` | 5 | Default string sort, `(a, b)` comparators, `localeCompare`, sorting objects, sorting a copy |
| `06-strings.js` | 6 | `length`, `at`, `trim`, `split` / `join`, `slice` vs `substring`, `replace` / `replaceAll`, string immutability |
| `07-template-literals.js` | 7 | `${}` placeholders, expressions vs statements, multi-line strings, template literals vs `+` concatenation |
| `week1-checkpoint.js` | — | Week 1 checkpoint: a fruits-array exercise combining the week's array and string methods |

### Week 2 — Objects, iteration, functions (`week-2-objects-iteration-functions/`)

| File | Day | Covers |
|---|---|---|
| `08-objects.js` | 8 | Dot vs bracket notation, dynamic keys, `delete`, `in`, nested objects |
| `09-object-methods.js` | 9 | `Object.keys` / `values` / `entries` / `fromEntries`, looping entries with destructuring, a frequency counter and finding the most frequent item |
| `10-iteration.js` | 10 | `for`, `for...of`, `forEach`, `for...in`, `break` and `continue`, why `break` fails inside `forEach` |
| `11-conditionals.js` | 11 | `if` / `else if`, ternary, `switch` and fall-through, `&&` / `||` short-circuit, `!` and `!!` |
| `12-equality.js` | 12 | `==` vs `===`, the falsy values, optional chaining `?.`, nullish coalescing `??` vs `\|\|` |
| `13-functions.js` | 13 | Declarations vs expressions and hoisting, default and rest parameters, early return, callbacks |
| `14-arrows-scope.js` | 14 | Arrow functions and implicit return, block vs function scope, closures (counter), `this` in regular vs arrow functions |
| `week2-checkpoint.js` | — | Week 2 checkpoint: product object, property access and changes, frequency counter, callback |

### Week 3 — Array methods as reflex (`week-3-array-methods-as-reflex/`)

| File | Day | Covers |
|---|---|---|
| `15-map.js` | 15 | `.map`: five loop-to-`map` rewrites, extracting a property from objects |
| `16-filter-find.js` | 16 | `.filter`, `.find`, `.some`, `.every`, chaining `.filter().map()` |
| `16-regex.js` | 16 | Regex basics: flags, character classes, quantifiers, greedy vs lazy, anchors, groups, `test` / `match` / `replace`, replace with a function, catastrophic backtracking |
| `17-reduce.js` | 17 | `.reduce`: sums, counts, maximum, initial value rules, frequency count, group-by |
| `17-reduce-warmup.js` | 17 | Warm-up: sum and letter count rewritten from blank |
| `17-reduce-recheck.js` | 17 | Re-check: group people by city with `.reduce` |
| `18-destructuring.js` | 18 | Array and object destructuring, rename and defaults, nested patterns, parameter destructuring, spread (shallow copy and merge), rest |
| `18-recheck.js` | 18 | Re-check: count words with `.reduce`, then find the most frequent word |
| `18-recheck-filter.js` | 18 | Re-check: five `filter` / `find` / `some` / `every` tasks on an orders array |
| `19-chain-first.js` | 19 | Three problems solved with chains only, `Set` for deduplication, `has` / `add` / `size` |
| `20-problems.js` | 20 | Contains Duplicate, Valid Anagram, Two Sum: restate, constraints, hand example, pattern, brute force, solution, complexity |

### Stage 0 gate (`stage-0-gate/`)

| File | Covers |
|---|---|
| `day-1-20-summary.md` | A written summary of Days 1 to 20, built from the files above, with a list of corrections to comments in earlier files |

## Conventions

- File names start with the day number: `NN-topic.js`. A few days have extra files for re-checks and warm-ups.
- Where a file has a `// Prediction: ...` line, it was written **before** running the code, and the result is checked against it.