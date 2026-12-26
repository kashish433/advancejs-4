   // task1   
function addPure(total, num) {
    return total + num;
}

const newTotal = addPure(10, 5);
console.log(newTotal);

//TASK2 

const grades = [85, 90, 78, 92, 88];

function getAverage(grades) {
    const sum = grades.reduce((total, grade) => total + grade, 0);
    return sum / grades.length;
}

const averageGrade = getAverage(grades);
console.log(averageGrade);

//TASK3 
const applyDiscount = rate => price => price - (price * rate);

const apply10 = applyDiscount(0.1);

console.log(apply10(200));

//TASKS 4
const products = [
    { name: "Book", price: 200 },
    { name: "Pen", price: 30 },
    { name: "Laptop", price: 50000 },
    { name: "Bag", price: 700 }
];

const finalTotal = products
    .filter(product => product.price > 500)
    .map(product => product.price * 0.9)
    .reduce((total, price) => total + price, 0);

console.log("Final total after discount:", finalTotal);