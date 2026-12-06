// Item 1: 3 problems solved chain-first, no imperative version written

const products = [
  { name: 'Pen', price: 12, inStock: true },
  { name: 'Notebook', price: 35, inStock: true },
  { name: 'Backpack', price: 90, inStock: true },
  { name: 'Ruler', price: 8, inStock: false },
  { name: 'Marker', price: 22, inStock: true },
  { name: 'Stapler', price: 48, inStock: false },
];

const students = [
  { name: 'Rina', score: 82 },
  { name: 'Tono', score: 55 },
  { name: 'Sari', score: 91 },
  { name: 'Dika', score: 48 },
  { name: 'Lia', score: 67 },
];

const sentence = 'the quick brown fox jumps over the lazy dog';

// Problem 1: names of the in-stock products priced under 50, cheapest first
// Expected: [ 'Pen', 'Marker', 'Notebook' ]
// Plan: use the filter first (check condition: inStock === true && price < 50), then chains with sort from the cheapest to the most expensive,
// then chains with map to modify the form from a whole object into value of name key only for each element of the array
const filteredSortedProducts = products
    .filter((product) => product.inStock === true && product.price < 50)
    .sort((a, b) => a.price-b.price)
    .map((product) => product.name);
console.log(filteredSortedProducts);

// Problem 2: total score of the students who passed (score of 60 or above)
// Expected: 240
// Plan: just only use one method of array, which is reduce method with instructed condition and initial value zero, 
// then culmulatively add the initial value while the condition is true, then return the result
const totalPassedStudent = students.reduce((acc, s) => s.score >= 60 ? acc + s.score : acc, 0);
console.log(totalPassedStudent);

// Problem 3: take the words longer than 3 letters, capitalize the first letter of each, join them with '-'
// Expected: 'Quick-Brown-Jumps-Over-Lazy'
// Plan: use chaining of split.filter.map.join
// split for make the sentence with string form into array of words
// then filter them use the instructed condition (> 3 letters for each word)
// then modify each element use map to produce desired form of filtered form (capitalize the first letter of each)
// then finally join them into 1 string sentence again with '-' for each merged part
const problem3Result = sentence
    .split(' ')
    .filter((w) => w.length > 3)
    .map((w) => {
        const head = w[0].toUpperCase();
        const [, ...tail] = w;
        return head + tail.join('');
    })
    .join('-');
console.log(problem3Result);

// Item 2: new Set from an array, deduplicate, then convert back with spread

const visits = [3, 8, 3, 5, 8, 8, 1];
const letters = ['a', 'B', 'A', 'b', 'a'];
const p1 = { x: 1 };
const p2 = { x: 1 };
const points = [p1, p2, p1];

// Task 1: build a Set from visits and log the Set itself
// Prediction: Set(4) { 3, 8, 5, 1 }
const visitsSet = new Set(visits);
console.log(visitsSet);

// Task 2: convert that Set back to an array with spread and log it
// Prediction: [ 3, 8, 5, 1 ]
const convertBack = [...visitsSet];
console.log(convertBack);

// Task 3: deduplicate letters in one line, case-sensitive, and log the result
// Prediction: [ 'a', 'B', 'A', 'b' ]
const deduplicatedLetters = [...new Set(letters)];
console.log(deduplicatedLetters);

// Task 4: deduplicate letters again, but treat 'a' and 'A' as the same (lowercase first, chain it), and log the result
// Prediction: [ 'a', 'b' ]
const deduplicatedLettersAgain = [...new Set(letters.map((e) => e.toLowerCase()))];
console.log(deduplicatedLettersAgain);

// Task 5: deduplicate points and log how many items are left (use .length on the array)
// Prediction: 2
const deduplicatedPoints = [...new Set(points)];
console.log(deduplicatedPoints.length);

// Item 3: Set has, add, size

const seen = new Set(['red', 'green']);

// Task 1: log seen.size
// Prediction: 2
console.log(seen.size);

// Task 2: add 'blue' to seen, then log seen.size
// Prediction: 3
seen.add('blue');
console.log(seen.size);

// Task 3: add 'red' to seen again, then log seen.size
// Prediction: 3
seen.add('red');
console.log(seen.size);

// Task 4: log seen.has('green') and seen.has('Green')
console.log(seen.has('green')); // true
console.log(seen.has('Green')); // false

// Task 5: chain two adds in one statement ('pink' and 'black'), then log seen
// Prediction: Set(5) { 'red', 'green', 'blue', 'pink', 'black' }
seen.add('pink').add('black');
console.log(seen);

// Task 6: log typeof seen.size and seen.length
console.log(typeof seen.size); // number
console.log(typeof seen.length); // undefined

// Success Check: Did you reach for the chain first, or did you have to stop yourself writing a loop?
// Honest answer: I used chains on all 3 problems, but only because the task told me to. I felt no urge to write a loop,
// so today showed that I can follow the instruction, not yet that chains are my default.
// Problem 3 I wrote first and planned after, because the plan was easier to explain once I understood the flow.
// My rule of thumb: simple transformations go in a chain, long multi-step logic with nested operations goes in a loop.
// Not tested yet: what I write first when nothing tells me which style to use
// (under time pressure I said I would pick a for loop with a temp variable).