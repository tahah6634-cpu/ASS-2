//Chapter no 8-11 JavaScript File
//Question no 1
var userInput = prompt("Enter Your good Name!");
alert("Assalam O Alaikum " + userInput + "!");

//Question no 2
var table = prompt("Enter table number:");
        for (var i = 1; i <= 10; i++) {
            var result = table * i;
            document.write(table + " x " + i + " = " + result + "<br>");
        }
//Question no 3
        var userInput = prompt("Enter Your City Name!");
        if (userInput) {
            var formattedInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
            if (formattedInput === "Karachi") {
                alert("Welcome to the city of lights");
            } else {
                alert("Welcome to " + formattedInput);
            }
        } else {
            alert("No city name entered.");
        }

//Question no 4
var gender = prompt("Enter Your Gender");
        if (gender === "male") {
            alert("Good Morning Sir.");
        } else if (gender === "female") {
            alert("Good Morning Ma'am.");
        } else {
            alert("Good Morning.");
        }

//Question no 5
var signalColor = prompt("Enter the color of the road traffic signal (red, yellow, green):").toLowerCase();
if (signalColor === "red") {
    alert("Stop! The signal is red.");
} else if (signalColor === "yellow") {
    alert("Caution! The signal is yellow.");
} else if (signalColor === "green") {
    alert("Go! The signal is green.");
} else {
    alert("Invalid color entered. Please enter red, yellow, or green.");
}

//Question no 6
let maxAge = parseInt(prompt("Enter the maximum age:"));
let currentAge = parseInt(prompt("Enter your current age:"));
if (currentAge <= maxAge) {
    alert("You are welcome");
} else {
    alert("Sorry, you are not allowed.");
}

//Question no 7
let remainingFuel = parseFloat(prompt("Enter the remaining fuel in your car (in litres):"));
if (remainingFuel < 0.25) {
    alert("Please refill the fuel in your car");
}

//Question no 8
 var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}
 var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}
 var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}
 var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}
 if (true){
alert("True");
}
if (false){
alert("False");
}
 if("car" < "cat"){
alert("car is smaller than cat");
}

//Question no 9
var marks1 = parseFloat(prompt("Enter marks obtained in subject 1:"));
var marks2 = parseFloat(prompt("Enter marks obtained in subject 2:"));
var marks3 = parseFloat(prompt("Enter marks obtained in subject 3:"));
var totalMarks = parseFloat(prompt("Enter total marks:"));
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks / totalMarks) * 100;
var grade;
if (percentage >= 80) {
    grade = "A-one";
} else if (percentage >= 70) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B /n to need to improve";
} else {
    grade = "Fail";
}
document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");

//Question no 10

let item1Name = prompt("Enter the name of item 1:");
let item2Name = prompt("Enter the name of item 2:");
let item1Price = parseFloat(prompt("Enter the price of item 1 (in PKR):"));
let item2Price = parseFloat(prompt("Enter the price of item 2 (in PKR):"));
let item1Quantity = parseInt(prompt("Enter the ordered quantity of item 1:"));
let item2Quantity = parseInt(prompt("Enter the ordered quantity of item 2:"));
let shippingCharges = parseFloat(prompt("Enter the shipping charges (in PKR):"));
let totalCost = (item1Price * item1Quantity) + (item2Price * item2Quantity) + shippingCharges;
let discount = 0;
if (totalCost > 2000) {
    discount = totalCost * 0.10;
    totalCost -= discount;
}
document.write("<h1>Receipt</h1>");
document.write("<p>Item 1: " + item1Name + "</p>");
document.write("<p>Price of Item 1: " + item1Price.toFixed(2) + " PKR</p>");
document.write("<p>Quantity of Item 1: " + item1Quantity + "</p>");
document.write("<p>Item 2: " + item2Name + "</p>");
document.write("<p>Price of Item 2: " + item2Price.toFixed(2) + " PKR</p>");
document.write("<p>Quantity of Item 2: " + item2Quantity + "</p>");
document.write("<p>Shipping Charges: " + shippingCharges.toFixed(2) + " PKR</p>");
if (discount > 0) {
    document.write("<p>Discount Applied: " + discount.toFixed(2) + " PKR</p>");
}
document.write("<h2>Total Cost: " + totalCost.toFixed(2) + " PKR</h2>");

//Question no 11
var secretNumber = 7; 
var userGuess = parseInt(prompt("Guess the secret number (between 1 and 10):"));
if (userGuess === secretNumber) {
    alert("Bingo! Correct answer");
} else if (userGuess + 1 === secretNumber || userGuess - 1 === secretNumber) {
    alert("Close enough to the correct answer");
} else {
    alert("Sorry, try again!");
}

