const students = [
  { name: "Amit", marks: 85, age: 21 },
  { name: "Rahul", marks: 72, age: 22 },
  { name: "Sneha", marks: 95, age: 20 },
  { name: "Priya", marks: 85, age: 21 },
  { name: "Karan", marks: 60, age: 23 },
];

// const result = students.sort((a, b) => {
//   if (a.marks === b.marks) {
//     return a.age - b.age;
//   }

//   return b.marks - a.marks;
// });

// console.log(result);

const task1 = students.filter(student => student.marks >= 75)
                        .sort((a,b) => {
                            if(a.marks===b.marks){
                               return a.age - b.age;
                            }
                            else {
                               return b.marks - a.marks;
                            }
                        })
//                         .sort((a, b) => 
//                          b.marks - a.marks || a.age - b.age
//                          )
                        .map((student) => ({
                            name: student.name,
                            marks: student.marks
                        }));
                        
                        // .map((student) => ({name : student.name,marks : student.marks}));


// console.log(task1);

const employees = [
  { name: "Amit", department: "IT", salary: 50000 },
  { name: "Rahul", department: "HR", salary: 40000 },
  { name: "Sneha", department: "IT", salary: 60000 },
  { name: "Priya", department: "Sales", salary: 45000 },
  { name: "Karan", department: "HR", salary: 55000 },
  { name: "Neha", department: "Sales", salary: 50000 },
];

let task2 = employees
    .reduce((acc,curr) => {
    if(acc[curr.department]){
        acc[curr.department] += curr.salary;
    }
    else{
        acc[curr.department] = curr.salary;
    }
    return acc;
},{});

// console.log(task2);

const orders = [
  { id: 1, category: "Electronics", price: 20000, quantity: 1 },
  { id: 2, category: "Clothing", price: 1000, quantity: 3 },
  { id: 3, category: "Electronics", price: 15000, quantity: 2 },
  { id: 4, category: "Food", price: 500, quantity: 5 },
  { id: 5, category: "Clothing", price: 2000, quantity: 2 },
  { id: 6, category: "Food", price: 1000, quantity: 4 },
  { id: 7, category: "Electronics", price: 5000, quantity: 1 },
];

let task3 = orders.filter(order => order.price * order.quantity > 2000)
                    .reduce((acc,curr) => {
                        if(acc[curr.category]){
                            acc[curr.category] += curr.price*curr.quantity;
                        }
                        else{
                            acc[curr.category] = curr.price*curr.quantity;
                        }
                        return acc;
                    },{});
console.log(task3);

// Nullish coalescing operator
// acc[curr.category] = (acc[curr.category] ?? 0) + curr.price * curr.quantity;