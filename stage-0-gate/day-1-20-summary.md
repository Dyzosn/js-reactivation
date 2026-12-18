# Stage 0 — Day 1 to 20 summary

Repo: `js-reactivation`. Built from my own files: 20 daily files plus 7 extra ones (2 weekly checkpoints, regex, 2 reduce files, 2 recheck files). Every behaviour below was run in Node v22 before it went in here.

**⚠ = a weak spot.** Something I got wrong in the Day 1–20 recall test before the Stage 0 gate. These sections are longer on purpose.

How to use: read the weak-spot table first, then the days. For revision before the gate only. Not open during the timed attempt.

---

## Weak spots at a glance

| Day | What slipped | Rule to hold |
|---|---|---|
| 2 | `"abc" - 3` is `NaN`, not `0` | `-` converts with `Number()`. `Number("abc")` is `NaN`, so the result is `NaN`. |
| 4 | `splice` details | `splice(start, deleteCount, ...items)` mutates the array and returns an array of the removed elements. |
| 7 | I thought methods cannot go inside `${}` | Any expression is allowed, `${name.toUpperCase()}` included. Only statements (`if`, `for`, `const`) are not. |
| 8 | The second case that needs bracket notation | Brackets are needed when (1) the key is in a variable, or (2) the key is not a valid identifier. |
| 14 | Closure definition and the counter code | An inner function that keeps access to its outer function's variables after the outer function has finished. |
| 15 | `map` edge cases | `[].map(fn)` returns `[]`. A callback with braces and no `return` gives `[undefined, ...]`. |
| 16 (regex) | `/\d+/g` syntax and `\b` | `\d+` is one or more digits, `g` finds all matches. `\b` is a word boundary, a position, not a character. |

---

# Week 1 — The ground floor (Day 1–7)

## Day 1 — const, let, var (`01-declarations.js`)

- `const` must be initialised at declaration and cannot be reassigned. The **binding** is fixed, not the value: `arr.push(4)` works on a `const` array, `arr = [4, 5, 6]` throws `TypeError: Assignment to constant variable.`
- `let` can be reassigned but not redeclared in the same scope.
- `var` allows redeclaration and is function-scoped (see Day 14). Not used in new code.
- Default rule: `const` first, `let` only when the variable must change, no `var`.

## Day 2 — Types and conversion (`02-types.js`) ⚠

`typeof` results: `'number'`, `'string'`, `'boolean'`, `'undefined'`, `'symbol'`, `'bigint'`, `'function'`, and `'object'` for objects, arrays **and `null`** (a historical quirk). Use `Array.isArray(x)` to detect arrays.

Explicit conversion:

| Input | `Number()` | `parseInt()` |
|---|---|---|
| `"21"` | 21 | 21 |
| `"ab21"` | NaN | NaN |
| `"21ab"` | NaN | 21 (reads leading digits, stops at the first non-digit) |
| `""` | 0 | NaN |

`Number(null)` is `0`, `Number(undefined)` is `NaN`, `Number(true)` is `1`. `String(null)` is `"null"`, but `null.toString()` throws.

Implicit coercion (when operators mix types):

```js
console.log("5" + 3);     // "53"  — + with a string concatenates
console.log("5" - 3);     // 2     — - always converts to numbers
console.log("abc" - 3);   // NaN   — ⚠ not 0. Number("abc") is NaN, and NaN poisons the result
console.log("5" + true);  // "5true"
console.log("5" - true);  // 4     — true becomes 1
console.log(1 + "1" + 1); // "111" — left to right, string appears at step 1
console.log(10 + 20 + "30"); // "3030" — 10 + 20 first (30), then the string
console.log([] + {});     // "[object Object]" — "" + "[object Object]"
```

`NaN` is a number type (`typeof NaN === 'number'`), is never equal to itself, and is checked with `Number.isNaN(x)`.

## Day 3 — Printing and depth (`03-printing.js`)

- `console.log` in Node expands nested objects only a few levels. Anything deeper prints as `[Object]` or `[Array]`:

