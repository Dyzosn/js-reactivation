const orders = [
  { id: 1, customer: 'Ani', total: 120, paid: true },
  { id: 2, customer: 'Budi', total: 80, paid: false },
  { id: 3, customer: 'Citra', total: 200, paid: true },
  { id: 4, customer: 'Dewi', total: 45, paid: false },
  { id: 5, customer: 'Eko', total: 150, paid: true },
];
// TASK 1
console.log(orders.filter((order) => order.paid === true && order.total > 100).map((order) => order.customer));

// TASK 2
console.log(orders.find((order) => !order.paid));

// TASK 3
console.log(orders.find((order) => order.total > 500));

// TASK 4
console.log(orders.some((order) => order.total > 190));

// TASK 5
console.log(orders.every((order) => order.paid));