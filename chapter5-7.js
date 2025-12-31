//Chapter no 5-7 JavaScript File
//Question no 1
var num1 = 13;
var num2 = 9;
var sum = num1 + num2;
alert('The sum of ' + num1 + ' and ' + num2 + ' is: ' + sum);

//Question no 2
var difference = num2 - num1;
alert('The difference when ' + num2 + ' is subtracted by ' + num1 + ' is: ' + difference);

var product = num1 * num2;
alert('The product of ' + num1 + ' and ' + num2 + ' is: ' + product);

var quotient = num1 / num2;
alert('The quotient when ' + num1 + ' is divided by ' + num2 + ' is: ' + quotient);

var modulus = num1 % num2;
alert('The modulus when ' + num1 + ' is divided by ' + num2 + ' is: ' + modulus);

//Question no 3
var variable;
document.write("Value after variable declaration is: " + variable + "<br>");
variable = 3;
document.write("Initial value: " + variable + "<br>");
variable++;
document.write("Value after increment is: " + variable + "<br>");
variable += 7;
document.write("Value after addition is: " + variable + "<br>");
variable--;
document.write("Value after decrement is: " + variable + "<br>");
var remainder = variable % 3;
document.write("The remainder is : " + remainder + "<br>");

//Question no 4
var ticketPrice = 600;
var numberOfTickets = 5;
var totalCost = ticketPrice * numberOfTickets;
document.write("Total cost to buy " + numberOfTickets + " tickets to a movie is " + totalCost + " PKR<br>");


//Question no 5 
var tableNumber = 4;
document.write("Multiplication Table of " + tableNumber + "<br>");
document.write("4 x " + "1" + " = " + (1 * tableNumber) + "<br>");
document.write("4 x " + "2" + " = " + (2 * tableNumber) + "<br>");
document.write("4 x " + "3" + " = " + (3 * tableNumber) + "<br>");
document.write("4 x " + "4" + " = " + (4 * tableNumber) + "<br>");
document.write("4 x " + "5" + " = " + (5 * tableNumber) + "<br>");
document.write("4 x " + "6" + " = " + (6 * tableNumber) + "<br>");
document.write("4 x " + "7" + " = " + (7 * tableNumber) + "<br>");
document.write("4 x " + "8" + " = " + (8 * tableNumber) + "<br>");
document.write("4 x " + "9" + " = " + (9 * tableNumber) + "<br>");
document.write("4 x " + "10" + " = " + (10 * tableNumber) + "<br>");

//Question no 6
        let celsiusTemp = 12; 
        let fahrenheitTemp = (celsiusTemp * 9/5) + 32;
        document.write(`${celsiusTemp}°C is ${fahrenheitTemp}°F` + "<br>");
        let fahrenheitTemp2 = 68; 
        let celsiusTemp2 = (fahrenheitTemp2 - 32) * 5/9;
        document.write(`${fahrenheitTemp2}°F is ${celsiusTemp2}°C`);

// question no 7
var priceItem1 = 556; 
var QuantityItem1 = 2;
var priceItem2 = 200;
var QuantityItem2 = 5;
var shippingCharges = 150;
var totalCostItem1 = priceItem1 * QuantityItem1;
var totalCostItem2 = priceItem2 * QuantityItem2;
var totalCost = totalCostItem1 + totalCostItem2 + shippingCharges;
document.write("<h1>Shopping Cart</h1>");
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + QuantityItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + QuantityItem2 + "<br><br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost +" PKR"+ "<br>");

//Question no 8
document.write("<h1>Marke Sheet</h1>"+"<br>"+"<br>"+"<br>");
var TotalMarks = 1200;
document.write("Total Marks: " + TotalMarks + "<br>");
var MarksObtained = 900;
document.write("Marks Obtained: " + MarksObtained + "<br>");
var Percentage = (MarksObtained / TotalMarks) * 100;
document.write("Percentage: " + Percentage + "%" + "<br>");

//Question no 9
document.write("<h1>Currency in PKR</h1>"+"<br>"+"<br>"+"<br>");
    let usd = 10 * 104;
    let sar = 25 * 28;
    let totalSum = usd + sar;
    document.write("Total in Pakistani Rupees: " + totalSum + " PKR" );

//question no 10
var num = 10;
var result = ((num + 5) * 10) / 2;
alert("Result: " + result);

//question no 11

document.write("<h1>The Age Calculator</h1>");
var currentYear = new Date().getFullYear();
var birthYear = 2002; // Example birth year
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("They are either " + age1 + " or " + age2 + " years old.");

//question no 12
document.write("<h1>The Geometrizer</h1><br>");
var radius = 12; // Example radius
document.write("The radius is " + radius + "<br>");
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("The circumference is " + circumference+"<br>");
document.write("The area is " + area);

//question no 13
var a = 10;
document.write("Result"+"<br>");
document.write("The Value of a is : "+a+"<br>"+"<hr>");
document.write("The value of ++a is : "+ ++a +"<br>");
document.write("Now the value of a is : "+a+"<br><br>");
document.write("The value of a++ is : "+ a++ +"<br>");
document.write("Now the value of a is : "+a+"<br><br>");
document.write("The value of --a is : "+ --a +"<br>");
document.write("Now the value of a is : "+a+"<br><br>");
document.write("The value of a-- is : "+ a-- +"<br>");
document.write("Now the value of a is : "+a+"<br>");

//Question no 14
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
document.write("a is ", a+"<br>");         
document.write("b is ", b+"<br>");         
document.write("result is ", result+"<br>");

//Question no 15
document.write("<h1>The Life Time Supply Calculator</h1><br>");
var snack = "Lamon Sandwich"; 
document.write("My favorite snack is " + snack + ".<br>");
var curruntAge = 25; 
document.write("I am " + curruntAge + " years old.<br>");
var MaxAge = 63;
document.write("I want to live until " + MaxAge + " years old.<br>");
var amountPerDay = 2;
document.write("I eat " + amountPerDay + " " + snack + " per day.<br>"+"<br>");
var totalNeeded = (MaxAge - curruntAge) * 365 * amountPerDay;
document.write("You will need " + totalNeeded + " " + snack + " to last you until the ripe old age of " + MaxAge + "."); 

//End of chapter 5-7.js file