```js
console.log({ a: 1, b: { c: 2, d: { e: 3, f: { g: 4 } } } });
// { a: 1, b: { c: 2, d: { e: 3, f: [Object] } } }
```

- `JSON.stringify(value, replacer, indent)` prints the **whole** structure as text:
  - `indent` (a number such as `2`) makes it readable.
  - replacer **array** = keep only those keys.
  - replacer **function** `(key, value) => ...` = transform or drop values as it walks.
- A template literal with an object prints `[object Object]`. Use `JSON.stringify` or log the object itself.

## Day 4 — Array basics (`04-arrays-basics.js`) ⚠

| Method | Mutates? | Returns |
|---|---|---|
| `push(x)` / `unshift(x)` | yes | the **new length** |
| `pop()` / `shift()` | yes | the **removed element** |
| `indexOf(x)` | no | index, or `-1` if absent |
| `includes(x)` | no | boolean |
| `at(-1)` | no | last element (`arr[-1]` is `undefined`) |
| `slice(start, end)` | no | new array, `end` excluded |
| `splice(start, deleteCount, ...items)` | **yes** | array of the **removed** elements |
| `concat(b)` | no | new array |
| `reverse()` | **yes** | the same array, reversed |
| `join(sep)` | no | string (default separator is `,`) |

⚠ `splice` in full:

```js
const a = [10, 20, 30, 40, 50];
console.log(a.splice(2, 2)); // [ 30, 40 ]       — what was removed
console.log(a);              // [ 10, 20, 50 ]   — the array itself changed

const b = ['a', 'b', 'c'];
console.log(b.splice(1, 0, 'NEW')); // []  — deleteCount 0 removes nothing, so it only inserts
console.log(b);                     // [ 'a', 'NEW', 'b', 'c' ]
```

An out-of-range index (`arr[10]`) gives `undefined`, and calling a method on it throws.

## Day 5 — Sorting (`05-sorting.js`)

- `sort()` with no comparator converts elements to strings and compares them by character code: `[10, 9, 1].sort()` gives `[1, 10, 9]`. Capital letters sort before lowercase.
- Comparator `(a, b) => a - b`: negative means `a` first, positive means `b` first, zero keeps the order. Ascending is `a - b`, descending is `b - a`.
- Strings cannot use `-`, so use `a.localeCompare(b)`. For case-insensitive, lowercase both sides inside the comparator.
- Objects: `people.sort((a, b) => a.age - b.age)`.
- `sort` **mutates**. To keep the original: `[...original].sort(...)`.

## Day 6 — Strings (`06-strings.js`)

- `length`, `charAt(i)` (gives `''` out of range), `str[i]` and `at(i)` (give `undefined`; `at(-1)` is the last character).
- `trim()`, `toUpperCase()`, `toLowerCase()` return new strings.
- `split(sep)` is a String method (string in, array out). `join(sep)` is an Array method (array in, string out). A method lives on the type that **starts** the operation.
- `slice(start, end)` accepts negatives (`slice(-3)` is the last 3). `substring` treats negatives as 0 and swaps its arguments when `start > end`. `slice(4, 0)` gives `''`.
- `replace` changes the first match only, `replaceAll` changes every match. Both return a new string.
- Strings are immutable: `str[0] = 'H'` changes nothing and `str` stays the same. In a plain Node file it fails silently. In strict mode it throws a `TypeError`.
- Reverse a string: `s.split('').reverse().join('')`.

## Day 7 — Template literals (`07-template-literals.js`) ⚠

- Backticks, with `${...}` placeholders. Multi-line text is kept as written (the newline is a real `\n`).
- ⚠ `${}` holds **any expression**, meaning anything that produces a single value: a variable, arithmetic, a ternary, a property access, a **method call**, a function call.

```js
const name = 'naufal';
console.log(`Uppercase: ${name.toUpperCase()}`);       // Uppercase: NAUFAL
console.log(`Result: ${25000 > 20000 ? 'expensive' : 'cheap'}`); // Result: expensive
```

