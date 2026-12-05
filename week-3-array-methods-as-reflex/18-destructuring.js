// Item 1: Array destructuring, including skipping elements
const colors = ['red', 'green', 'blue', 'yellow'];
const scores = { alice: 90, bob: 75 };

// Collect the first element and the second element from the colors to two variables
const [first1, second1] = colors;
console.log(`${first1} and ${second1}`); // red and green
// Get the first and the third element (skip the second element)
const [first2, , third1] = colors;
console.log(`${first2} and ${third1}`); // red and blue
// Get only the second element
const [, second2] = colors;
console.log(`${second2}`); // green
// Use 5 variables
const [first3, second3, third2, fourth1, fifth1] = colors; 
console.log(`${first3}, ${second3}, ${third2}, ${fourth1}, ${fifth1}`); // red, green, blue, yellow, undefined
// Loop over Object.entries(scores) with for...of, destructure each pair, and print one line per person
for (const [key, value] of Object.entries(scores)) {
    console.log(`key: ${key}, value: ${value}`)
}
// key: alice, value: 90
// key: bob, value: 75

// Item 2: Object destructuring with a rename and a default value
const user = { id: 1, username: 'naufal', age: 0, email: null, role: undefined };

// Take username and id by key name, in a different order than in the object
const { username, id } = user;
console.log(`${username} and ${id}`);
// Prediction: naufal and 1

// Rename username to displayName while destructuring
const { username: displayName } = user;
console.log(`${displayName}`);
// Prediction: naufal

// Take country, a key that does not exist in user, with the default 'ID'
const { country = 'ID' } = user;
console.log(country);
// Prediction: ID

// Take age, email and role, each with a default of your choice (which defaults are used?)
const { age = 21, email = 'user123@gmail.com', role = 'st' } = user;
console.log(`${age}, ${email}, and ${role}`);
// Prediction: 0, null, and st

// Take nickname, a key that does not exist in user, rename it to alias, with the default 'none'
const { nickname: alias = 'none' } = user;
console.log(alias);
// Prediction: none

// Item 3: Nested destructuring, two levels deep
const profile = { name: 'Ani', address: { city: 'Solo', geo: { lat: -7.56, lng: 110.82 } } };

// Take city from inside address in one destructuring line (one level of nesting)
const { address: { city } } = profile;
console.log(city);
// Prediction: Solo

// Take lat and lng from inside address.geo in one destructuring line (two levels of nesting)
const { address: { geo: { lat, lng } } } = profile;
console.log(`lat: ${lat}, lng: ${lng}`);
// Prediction: lat: -7.56, lng: 110.82

// Take city from inside address and rename it to town
const { address: { city: town } } = profile;
console.log(town);
// Prediction: Solo

// Take zip from inside address (it does not exist) with the default '00000'
const { address: { zip = '00000' } } = profile;
console.log(zip);
// Prediction: 00000

// Log typeof address after the lines above, to check whether address became a variable
console.log(typeof address);
// Prediction: undefined

// Note: in nested destructuring, a default like `= {}` on the middle object only
// applies when it is undefined. If it is null, it still throws a TypeError.
// Optional chaining (source.address?.city) handles both null and undefined.
// const { address: { city } = {} } = { address: null }; // TypeError

// Item 4: Destructuring in a function parameter list
const book = { title: 'Dune', author: 'Herbert', year: 1965 };
const bookNoYear = { title: 'Emma', author: 'Austen' };
const books = [book, bookNoYear];

// Write describeBook with title and author destructured in its parameter list, returning "Dune by Herbert"; call it with book
function describeBook({ title, author }) {
    return (`${title} by ${author}`);
}
console.log(describeBook(book));
// Prediction: Dune by Herbert

// Write formatBook that also destructures year with the default 'unknown', returning "Emma (Austen, unknown)"; call it with bookNoYear
function formatBook({ title, author, year = 'unknown'} ) {
    return (`${title} (${author}, ${year})`);
}
console.log(formatBook(bookNoYear));
// Prediction: Emma (Austen, unknown)

