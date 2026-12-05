const people = [
  { name: 'Ani', city: 'Sydney' },
  { name: 'Budi', city: 'Jakarta' },
  { name: 'Citra', city: 'Sydney' },
  { name: 'Dewi', city: 'Melbourne' },
  { name: 'Eko', city: 'Jakarta' },
];

console.log(people.reduce((acc, person) => {
  if (acc[person.city] === undefined) {
    acc[person.city] = [person];
  } else {
    acc[person.city].push(person);
  }
  return acc;
}, {}));