- `${}` cannot hold a **statement** (`if`, `for`, `const`, `let`). To use `if` logic, wrap it in a function and call that function inside `${}`.
- `'${name}'` in normal quotes is just text.

### Week 1 checkpoint (`week1-checkpoint.js`)
A fruits array exercise that combines push, shift, includes, indexOf, sort, uppercase, reversing via `split` / `reverse` / `join`, and template-literal output.

---

# Week 2 — Objects, iteration, functions (Day 8–14)

## Day 8 — Objects (`08-objects.js`) ⚠

- Literal `{ key: value }`. Read with dot (`order.id`) or brackets (`order['id']`). A missing key gives `undefined`, not an error.
- ⚠ **Brackets are required in two situations:**
  1. The key name is stored in a variable: `order[key]`. Compare `order.key`, which looks for a key literally named `"key"`.
  2. The key is not a valid identifier: `obj['first-name']`, `obj['2fast']`, `obj['has space']`.
- Add or update: `order.discount = 0.1`. Remove: `delete order.items`.
- `in` checks that a key exists, even when its value is `undefined`:

```js
const a = { x: 1 };       delete a.x;      console.log('x' in a); // false
const b = { x: 1 };       b.x = undefined; console.log('x' in b); // true
```

- Nested access chains: `company.address.location.lat` or `company['manager']['contact']['email']`.

## Day 9 — Object methods and counting (`09-object-methods.js`)

- `Object.keys(o)`, `Object.values(o)`, `Object.entries(o)` each return an array. `entries` gives `[key, value]` pairs. `Object.fromEntries(pairs)` builds an object back.
- Loop with destructuring: `for (const [key, value] of Object.entries(o)) { ... }`.
- **Frequency counter** (loop version):

```js
const counts = {};
for (const x of arr) {
  if (counts[x] === undefined) counts[x] = 1;
  else counts[x]++;
}
```

- **Max by count**: take `Object.entries(counts)`, start the tracker at the first entry, replace it when `value > highestCount`. With a tie, `>` keeps the first one found.

## Day 10 — Iteration (`10-iteration.js`)

| Tool | Gives | Notes |
|---|---|---|
| `for (let i = 0; i < n; i++)` | index | full control, `break` and `continue` work |
| `for (const v of arr)` | values | `break` and `continue` work |
| `arr.forEach(fn)` | values | **cannot `break`**: the callback is a separate function, so `break` is a SyntaxError (`Illegal break statement`) |
| `for (const k in obj)` | keys | for objects. On arrays it gives string indexes (`'0'`, `'1'`) and can pick up extra properties: avoid |

`break` stops the whole loop. `continue` skips to the next iteration.

## Day 11 — Conditionals and logical operators (`11-conditionals.js`)

- `if / else if / else`: branches are checked top to bottom and **the first true branch wins**, so order matters.
- Ternary `cond ? a : b`. Nested ternaries work but get hard to read.
- `switch`: each `case` falls through to the next one unless it ends in `break`. Missing `break` on `case "B"` printed "Good" **and** "Average". Stacked cases (`case 12: case 1: case 2:`) share one body on purpose.
- `&&` and `||` return **one of their operands**, not a boolean:
  - `||` stops at the first truthy value, or returns the last operand.
  - `&&` stops at the first falsy value, or returns the last operand.
  - The right side is **not evaluated** when the left side already decides (`false && sideEffect()` never calls `sideEffect`).
  - Precedence: `&&` binds tighter than `||`.
- `!x` converts to boolean and inverts. `!!x` converts to a plain boolean.

## Day 12 — Equality, falsy, nullish (`12-equality.js`)

- `===` compares type and value. `==` coerces types first. Default to `===`.
- `null == undefined` is true and neither equals anything else with `==`. `null == 0` is false. `NaN` is never equal to anything, itself included.
- `==` follows type-coercion rules, **not** truthiness. `'0' == false` is true (both become `0`), even though `'0'` is truthy.
- **Falsy values (all 8):** `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`. Everything else is truthy, including `[]`, `{}` and `'0'`.
- Three different systems:
  1. **Coercion** (`==`): fixed conversion rules.
  2. **Truthiness** (`||`, `if`): reacts to every falsy value.
  3. **Nullish** (`??`, `?.`): reacts only to `null` and `undefined`.