// Write formatBookSafe, same as formatBook but with a "= {}" fallback after the pattern; call it with no argument at all
function formatBookSafe({ title = 'unknown', author = 'unknown', year = 'unknown' } = {}) {
    return (`${title} (${author}, ${year})`);
}
console.log(formatBookSafe());
// Prediction: unknown (unknown, unknown)
// Note: if not use default value "unknown", it would be printed as undefined

// Use an arrow function with a destructured parameter inside .map to get an array of all titles from books
console.log(books.map(({ title }) => title));
// Prediction: [ 'Dune', 'Emma' ]

// Write sumPair with an array pattern in its parameter list, returning the sum of the two numbers; call it with [3, 4]
function sumPair([ aa1, bb2 ]) {
    return aa1 + bb2;
}
console.log(sumPair([3, 4]));
// Prediction: 7

// Item 5: Spread to copy an array and an object, then prove it is a shallow copy
const nums = [1, 2, 3];
const person = { name: 'Ani', address: { city: 'Solo' } };
const team = [{ id: 1 }, { id: 2 }];

// Task 1: Make numsCopy from nums with spread, push 4 into numsCopy, log both nums and numsCopy
const numsCopy = [...nums];
numsCopy.push(4);
console.log(`numsCopy: ${numsCopy}, nums: ${nums}`);
// Prediction: numsCopy: 1,2,3,4, nums: 1,2,3

// Task 2: Make numsAlias with plain assignment (const numsAlias = nums), push 99 into numsAlias, log nums, then log nums === numsAlias and nums === numsCopy
const numsAlias = nums;
numsAlias.push(99);
console.log(nums); // [ 1, 2, 3, 99 ]
console.log(nums === numsAlias); // true
console.log(nums === numsCopy); // false

// Task 3: Make personCopy from person with spread, change personCopy.name to 'Budi', log person.name and personCopy.name
const personCopy = {...person};
personCopy.name = 'Budi';
console.log(person.name); // 'Ani'
console.log(personCopy.name); // 'Budi'

// Task 4: Change personCopy.address.city to 'Jakarta', log person.address.city, then log person.address === personCopy.address
personCopy.address.city = 'Jakarta';
console.log(person.address.city); // Jakarta
console.log(person.address === personCopy.address); // true

// Task 5: Make teamCopy from team with spread, change teamCopy[0].id to 100, push { id: 3 } into teamCopy, log team[0].id and team.length
const teamCopy = [...team];
teamCopy[0].id = 100;
teamCopy.push({ id: 3 });
console.log(team[0].id); // 100, it's shared due to it's on layer 2 (object inside an array)
console.log(team.length); // 2, not changed, teamCopy is a new array, level 1 is a new array and level 2 got shared

// Item 6: Spread to merge two objects, and observe which value wins
const base = { host: 'localhost', port: 3000, debug: false };
const override = { port: 8080, debug: true, secure: true };
const a1 = { id: 1, tags: { color: 'red', size: 'M' } };
const a2 = { id: 2, tags: { color: 'blue' } };
const patch = { port: undefined };

// Task 1: Merge base and override into config1 with spread (base first, then override), log config1
const config1 = { ...base, ...override };
console.log(config1);
// Prediction: { host: 'localhost', port: 8080, debug: true, secure: true }

// Task 2: Merge in the reverse order into config2 (override first, then base), log config2 (predict the values; key order is optional)
const config2 = { ...override, ...base };
console.log(config2);
// Prediction: { port: 3000, debug: false, secure: true, host: 'localhost' }

// Task 3: Log base.port and override.port after Task 1 and 2, to check that the originals did not change
console.log(base.port); // 3000
console.log(override.port); // 8080

