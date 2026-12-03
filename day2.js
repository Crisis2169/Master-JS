// Exercise 1 = Map
// const prices = [100, 200, 300, 400];

// function addGST(prices){
//     return prices.map(n => n*1.18);
// }

// let ad = addGST(prices);
// console.log(prices);
// console.log(ad);

// Exercise 2 = Filter

// const products = [
//   { name: "Mouse", price: 500 },
//   { name: "Keyboard", price: 1200 },
//   { name: "Monitor", price: 8000 },
//   { name: "USB Cable", price: 200 },
//   { name: "Headphones", price: 1500 },
// ];

// function getAffordableProducts(products){
//     let ans = products.map(n => n.price < 1000);
//     for (let i= 0; i<ans.length; i++){
//         if(ans){
//             return products[i];
//         }
//         else{
//             return 0;
//         }
//     }

// };

function getAffordableProducts(products) {
  return products.filter((product) => product.price < 1000);
}

// console.log(getAffordableProducts(products))

// Exercise 3 = Find

const users = [
  { id: 101, name: "Rahul", role: "Admin" },
  { id: 102, name: "Priya", role: "User" },
  { id: 103, name: "Amit", role: "Editor" },
  { id: 104, name: "Sneha", role: "User" },
];

function findUserById(users, id) {
  return users.find((user) => user.id > id - 1);
}

// console.log(findUserById(users, 103));

const products = [
  { id: 1, 
    name: "Mouse", 
    price: 500, 
    category: "Electronics", 
    inStock: true 
  },
  {
    id: 2,
    name: "Keyboard",
    price: 1200,
    category: "Electronics",
    inStock: true,
  },
  {
    id: 3,
    name: "Notebook",
    price: 100,
    category: "Stationery",
    inStock: false,
  },
  {
    id: 4,
    name: "Headphones",
    price: 2000,
    category: "Electronics",
    inStock: true,
  },
  { id: 5, 
    name: "Pen", 
    price: 50, 
    category: "Stationery", 
    inStock: true 
  },
];

function getProductNames(products) {
  return products.map(product => product.name);
}

function getAvailableElectronics(products) {
  return products.filter(product => product.category === "Electronics" && product.inStock === true)
}

function findProductById(products, id=1) {
  return products.find((product) => product.id === id);
}

// console.log(getProductNames(products));
// console.log(getAvailableElectronics(products));
// console.log(findProductById(products,5));

const orders = [
  {
    orderId: 101,
    customer: "Rahul",
    amount: 2500,
    status: "delivered",
  },
  {
    orderId: 102,
    customer: "Priya",
    amount: 800,
    status: "pending",
  },
  {
    orderId: 103,
    customer: "Amit",
    amount: 4500,
    status: "delivered",
  },
  {
    orderId: 104,
    customer: "Sneha",
    amount: 1200,
    status: "cancelled",
  },
  {
    orderId: 105,
    customer: "Neha",
    amount: 3200,
    status: "delivered",
  },
];

function getDeliveredOrders(orders){
    return orders.filter(order => order.status === "delivered");
}

function getCustomerNames(orders){
    return orders.map(order => order.customer);
}

function findOrder(orders, id){
    return orders.find(order => order.orderId === id);
}

function getHighValueDeliveredCustomers(orders){
    let fil = orders.filter(order => order.status === "delivered" && order.amount > 3000);
    return fil.map(n => n.customer);
}

// console.log(getDeliveredOrders(orders));
// console.log(getCustomerNames(orders));
// console.log(findOrder(orders,103));
// console.log(getHighValueDeliveredCustomers(orders));

const expenses = [
  { category: "Food", amount: 250 },
  { category: "Travel", amount: 1200 },
  { category: "Food", amount: 400 },
  { category: "Shopping", amount: 2000 },
  { category: "Travel", amount: 300 },
];

function getExpenseAmounts(expenses){
    return expenses.map(expense => expense.amount);
};

function getLargeExpenses(expenses){
  return expenses.filter(expense => expense.amount > 500);
};

function findExpenseByCategory(expenses, category){
  return expenses.find(expense => expense.category === category)
};

function getLargeExpenseCategories(expenses){
  const filt = expenses.filter(expense => expense.amount > 500);
  return filt.map(cat => cat.category);
};
// console.log(getExpenseAmounts(expenses));
// console.log(getLargeExpenses(expenses));
// console.log(findExpenseByCategory(expenses, "Travel"));
// console.log(getLargeExpenseCategories(expenses));

const students = [
  { name: "Aarav", marks: 85, passed: true },
  { name: "Diya", marks: 42, passed: false },
  { name: "Kabir", marks: 91, passed: true },
  { name: "Meera", marks: 67, passed: true },
  { name: "Ishaan", marks: 35, passed: false },
];

function getPassedStudents(students){
  return students.filter(student => student.passed === true);
}

function getTopStudentName(students){
  const st =  students.find(student => student.marks > 90);
  return st?.name;
}

function getHighScorers(students){
  const student = students.filter(student=> student.marks >= 80);
  return student.map(student => student.name);
}

console.log(getPassedStudents(students));
console.log(getTopStudentName(students));
console.log(getHighScorers(students));