```js
const stock = 0;
console.log(stock || 10); // 10 — 0 is falsy, so the default replaces a real value
console.log(stock ?? 10); // 0  — 0 is not null/undefined, so it is kept
const user = { profile: { bio: 'x' } };
console.log(user.address?.city); // undefined — no error, the chain stops at the missing branch
```

## Day 13 — Functions (`13-functions.js`)

- **Declaration** `function f() {}` is hoisted, so it can be called before its line. **Expression** `const f = function () {}` is not: calling it early throws a ReferenceError (temporal dead zone).
- Default parameters apply **only when the argument is `undefined`**. `null` is passed through unchanged (`subtraction(null, null)` ran with `null`, not the defaults).
- Rest parameter `...numbers` collects the remaining arguments into a real array.
- A function with no `return` returns `undefined`. `return` also ends the function early.
- **Callbacks**: pass the function itself (`applyDiscount(100, tenPercentOff)`), not its result (`tenPercentOff(100)`). The receiver decides when to call it.

## Day 14 — Arrows, scope, closures, `this` (`14-arrows-scope.js`) ⚠

- Arrow function: `(x, y) => { return x + y; }`. Implicit return drops the braces: `(x, y) => x + y`.
- Returning an object literal from an implicit-return arrow needs parentheses, otherwise `{` is read as a function body: `(name, age) => ({ name, age })`.
- **Scope:** `let` and `const` are block-scoped. `var` ignores blocks and is only function-scoped, so it leaks out of `if` and `for` (`for (var i...)` leaves `i` equal to `3` afterwards).

### ⚠ Closures

> A closure is an inner function that keeps access to the variables of its outer function, even after the outer function has finished running.

```js
function createCounter() {
  let count = 0;
  return function () {   // returned function, not its result
    count += 1;
    return count;
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
const other = createCounter();
console.log(other());   // 1 — a separate closure with its own count
```

Why it persists: `count` is created once, when `createCounter()` runs. The returned function still references it, so the engine keeps it alive. Every call to `counter()` reuses the same `count`. Each call to `createCounter()` makes a new `count`.

### `this`

- **Regular function:** `this` is decided at the call site. `user.greet()` makes `this` equal to `user`. A plain call with nothing in front of it has no `user`.
- **Arrow function:** `this` is taken from where the arrow was **written** and never from how it is called. An arrow as an object method does not get the object (`user2.greet()` gave `undefined`).
- Use an arrow for a callback inside a method (`setTimeout(() => ...)` inside `greetLater`), because it keeps the method's `this`.

### Week 2 checkpoint (`week2-checkpoint.js`)
Product object with nested stock, dot and bracket access, add/update/delete a property, `Object.entries` loop, letter frequency counter, max-key search, and a callback that receives the result.

---

# Week 3 — Array methods as reflex (Day 15–20)

## Day 15 — map (`15-map.js`) ⚠

`arr.map(fn)` returns a **new array of the same length**. Whatever the callback **returns** becomes the new element. The original is not changed.

```js
console.log([1, 2, 3].map((e) => e * 2));  // [ 2, 4, 6 ]
console.log(['cat', 'elephant'].map((e) => e.length)); // [ 3, 8 ] — output type can differ from input type
```

⚠ Two edge cases:

```js
console.log([].map((e) => e * 2));        // []  — empty in, empty out, the callback never runs
console.log([1, 2, 3].map((e) => { e * 2 })); // [ undefined, undefined, undefined ]
// Braces turn the arrow into a function body. Without `return`, every call returns undefined.
```

Extract a property from objects: `products.map((p) => p.category)`.

## Day 16 — filter, find, some, every (`16-filter-find.js`)