// Task 4: Merge a1 and a2 into merged4 (a1 first, then a2), log merged4. Is tags merged key by key, or replaced as a whole?
const merge4 = { ...a1, ...a2 };
console.log(merge4);
// Prediction: { id: 2, tags: { color: 'blue' } } so it's got replaced as a whole due to the same key name

// Task 5: Merge base and patch into config5 (base first, then patch), log config5.port. Does a key with the value undefined behave like a missing key?
const config5 = { ...base,...patch };
console.log(config5.port);
// Prediction: undefined
// it's has different behaviour: if they key exist it will still counts on the process, otherwise will not even matter on the process

// Task 6: Log { ...base, port: 9000 } and { port: 9000, ...base } and compare the two port values
console.log({ ...base, port: 9000 }); // { host: 'localhost', port: 9000, debug: false }
console.log({ port: 9000, ...base }); // { port: 3000, host: 'localhost', debug: false }

const emptyPatch = {};
const undefPatch = { port: undefined };

console.log(emptyPatch.port); // undefined
console.log(undefPatch.port); // undefined

console.log(Object.keys(emptyPatch)); // []
console.log(Object.keys(undefPatch)); // [ 'port' ]

console.log({ ...base, ...emptyPatch }.port); // 3000
console.log({ ...base, ...undefPatch }.port); // undefined

// Item 7: Rest in destructuring: pull one key out and collect the remainder
const account = { id: 7, name: 'Ani', password: 'secret', role: 'admin' };
const letters = ['a', 'b', 'c', 'd'];

// Task 1: Take id from account into a variable named accountId (rename), and collect the remaining keys into others; log accountId and others
const { id: accountId, ...others } = account;
console.log(accountId); // 7 
console.log(others); // { name: 'Ani', password: 'secret', role: 'admin' }

// Task 2: Take password out of account and collect the rest into safeAccount; log safeAccount, then log account to check that the original is unchanged
const { password, ...safeAccount } = account;
console.log(safeAccount); // { id: 7, name: 'Ani', role: 'admin' }
console.log(account); // { id: 7, name: 'Ani', password: 'secret', role: 'admin' }

// Task 3: Take the first element of letters into firstLetter and collect the rest into tail; log both
const [ firstLetter, ...tail ] = letters;
console.log(firstLetter); // a
console.log(tail); // [ 'b', 'c', 'd' ]

// Task 4: Skip the first element of letters and collect the rest into afterFirst, in one line; log afterFirst
const [ , ...afterFirst ] = letters;
console.log(afterFirst); // [ 'b', 'c', 'd' ]

// Task 5: Take all four elements of letters into l1, l2, l3, l4 and add ...none at the end; log none. What is it when nothing remains?
const [ l1, l2, l3, l4, ...none ] = letters;
console.log(none); // []

// Success Check: nested destructuring with a rename and a default, from memory
const order = { id: 501, customer: { name: 'Sari', address: { city: 'Bandung' } } };

// Task 1: Write ONE destructuring line (a single const) on order that takes three things:
//   name from customer, renamed to buyer
//   city from customer.address, renamed to shipCity
//   postcode from customer.address (it does not exist), with the default '00000'
// Then log buyer, shipCity and postcode.
const { customer: { name: buyer, address: { city: shipCity, postcode = '00000' } } } = order;
console.log(buyer); // Sari
console.log(shipCity); // Bandung
console.log(postcode); // 00000

// Task 2: Log typeof customer and typeof address (after the line in Task 1). Do they exist as variables?
console.log(typeof customer); // undefined 
console.log(typeof address); // undefined
// they are both not exist

// Honest note: written from memory, I did not scroll up or look at any earlier item, and I did not ask for help.
// I hesitated on whether customer and address become variables. Checked with typeof: both are undefined.
// Rule I concluded: a key written as x: { or x: [ is only a path into the value, so no variable is created.
// Every other name in the pattern becomes a variable, and with a rename (x: y) the variable is y, not x.