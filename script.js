
function print(message) {
    output.textContent += message + "\n";
}





const employee = {
    name: "Raghav",
    salary: 30000,
    experience: 6
};

let bonus = 0;

if (employee.experience >= 5) {
    bonus = employee.salary * 0.20;
} else if (employee.experience >= 2) {
    bonus = employee.salary * 0.10;
} else {
    bonus = employee.salary * 0.05;
}

const finalSalary = employee.salary + bonus;

print(`Employee Name : ${employee.name}`);
print(`Final Salary : ₹${finalSalary}`);
print("");


const studentName = "Kedhar";
const studentAge = 18;
const percentage = 75;

print(`Student Name : ${studentName}`);

if (studentAge >= 17) {
    if (percentage >= 60) {
        print("Admission Approved");
    } else {
        print("Admission Rejected");
    }
} else {
    print("Admission Rejected");
}

print("");

const choice = 1;

switch (choice) {
    case 1:
        print("Order Confirmed : Pizza");
        break;
    case 2:
        print("Order Confirmed : Burger");
        break;
    case 3:
        print("Order Confirmed : Shawarma");
        break;
    case 4:
        print("Order Confirmed : Fried Rice");
        break;
    default:
        print("Invalid Selection");
}

print("");


const students = [
    "Rahul",
    "Kavin",
    "John",
    "Praveen",
    "Aarya",
    "Vinod",
    "Sam",
    "Rajat",
    "Divya",
    "Ram"
];

for (const student of students) {
    print(student);
}

print(`Total Students : ${students.length}`);
print("");


const cart = [
    { product: "Mobile", price: 15000 },
    { product: "Headset", price: 2000 },
    { product: "Charger", price: 1000 }
];

let totalCartValue = 0;
let expensiveProduct = cart[0];

for (const item of cart) {
    print(`${item.product} - ₹${item.price}`);

    totalCartValue += item.price;

    if (item.price > expensiveProduct.price) {
        expensiveProduct = item;
    }
}

print(`Total Cart Value : ₹${totalCartValue}`);
print(`Most Expensive Product : ${expensiveProduct.product}`);
print("");


let balance = 10000;

function deposit(amount) {
    balance += amount;
}

function withdraw(amount) {
    if (amount <= balance) {
        balance -= amount;
    } else {
        print("Insufficient Balance");
    }
}

function checkBalance() {
    print(`Current Balance : ₹${balance}`);
}

deposit(5000);
withdraw(2000);
checkBalance();

print("");


const customerAge = 65;
let ticketPrice = 0;

if (customerAge < 5) {
    ticketPrice = 0;
} else if (customerAge <= 18) {
    ticketPrice = 100;
} else if (customerAge <= 60) {
    ticketPrice = 200;
} else {
    ticketPrice = 120;
}

print(`Ticket Price : ₹${ticketPrice}`);
print("");



const purchaseAmount = 6000;
let discount = 0;

if (purchaseAmount > 5000) {
    discount = purchaseAmount * 0.20;
} else if (purchaseAmount > 3000) {
    discount = purchaseAmount * 0.10;
} else if (purchaseAmount > 1000) {
    discount = purchaseAmount * 0.05;
}

const finalAmount = purchaseAmount - discount;

print(`Original Amount : ₹${purchaseAmount}`);
print(`Discount : ₹${discount}`);
print(`Final Amount : ₹${finalAmount}`);
print("");


const inventory = ["Rice", "Oil", "Sugar", "Milk", "Egg"];

inventory.push("Bread");
inventory.push("Butter");

inventory.shift();
inventory.pop();

print(`Milk Exists : ${inventory.includes("Milk")}`);

print("Final Inventory");

for (const item of inventory) {
    print(item);
}

print("");


const patient = {
    patientName: "Ravi",
    age: 40,
    disease: "Fever",
    doctor: "Dr. Kumar"
};

for (const key in patient) {
    print(`${key} : ${patient[key]}`);
}

const {
    patientName,
    age,
    disease,
    doctor
} = patient;

print(`Patient Name : ${patientName}`);
print(`Age : ${age}`);
print(`Disease : ${disease}`);
print(`Doctor : ${doctor}`);

print("");


function sendSMS() {
    print("SMS Sent To Customer");
}

function placeOrder(callback) {
    print("Order Placed Successfully");
    callback();
}

placeOrder(sendSMS);

print("");


function* cashbackOffers() {
    yield "10% Cashback";
    yield "20% Cashback";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

const offerGenerator = cashbackOffers();

print(offerGenerator.next().value);
print(offerGenerator.next().value);
print(offerGenerator.next().value);
print(offerGenerator.next().value);

print("");




const employees = [
    { id: 1, name: "Rahul", salary: 25000 },
    { id: 2, name: "Kavin", salary: 30000 },
    { id: 3, name: "John", salary: 40000 }
];


const allEmployees = [...employees];

let totalSalaryExpense = 0;
let highestSalaryEmployee = allEmployees[0];

for (const employee of allEmployees) {
    print(employee.name);

    totalSalaryExpense += employee.salary;

    if (employee.salary > highestSalaryEmployee.salary) {
        highestSalaryEmployee = employee;
    }
}


function calculateTotalSalary(...salaries) {
    let total = 0;

    for (const salary of salaries) {
        total += salary;
    }

    return total;
}

const totalSalary = calculateTotalSalary(
    allEmployees[0].salary,
    allEmployees[1].salary,
    allEmployees[2].salary
);

print(`Total Salary Expense : ₹${totalSalary}`);
print(`Highest Salary Employee : ${highestSalaryEmployee.name}`);

print("");


print("TASK 14 - RAILWAY RESERVATION SYSTEM");

let availableSeats = 50;

function bookSeats(seats) {
    if (seats > 0 && seats <= availableSeats) {
        availableSeats -= seats;

        print(`${seats} Seats Booked`);
        print(`Remaining Seats : ${availableSeats}`);
    } else {
        print("Booking Rejected - Seats Unavailable");
    }
}

bookSeats(10);
bookSeats(15);
bookSeats(30);

print("");





const products = {
    Mobile: 20000,
    Laptop: 50000,
    Headphone: 3000,
    Smartwatch: 5000
};

const selectedProducts = [
    "Mobile",
    "Headphone",
    "Smartwatch"
];

let totalAmount = 0;

for (const product of selectedProducts) {
    totalAmount += products[product];
}

const gst = totalAmount * 0.18;
const finalBill = totalAmount + gst;

print("Selected Products");

for (const product of selectedProducts) {
    print(product);
}

print(`Total Amount : ₹${totalAmount}`);
print(`GST (18%) : ₹${gst}`);
print(`Final Bill : ₹${finalBill}`);