| Method | Returns | When nothing matches |
|---|---|---|
| `filter(fn)` | array of all matches | `[]` |
| `find(fn)` | the **first** match (one element) | `undefined` |
| `some(fn)` | `true` if **at least one** passes | `false` (also on an empty array) |
| `every(fn)` | `true` if **all** pass | — (`true` on an empty array) |

- `filter` and `map` chain: `employees.filter((e) => e.department === 'Engineering').map((e) => e.name)`.
- **Order depends on what each step needs.** Filter first when the condition is on the original shape or when it cuts work for the next step. Task B (scores of 60 or above, labelled "Pass") only works as filter then map: once the scores are mapped into label strings, `e >= 60` is no longer a number comparison and nothing passes.

## Day 16 — Regex (`16-regex.js`) ⚠

Form: `/pattern/flags`. A regex describes a **shape** of text, not an exact string.

**Flags:** `g` = find all matches, not just the first. `i` = ignore case.

**Character classes** (one character from a set):

| Syntax | Matches |
|---|---|
| `\d` / `\D` | a digit / a non-digit |
| `\w` / `\W` | a word character (letter, digit, `_`) / a non-word character |
| `\s` / `\S` | whitespace / non-whitespace |
| `[abc]` | one of a, b, c |
| `[^abc]` | one character that is **not** a, b or c |
| `[a-z]` | any lowercase letter (a range is a shorthand for a class) |
| `.` | any one character except newline |

**Quantifiers** (how many times the token before it repeats): `+` one or more, `*` zero or more, `?` zero or one, `{n}` exactly n, `{n,}` n or more, `{n,m}` between n and m.

**Greedy vs lazy:** quantifiers are greedy by default (take as much as possible, then back off). `?` after a quantifier makes it lazy.

```js
const html = '<b>bold</b> and <i>italic</i>';
console.log(html.match(/<.+>/));   // the WHOLE string: first < to the last >
console.log(html.match(/<.+?>/g)); // [ '<b>', '</b>', '<i>', '</i>' ]
```

**Anchors** match a position and consume no characters: `^` start of string, `$` end of string, `\b` word boundary (between a word and a non-word character, or at the string edge). `^` inside `[...]` negates; outside it anchors.

⚠ The slipped pair, both on `'id42 and 7 apples, room 305'`:

```js
const s = 'id42 and 7 apples, room 305';
console.log(s.match(/\d+/g));     // [ '42', '7', '305' ] — one or more digits, every match
console.log(s.match(/\b\d+\b/g)); // [ '7', '305' ]       — digits as a standalone number
// '42' is excluded: it follows the letter d, a word character on both sides, so there is no boundary.
```

**Groups:** `(...)` captures part of the match. `(?<year>\d{4})` names it, read it with `result.groups.year`. `result[0]` is always the whole match.

**The three methods:**
- `regex.test(str)` returns a boolean.
- `str.match(regex)` returns an array of matches, or **`null`** (not `[]`) when nothing matches.
- `str.replace(regex, replacement)` returns a new string. Without `g` only the first match changes. The replacement can use `$1`, `$2` for groups, or be a **function** called once per match with `(match, ...groups, index, original)` whose return value replaces the match.

**Gotchas:**
- A regex with `g` remembers `lastIndex`, so `.test()` on the same regex alternates `true`, `false`, `true`. Never use `g` with `.test()`.
- **Catastrophic backtracking:** a nested quantifier like `(a+)+` takes about 2^n attempts when the input almost matches (`'aaaa…ab'` against `/^(a+)+$/`). Each +2 on n roughly quadruples the time (re-run in Node v22: about 20 ms, 86 ms and 330 ms for n = 22, 24 and 26). Fix 1: rewrite without nesting (`/^a+$/`, same strings accepted). Fix 2: reject long input before the regex runs.
- When not to use regex: for a plain check use `includes`, `startsWith`, `endsWith`. Use regex when the pattern has real shape (digits, boundaries, repeats).

## Day 17 — reduce (`17-reduce.js`, `17-reduce-warmup.js`, `17-reduce-recheck.js`)

