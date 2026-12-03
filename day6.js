const orders = [
  {
    id: 101,
    customer: "Rahul",
    items: [
      { name: "Laptop", category: "Electronics", price: 50000, quantity: 1 },
      { name: "Mouse", category: "Accessories", price: 500, quantity: 2 },
    ],
    status: "delivered",
    payment: "paid",
  },
  {
    id: 102,
    customer: "Priya",
    items: [
      { name: "Phone", category: "Electronics", price: 25000, quantity: 1 },
      { name: "Headphones", category: "Accessories", price: 2000, quantity: 1 },
    ],
    status: "pending",
    payment: "unpaid",
  },
  {
    id: 103,
    customer: "Amit",
    items: [
      { name: "Keyboard", category: "Accessories", price: 1500, quantity: 1 },
      { name: "Monitor", category: "Electronics", price: 12000, quantity: 2 },
    ],
    status: "delivered",
    payment: "paid",
  },
  {
    id: 104,
    customer: "Sneha",
    items: [
      { name: "Tablet", category: "Electronics", price: 18000, quantity: 1 },
    ],
    status: "cancelled",
    payment: "unpaid",
  },
];

let task1 = orders
            .flatMap(item => item.items)
            .map(product => product.name);
// console.log(task1);

// let task2 = orders
//             .flatMap(item => item.items)
//             .some(prices => prices.price > 40000);

let task2 = orders.some((order) =>
  order.items.some((prices) => prices.price > 40000),
);
// console.log(task2);

let task3 = orders[0].items.every((order) => order.price > 100);

// console.log(task3);

let task4 = orders
            .filter((stat) => stat.status === "delivered")
            .flatMap(item => item.items)
            .map(names => names.name);
            // console.log(task4);

let task5 = orders
            .reduce((acc,curr) => {
                let total = curr.items.reduce((sum,product) => {                    
                    return sum + product.price*product.quantity;
                }, 0);

                if (acc[curr.customer]){
                    acc[curr.customer] += total;
                }
                else{
                    acc[curr.customer] = total;
                }

                // acc[curr.customer] = (acc[curr.customer] || 0) + total;
                return acc;
            },{});
            // console.log(task5);

// let task6 = orders
//             .reduce((acc,curr) => {
//                 let final = curr.items.reduce((sum, product) => {
//                 return sum + (product.price + product.quantity);
//             },0);
//             if (acc[curr.category]) {
//               acc[curr.category] += final;
//             } else {
//               acc[curr.category] = final;
//             }
//             return acc;
//             },{});
//             console.log(task6);

let task6 = orders.reduce((acc, curr) => {
  curr.items.reduce((sum, product) => {
    let revenue = product.price * product.quantity;

    // Store revenue using product.category here
    if(acc[product.category]){
        acc[product.category] += revenue;
    }
    else{
        acc[product.category] = revenue;
    }
    return sum + revenue;
  }, 0);

  return acc;
}, {});

console.log(task6);