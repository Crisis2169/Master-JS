// const expenses = [120, 250, 80, 50];

function getTotalExpenses(expenses) {
  return expenses.reduce((acc, sum) => acc + sum, 0);
}

// console.log(getTotalExpenses(expenses));

// const students = [
//   { name: "A", passed: true },
//   { name: "B", passed: false },
//   { name: "C", passed: true },
//   { name: "D", passed: true },
// ];

function countPassedStudents(students) {
  return students.reduce((acc, student) => {
    if (student.passed === true) {
      acc++;
    }
    return acc;
  }, 0);
}

// console.log(countPassedStudents(students));

function countByResult(students) {
  return students.reduce(
    (acc, current) => {
      if (current.passed === true) {
        acc.passed += 1;
      } else {
        acc.failed += 1;
      }
      return acc;
    },
    { passed: 0, failed: 0 },
  );
}
// let ani = []
// console.log(countByResult(ani));

const products = [
  { name: "Laptop", price: 60000, inStock: true },
  { name: "Mouse", price: 800, inStock: true },
  { name: "Keyboard", price: 1500, inStock: false },
  { name: "Monitor", price: 12000, inStock: true },
  { name: "Headphones", price: 2000, inStock: true },
];

// function getAvailableProductNames(products){
//     const nameOfProduct = products.filter(product => product.price < 15000 && product.inStock === true);
//     return nameOfProduct.map(product => product.name);
// }

function getAvailableProductNames(products) {
  return products
    .filter((product) => product.price < 15000 && product.inStock === true)
    .map((product) => product.name);
}

// console.log(getAvailableProductNames(products));

function getTotalAvailableStockValue(products) {
  return products
    .filter((product) => product.price < 15000 && product.inStock === true)
    .reduce((acc, sum) => acc + sum.price, 0);
}
// console.log(getTotalAvailableStockValue(products));

function getAffordableProductNames(products) {
  return products
    .filter((product) => product.price < 15000 && product.inStock === true)
    .map((product) => product.name)
    .sort();
}

// console.log(getAffordableProductNames(products))

const expenses = [
  { category: "Food", amount: 500 },
  { category: "Travel", amount: 1200 },
  { category: "Food", amount: 300 },
  { category: "Shopping", amount: 2000 },
  { category: "Travel", amount: 400 },
];

function getTotalFoodExpenses(expenses) {
  return expenses
    .filter((expense) => expense.category === "Food")
    .reduce((acc, sum) => acc + sum.amount, 0);
}

// console.log(getTotalFoodExpenses(expenses));

function getCategoryTotals(expenses) {
  return expenses 
    .reduce((acc, cat) => {
        if(acc[cat.category] === undefined){
            acc[cat.category] = 0;
        }

        acc[cat.category] += cat.amount;

        return acc;

    },{})
}
let esp=[]
console.log(getCategoryTotals(expenses));
