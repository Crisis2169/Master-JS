// const cart = [
//   { name: "Keyboard", price: 1200, quantity: 1 },
//   { name: "Mouse", price: 600, quantity: 2 },
//   { name: "Headphones", price: 1800, quantity: 1 },
// ];

// function iterateCart (arr,code= ""){
//     let amount = 0;
//     for (let i = 0; i< arr.length; i++){
//         console.log(
//           `Product :${arr[i].name}, `+
//           `Price : ${arr[i].price}, `+
//           `Quantity : ${arr[i].quantity}, `+
//           `Subtotal = ${arr[i].price * arr[i].quantity}`
//         );
//         amount += arr[i].price * arr[i].quantity;
//     }
    
//     if (amount > 3000) {
//         amount -= amount / 10;
//     }
        
//     if (code.toUpperCase() === "EXTRA5") {
//       amount -= amount / 20;
//     }
    
//     return amount;
// };

// const finalAmount = iterateCart(cart,"EXTRA5");
// console.log(`Final amount is ${finalAmount}`);



const ani = [
  { category: "Food", amount: 250 },
  { category: "Travel", amount: 100 },
  { category: "Food", amount: 150 },
  { category: "Shopping", amount: 800 },
  { category: "Travel", amount: 200 },
  { category: "Food", amount: 300 },
];

function analyzeExpenses(expenses){
    let totals = {};
    
    for(let i = 0; i<expenses.length; i++ ){
        let category = expenses[i].category;
        let amount = expenses[i].amount;

        if (!(typeof category === "string" && category.trim().length > 0) || !(amount != Infinity && amount >= 0)){
          continue;
        }

        if (totals[category] !== undefined) {
          totals[category] += amount ;
        } else {
          totals[category] = amount;
        }
    }
    return totals;
};

function findHighestCategory(totals) {
  let highestCategory;
  let highestAmount = 0;
  let kes = Object.keys(totals);

  for (let i = 0; i< kes.length; i++){
    if (totals[kes[i]] > highestAmount){
      highestAmount = totals[kes[i]];
      highestCategory = kes[i];
    }
  
  }

  return highestCategory;
}

function getExpenseReport(expenses){
  let final = {};
  if (expenses.length == 0){
    final = {
      total: 0,
      categories: {},
      highestCategory: null,
    };
    return final
  }

  let expenseFor = analyzeExpenses(expenses);
  let values = Object.values(expenseFor);
  let total = 0;
  for (let i = 0; i<values.length; i++){
    total += values[i];
  }
  final.total = total;
  final.categories = expenseFor;
  let highcat = findHighestCategory(expenseFor);
  final.highestCategory = highcat;

  return final;
}

let mani = [];
let allfinal = getExpenseReport(ani)
console.log(allfinal)