`arr.reduce((acc, item) => newAcc, initialValue)`: `acc` carries the result so far. The callback **must return the next `acc`** every round. Forgetting `return` makes `acc` `undefined` on the next round.

```js
[12, 5, 8, 20].reduce((acc, p) => acc + p, 0);           // sum -> 45
cart.reduce((acc, i) => acc + i.price * i.qty, 0);        // total of objects
```

**Initial value:**
- Always give one. It also sets the **type** of the result.
- Without it, `acc` starts as element 0 and the callback runs `length - 1` times (3 times for 4 elements). `[7].reduce(fn)` returns `7` and the callback never runs.
- `[].reduce(fn)` with no initial value throws `TypeError: Reduce of empty array with no initial value`. With an initial value of `0` it returns `0`.
- With objects and no initial value, `acc` is the first **object**, so `acc + item.price` gives a string like `"[object Object]2030"`.
- Maximum: use `-Infinity` as the initial value. `0` is wrong when every number is negative (`[-5, -2, -9]` would return `0`).

**Frequency count:**

```js
['apple', 'pen', 'apple'].reduce((acc, x) => {
  acc[x] = (acc[x] ?? 0) + 1;
  return acc;
}, {});
// { apple: 2, pen: 1 }
```

**Group-by:**

```js
books.reduce((acc, b) => {
  acc[b.genre] ??= [];   // create the group only when it does not exist yet
  acc[b.genre].push(b);
  return acc;
}, {});
```

`a ??= b` assigns only when `a` is `null` or `undefined`. `||=` assigns when falsy, `&&=` when truthy.

## Day 18 — Destructuring, spread, rest (`18-destructuring.js`, plus `18-recheck.js`, `18-recheck-filter.js`)

**Array destructuring is by position:**

```js
const [first, second] = colors;
const [a, , c] = colors;         // skip the second
const [x, y, z, w, v] = colors;  // extras beyond the array are undefined
```

**Object destructuring is by key name:**

```js
const { username, id } = user;             // order does not matter
const { username: displayName } = user;    // rename: the variable is displayName
const { country = 'ID' } = user;           // default
const { nickname: alias = 'none' } = user; // rename + default
```

- A default applies **only for `undefined`**. With `{ age: 0, email: null, role: undefined }`, `age` stays `0`, `email` stays `null`, and only `role` takes its default.
- **Nested:** `const { address: { geo: { lat, lng } } } = profile;`. A key followed by `:` and a pattern (`address:`) is only a **path**. It does not create a variable, so `typeof address` is `'undefined'`. Every other name in the pattern becomes a variable, and with a rename (`x: y`) the variable is `y`.
- **In parameters:** `function describeBook({ title, author }) {...}`. Add `= {}` after the pattern so calling it with no argument does not throw: `function f({ a = 1 } = {}) {...}`.

**Spread `...`** copies the top level only (**shallow copy**):

```js
const copy = { ...person };      // copy.name = 'X' leaves person.name alone
copy.address.city = 'Jakarta';   // person.address.city is also 'Jakarta' — nested objects are shared
console.log(person.address === copy.address); // true
```

- `const alias = nums` makes **no copy**: both names point to the same array, and `===` between arrays or objects compares references.
- **Merge:** `{ ...base, ...override }` — the later one wins. Nested objects are replaced whole, not merged key by key. A key that exists with the value `undefined` still overrides, unlike a missing key.
- Position matters: `{ ...base, port: 9000 }` gives `port: 9000`, `{ port: 9000, ...base }` gives `port: 3000`.

**Rest** collects the remainder:

```js
const { password, ...safeAccount } = account; // safeAccount has everything except password
const [firstLetter, ...tail] = letters;
const [ , ...afterFirst] = letters;
const [l1, l2, l3, l4, ...none] = letters;    // none is [] when nothing remains
```

## Day 19 — Chain-first and Set (`19-chain-first.js`)