//Question no 12
let number = prompt("Enter a number:");
if (number % 3 === 0) {
    alert(number + " is divisible by 3.");
} else {
    alert(number + " is not divisible by 3.");
}

//Question no 13
let teamAName = prompt("Enter the name of Team A:");
let teamBName = prompt("Enter the name of Team B:");
let teamAScore = parseInt(prompt(`Enter the total score of ${teamAName}:`), 10);
let teamBScore = parseInt(prompt(`Enter the total score of ${teamBName}:`), 10);
if (teamAScore > teamBScore) {
    alert(`${teamAName} has won the game!`);
} else if (teamBScore > teamAScore) {
    alert(`${teamBName} has won the game!`);
} else {
    alert("The game is a tie!");
}

//Question no 14
let myString = "Hello, World!";
let myNumber = 42;
let myBoolean = true;
if (typeof myString === 'string') {
    console.log("The variable 'myString' is of type String.");
} else {
    console.log("The variable 'myString' is NOT of type String.");
}
if (typeof myNumber === 'number') {
    console.log("The variable 'myNumber' is of type Number.");
} else {
    console.log("The variable 'myNumber' is NOT of type Number.");
}
if (typeof myBoolean === 'boolean') {
    console.log("The variable 'myBoolean' is of type Boolean.");
} else {
    console.log("The variable 'myBoolean' is NOT of type Boolean.");
}

//Question no 15
let number = prompt("Enter a number:");
number = Number(number);    
if (isNaN(number)) {
    console.log("Please enter a valid number.");
} else if (number % 2 === 0) {
    console.log(number + " is an even number.");
} else {
    console.log(number + " is an odd number.");
}

//Question no 16
var temperature = parseFloat(prompt("Enter the current temperature in Karachi:"));
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The Weather today is Normal.");
} else if (temperature > 20) {
    alert("Today’s Weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today’s weather is so Cool.");
} else {
    alert("It's very cold outside!");
}

//Question no 17
let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
let operation = prompt("Enter the operation (+, -, *, /, %):");
let result;

if (operation === "+") {
    result = num1 + num2;
    alert(`The result of ${num1} + ${num2} is ${result}`);
} else if (operation === "-") {
    result = num1 - num2;
    alert(`The result of ${num1} - ${num2} is ${result}`);
} else if (operation === "*") {
    result = num1 * num2;
    alert(`The result of ${num1} * ${num2} is ${result}`);
} else if (operation === "/") {
    if (num2 !== 0) {
        result = num1 / num2;
        alert(`The result of ${num1} / ${num2} is ${result}`);
    } else {
        alert("Error: Division by zero is not allowed.");
    }
} else if (operation === "%") {
    result = num1 % num2;
    alert(`The result of ${num1} % ${num2} is ${result}`);
} else {
    alert("Invalid operation. Please enter one of +, -, *, /, %.");
}

//question no 18
let day = prompt("Enter the day name:");
day = day.toLowerCase();
if (day === "monday" || day === "tuesday" || day === "wednesday" || day === "thursday" || day === "friday") {
    console.log("It's a week day");
} else if (day === "saturday") {
    console.log("It's weekend");
} else if (day === "sunday") {
    console.log("Yay! It's a holiday");
} else {
    console.log("Invalid day name");
}

//question no 19
let score = prompt("Enter your score:");
if (score > 50) {
    console.log("You are passed");
} else {
    console.log("Try again!");
}

//question no 20
let num1 = parseFloat(prompt("Enter the first number:"));
let num2 = parseFloat(prompt("Enter the second number:"));
if (num1 > num2) {
    alert("The greater number of " + num1 + " and " + num2 + " is " + num1 + ".");
} else if (num2 > num1) {
    alert("The greater number of " + num1 + " and " + num2 + " is " + num2 + ".");
} else {
    alert("Both numbers are equal: " + num1 + " and " + num2 + ".");
}

//question no 21

function translateHelloWorld(langCode) {
    const translations = {
        'en': 'Hello, World',
        'es': 'Hola, Mundo',
        'de': 'Hallo, Welt',
        'fr': 'Bonjour, le monde'
    };

    return translations[langCode] || translations['en'];
}

console.log(translateHelloWorld('es')); 
console.log(translateHelloWorld('de')); 
console.log(translateHelloWorld('fr')); 
console.log(translateHelloWorld('it')); 

//question no 22
let number = prompt("Enter a number:");
if (number > 0) {
    console.log("The number is positive.");
} else if (number < 0) {
    console.log("The number is negative.");
} else {
    console.log("The number is zero.");
}

//question no 23

function pluralize(noun, number) {
    if (number === 1) {
        return `${number} ${noun}`;
    } else {

        return `${number} ${noun}s`;
    }
}
console.log(pluralize("cat", 5)); 
console.log(pluralize("dog", 1)); 
console.log(pluralize("bird", 3));
