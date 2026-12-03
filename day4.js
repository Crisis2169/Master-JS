// sort converts elements to string by default . then compares


let numbers = [10, 5, 100, 25, 2];

numbers.sort((a,b) => a-b);

// console.log(numbers);


// let products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Mouse", price: 500 },
//   { name: "Keyboard", price: 1500 },
//   { name: "Monitor", price: 12000 },
// ];


// products.sort((a,b) => a.price - b.price);

// console.log(products);

// let students = [
//   { name: "Rahul", marks: 75 },
//   { name: "Amit", marks: 92 },
//   { name: "Priya", marks: 68 },
//   { name: "Sneha", marks: 85 },
//   { name: "Karan", marks: 55 },
// ];

// students.sort((a,b) => b.marks - a.marks);

// console.log(students);

// let names = students
//             .map(student => student.name);

// console.log(names);


let employees = [
  { name: "A", salary: 30000, age: 25 },
  { name: "B", salary: 50000, age: 30 },
  { name: "C", salary: 40000, age: 22 },
  { name: "D", salary: 50000, age: 28 },
  { name: "E", salary: 25000, age: 26 },
];

let task2 = employees
            .filter(employee => employee.salary >= 30000)
            .sort((a,b) => b.salary - a.salary)
            .map(employee => employee.name);

// console.log(task2);

let products = [
  { name: "Laptop", price: 50000, rating: 4.5 },
  { name: "Mouse", price: 500, rating: 3.8 },
  { name: "Keyboard", price: 1500, rating: 4.7 },
  { name: "Monitor", price: 12000, rating: 4.2 },
  { name: "Headphones", price: 2000, rating: 4.8 },
  { name: "Phone", price: 30000, rating: 4.1 },
];

let task3 = products
            .filter(product => product.price < 15000 && product.rating > 4.0)
            .sort((a,b) => b.rating - a.rating)
            .map(product => product.name);

// console.log(task3);

let expenses = [
  { category: "Food", amount: 500 },
  { category: "Travel", amount: 1200 },
  { category: "Food", amount: 300 },
  { category: "Shopping", amount: 2000 },
  { category: "Travel", amount: 400 },
  { category: "Food", amount: 700 },
  { category: "Shopping", amount: 500 },
];

let task4 = expenses.reduce((acc, curr) => {
    if(acc[curr.category]){
        acc[curr.category] +=  curr.amount;
    }
    else{
        acc[curr.category] = curr.amount;
    }
    return acc;
},{});

// console.log(task4);

let students = [
  { name: "Rahul", subject: "Math", marks: 80 },
  { name: "Amit", subject: "Science", marks: 90 },
  { name: "Priya", subject: "Math", marks: 70 },
  { name: "Sneha", subject: "Science", marks: 85 },
  { name: "Karan", subject: "Math", marks: 95 },
];

let mark = students
            .reduce((acc, curr) => {
                if(acc[curr.subject]){
                    acc[curr.subject] += curr.marks;
                }
                else {
                    acc[curr.subject] = curr.marks;
                }
                return acc;
            }, {})

            // console.log(mark);


let orders = [
  { product: "Laptop", category: "Electronics", price: 50000, quantity: 1 },
  { product: "Mouse", category: "Electronics", price: 500, quantity: 2 },
  { product: "Shirt", category: "Fashion", price: 1000, quantity: 3 },
  { product: "Keyboard", category: "Electronics", price: 1500, quantity: 1 },
  { product: "Shoes", category: "Fashion", price: 2500, quantity: 2 },
  { product: "Watch", category: "Fashion", price: 3000, quantity: 1 },
];


let fTask = orders
  .filter((order) => order.price * order.quantity > 1000)
  .reduce((acc, curr) => {
    if(acc[curr.category]){
        acc[curr.category] += (curr.price)*(curr.quantity);
    }
    else {
        acc[curr.category] = curr.price * curr.quantity;
    }
    return acc;
  }, {});

console.log(fTask);