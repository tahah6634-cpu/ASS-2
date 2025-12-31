//Chapter 18-20.js
// questions 01
for (var i = 0; i < 5; i++) {
  document.write("Hello World<br>");
}

// questions 02
document.write("<h3>Numeric Counting from 1 to 10:</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(i + "<br>");
}

// questions 03
\var tableNumber = parseInt(prompt("Enter a number to show its multiplication table:"));
var tableLength = parseInt(prompt("Enter length of multiplication table:"));
document.write("<h3>Multiplication Table of " + tableNumber + ":</h3>");
for (var i = 1; i <= tableLength; i++) {
  document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
}

// questions 04
var phoneBrands = ["Nokia", "Samsung", "Apple", "Sony", "Huawei"];
document.write("<h3>Phone Brands:</h3>");
for (var i = 0; i < phoneBrands.length; i++) {
  document.write(phoneBrands[i] + "<br>");
}

// questions 05
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
document.write("<h3>Fruits:</h3>");
for (var i = 0; i < fruits.length; i++) {
  document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}

// questions 06
var n = parseInt(prompt("Enter number of items you want to add to the array:"));
var userArray = [];
for (var i = 0; i < n; i++) {
  var item = prompt("Enter item " + (i + 1) + ":");
  userArray.push(item);
}
document.write("<h3>User Array:</h3>");
document.write("Array items: " + userArray.join(", ") + "<br>");

// questions 07
document.write("<h3>Counting:</h3>");
for (var i = 1; i <= 15; i++) {
  document.write(i + (i < 15 ? ", " : ""));
}
document.write("<h3>Reverse Counting:</h3>");
for (var i = 10; i >= 1; i--) {
  document.write(i + (i > 1 ? ", " : ""));
}
document.write("<h3>Even:</h3>");
for (var i = 0; i <= 20; i += 2) {
  document.write(i + (i < 20 ? ", " : ""));
}
document.write("<h3>Odd:</h3>");
for (var i = 1; i < 20; i += 2) {
  document.write(i + (i < 19 ? ", " : ""));
}
document.write("<h3>Series:</h3>");
for (var i = 2; i <= 20; i += 2) {
  document.write(i + "k" + (i < 20 ? ", " : ""));
}

// questions 08
var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var userSearch = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
var itemIndex = bakeryItems.indexOf(userSearch.toLowerCase());
if (itemIndex !== -1) {
  document.write(userSearch + " is available at index " + itemIndex + " in our bakery.<br>");
}
else {
  document.write("We are sorry. " + userSearch + " is not available in our bakery.<br>");
}

// questions 09
var numbers = [24, 53, 78, 91, 12];
var largestNumber = numbers[0];
for (var i = 1; i < numbers.length; i++) {
  if (numbers[i] > largestNumber) {
    largestNumber = numbers[i];
  }
}
document.write("<h3>Largest Number:</h3>");
document.write("The largest number is " + largestNumber + "<br>");

// questions 10
var numbers = [24, 53, 78, 91, 12];
var smallestNumber = numbers[0];
for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] < smallestNumber) {      
    smallestNumber = numbers[i];
  }
}
document.write("<h3>Smallest Number:</h3>");
document.write("The smallest number is " + smallestNumber + "<br>");

// questions 11
var numbers = [24, 53, 78, 91, 12];
var largestNumber = numbers[0];
var smallestNumber = numbers[0];
for (var i = 1; i < numbers.length; i++) {
  if (numbers[i] > largestNumber) {
    largestNumber = numbers[i];
  }
    if (numbers[i] < smallestNumber) {  
    smallestNumber = numbers[i];
  }
}
document.write("<h3>Largest & Smallest Numbers:</h3>");
document.write("The largest number is " + largestNumber + "<br>");
document.write("The smallest number is " + smallestNumber + "<br>");

// questions 12
document.write("<h3>Multiples of 5 from 1 to 100:</h3>");
for (var i = 5; i <= 100; i += 5) {
  document.write(i + (i < 100 ? ", " : ""));
}

//questions 13
var students = ["Ali", "Sami", "Taha", "Inam"];
var scores = [58, 73, 89, 90];
var totalMarks = 100;
document.write("<h3>Student Scores:</h3>");
document.write("<table border='1'><tr><th>Student Name</th><th>Score</th><th>Percentage</th></tr>");
for (var i = 0; i < students.length; i++) {
  var percentage = (scores[i] / totalMarks) * 100;
  document.write(
    "<tr><td>" +
      students[i] +
      "</td><td>" +
        scores[i] +
        "</td><td>" +
        percentage.toFixed(2) +
        "%</td></tr>"
  );
}
document.write("</table>");

//questions 14
var scores = [12, 45, 3, 22, 34, 50];
var stopValue = parseInt(prompt("Enter a stop value from the scores array:"));
document.write("<h3>Scores up to " + stopValue + ":</h3>");
for (var i = 0; i < scores.length; i++) {
  document.write(scores[i] + (scores[i] === stopValue ? "" : ", "));
    if (scores[i] === stopValue) {
    break;
  }
}

//questions 15
var arrayA = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
document.write("<h3>Elements of Array A:</h3>");
for (var i = 0; i < arrayA.length; i++) {
  for (var j = 0; j < arrayA[i].length; j++) {
    document.write(arrayA[i][j] + "<br>");
  }
}

//questions 16
var num = parseFloat(prompt("Enter a positive number:"));
document.write("<h3>Decreasing values:</h3>");
while (num > 0) {
  document.write(num.toFixed(2) + "<br>");
  num -= 0.5;
}

//questions 17
document.write("<h3>Even/Odd Reporter:</h3>");
for (var i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    document.write(i + " is even<br>");
    } else {    
    document.write(i + " is odd<br>");
  }
}

//questions 18
var product = 1;
for (var i = 1; i <= 7; i += 2) {
  product *= i;
}
document.write("<h3>Product of odd integers from 1 to 7:</h3>");
document.write("The product is " + product + "<br>");

//questions 19
var initialStars = parseInt(prompt("Enter the initial number of stars:"));
document.write("<h3>Wedge of Stars:</h3>");
for (var i = initialStars; i >= 1; i--) {
  var starsLine = "";
    for (var j = 1; j <= i; j++) {
    starsLine += "*";
  }
    document.write(starsLine + "<br>");
}

//questions 20
var lines = parseInt(prompt("Enter the number of lines for the patterns:"));

document.write("<h3>Pattern A:</h3>");

for (var i = 0; i < lines; i++) {   
    var patternA = "";
    for (var j = 0; j < lines; j++) {
    patternA += "*";
  }
    document.write(patternA + "<br>");
}
document.write("<h3>Pattern B:</h3>");
for (var i = 1; i <= lines; i++) {
    var patternB = "";
    for (var j = 1; j <= i; j++) {
    patternB += "*";
  }
    document.write(patternB + "<br>");
}
document.write("<h3>Pattern C:</h3>");
for (var i = lines; i >= 1; i--) {
    var patternC = "";
    for (var j = 1; j <= i; j++) {
    patternC += "*";
  }
    document.write(patternC + "<br>");
}


// End of chapter18-20.js