- Chain pattern: `.filter(...).sort(...).map(...)`, or `str.split(' ').filter(...).map(...).join('-')`. Plan each step before writing it: keep, order, reshape.
- `sort` mutates, but `filter` returned a new array first, so sorting inside a chain does not touch the source.
- **Set** stores unique values. `new Set(arr)`, `set.add(x)` (chainable), `set.has(x)`, `set.size` (**not** `.length`). Deduplicate: `[...new Set(arr)]`. Case-insensitive dedupe: lowercase first, `[...new Set(letters.map((e) => e.toLowerCase()))]`.
- A Set compares objects by reference: `{ x: 1 }` and another `{ x: 1 }` count as two items.
- Honest note from the file: the chains were used because the task said so. What I reach for first when nothing tells me is **not tested yet**.

## Day 20 — Problem solving (`20-problems.js`)

Method before code: restate the problem, note the constraints, work an example by hand, name the pattern, state the brute force and its complexity, then write the solution.

| Problem | Pattern | Solution idea | Time / space |
|---|---|---|---|
| Contains Duplicate | hash set for seen-before | `new Set(nums).size !== nums.length` | O(n) / O(n) |
| Valid Anagram | sort and match | sort both strings, compare | O(n log n) / O(n) |
| Two Sum | hash map as lookup | per number, check whether `target - n` is already stored, else store `n: index` | O(n) / O(n) |

Brute force for all three is a nested loop, O(n²). For Valid Anagram there is also an O(n) route: count letters with the Day 9 frequency pattern and compare the counts (my addition, not in the file).

---

# Reflex table: loop shape to chain

| The loop is doing... | Reach for |
|---|---|
| a new value for every element | `map` |
| keeping some elements | `filter` |
| the first element that fits | `find` |
| "is there at least one" / "are they all" | `some` / `every` |
| one result from many (sum, max, count, group) | `reduce` |
| removing duplicates | `[...new Set(arr)]` |
| keep, then reshape | `filter(...).map(...)` |

# Gate Item 4 patterns (from memory)

```js
const reverseString = (s) => s.split('').reverse().join('');
const dedupe = (arr) => [...new Set(arr)];
const frequency = (arr) =>
  arr.reduce((acc, x) => {
    acc[x] = (acc[x] ?? 0) + 1;
    return acc;
  }, {});
```

Loop version of the frequency count is the Day 9 pattern above.

---

# Corrections to comments in my own files

Found when re-reading the whole set against actual Node output. The code runs fine, but these comments say something untrue. Fix them before the repo is read by anyone else.

1. `01-declarations.js`, line 1: "would be an error because x1 is not declared". That is only true in strict mode. In a plain Node file, `x1 = 3` silently creates a global variable. With `'use strict'` (or in an ES module) it throws `ReferenceError`.
2. `11-conditionals.js`, the `else` message: it says "either less than 45 or more than 90". The `else` actually catches ages below 45 **and 56–59**. Ages 90 and over never reach it.
3. `12-equality.js`, line 12 (`[] == ''`): the comment says both sides become number `0`. They do not. `[]` becomes the string `''`, then `'' == ''` compares two strings. (Line 11, `[] == false`, does go through `0`.)
4. `14-arrows-scope.js`, the `this` notes: at the top level of a Node file `this` is `module.exports` (`{}`), not "undefined-ish". Inside a regular `setTimeout` callback, `this` is the `Timeout` object. `this.name` is still `undefined` in both cases, so the conclusions hold.
5. `16-filter-find.js`, the last comment ("always filter first, otherwise elements go missing and cause undefined"): `map` never drops elements and never produces `undefined` by itself. Order depends on what each step needs (see Day 16).
6. `17-reduce.js`, Item 2 comparison: the real reason for an initial value is that without one `acc` starts as the first element, so for objects `acc` is an object and the arithmetic produces strings like `"[object Object]2030"`.
7. Typos in expected-output comments: `08-objects.js` (`lngL`), `09-object-methods.js` (`Items:` should be `items:`), `10-iteration.js` (`indixes`), `week2-checkpoint.js` lines 19 and 21 (`{ quantity: 7, 'Sydney }` is missing `location:` and the closing quote) and line 29 (missing the closing quote after `Sydney`).