const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log(fruits);
// Output: ["Apple", "Banana", "Mango", "Orange", "Grapes"]

// First item is at index 0
console.log("First fruit:", fruits[0]);
// Last item is at index (length - 1)
console.log("Last fruit:", fruits[fruits.length - 1]);

fruits.push("Pineapple"); // Adds "Pineapple" to the end
console.log("After adding:", fruits);

fruits.splice(1, 1);
console.log("After removing second:", fruits);

//find length
console.log("Array length:", fruits.length);

// print each fruit on a new line.
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

/////2////
const numbers = [2, 5, 8, 10, 12];

//use map()
const doubledNumbers = numbers.map((num) => num * 2);
console.log("Doubled numbers:", doubledNumbers);

//use filter()
const greaterThanSix = numbers.filter((num) => num > 6);
console.log("Greater than 6:", greaterThanSix);

//sum of all numbers
const sum = numbers.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0
);
console.log("Sum of numbers:", sum);
//Check if 8 is in the array
const includesEight = numbers.includes(8);
console.log("Includes 8:", includesEight);

//Find the index of 10.
const indexOfTen = numbers.indexOf(10);
console.log("Index of 10:", indexOfTen);

//Sort the array in ascending order.
const sortedNumbers = numbers.sort((a, b) => a - b);
console.log("Sorted numbers (Ascending):", sortedNumbers);

///////////3. Object//////
const student = {
  name: "Kavindu",
  age: 21,
  faculty: "Computing",
  subjects: ["Web Development", "Database Systems", "Programming"],
};

//////Print the student's name and faculty.
console.log("Student Name:", student.name);
console.log("Student Faculty:", student["faculty"]);

/////Add a new property
student.year = 2025;
console.log("Student object after adding year:", student);

//////Print all subjects in a loop
console.log("Student Subjects:");
student.subjects.forEach((subject) => {
  console.log("- " + subject);
});

//////4. Nested Objects and Arrays
const students = [
  { name: "Kavindu", age: 21, faculty: "Computing" },
  { name: "Nimesha", age: 22, faculty: "Engineering" },
  { name: "Dinuka", age: 23, faculty: "Business" },
];

////////Print all student names
students.forEach((student) => {
  console.log("Name:", student.name);
});

//////Use .filter()
const olderStudents = students.filter((student) => student.age > 21);
console.log("Students older than 21:", olderStudents);

//use map()
const facultyNames = students.map((student) => student.faculty);
console.log("All faculty names:", facultyNames);

////////4.2 Object Containing an Array of Objects
const classroom = {
  className: "IT2025",
  teacher: "Mr. Perera",
  students: [
    { name: "Kavindu", age: 21 },
    { name: "Nimesha", age: 22 },
    { name: "Dinuka", age: 23 },
  ],
};

/////Print the teacher's name
console.log("Teacher Name:", classroom.teacher);

/////Add a new student to the array
const newStudent = { name: "Sunil", age: 24 };
classroom.students.push(newStudent);
console.log("Classroom student count after adding:", classroom.students.length);

////Print all student names in the classroom
console.log("Students in the classroom:");
classroom.students.forEach((student) => {
  console.log("- " + student.name);
});

///////5. Challenge Activity
const products = [
  { name: "Keyboard", price: 2500, qty: 2 },
  { name: "Mouse", price: 1500, qty: 3 },
  { name: "Monitor", price: 22000, qty: 1 },
];
console.log(products.name);
////Use .reduce()
const totalValue = products.reduce((total, product) => {
  const productValue = product.price * product.qty;
  return total + productValue;
}, 0);

console.log("Total value of all products:", totalValue);
