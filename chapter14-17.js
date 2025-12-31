//Chapter 14-17.js

//questions 01
var studentNames = [];

//questions 02
var studentNamesObj = new Array();

//questions 03
var stringArray = ["apple", "banana", "cherry"];

//questions 04
var numberArray = [1, 2, 3, 4, 5];

//questions 05
var booleanArray = [true, false, true];

//questions 06
var mixedArray = ["text", 42, true, null];

//questions 07
var mobileNetworks = ["Jazz", "Telenor", "Zong", "Ufone", "Warid"];


//questions 08
var qualifications = [
  "SSC",
  "HSC",
    "BCS",
    "BS",
    "BCOM",
    "MS",
    "M. Phil.",
    "PhD"
];
document.write("<h3>Qualifications:</h3>");
for (var i = 0; i < qualifications.length; i++) {
  document.write((i + 1) + ") " + qualifications[i] + "<br>");
}-10

//questions 09
var topMovies2015 = [];
topMovies2015.push("Avengers: Age of Ultron");
topMovies2015.push("Spectre");
topMovies2015.push("Jurassic World");
topMovies2015.push("Furious 7");
topMovies2015.push("Inside Out");
document.write("<h3>Top Movies of 2015:</h3>");
document.write("Movies: " + topMovies2015.join(", ") + "<br>");
document.write("Total number of movies: " + topMovies2015.length + "<br>");

//questions 10
var favoriteCars = ["BMW", "Audi", "Mercedes", "Toyota", "Honda"];
document.write("<h3>Favorite Cars:</h3>");
document.write("First index: 0<br>");
document.write("Car at first index: " + favoriteCars[0] + "<br>");
document.write("Last index: " + (favoriteCars.length - 1) + "<br>");
document.write("Car at last index: " + favoriteCars[favoriteCars.length - 1] + "<br>");

//questions 11
var studentNames = ["Alice", "Bob", "Charlie"];
var studentScores = [450, 400, 480];
var totalMarks = 500;
for (var i = 0; i < studentNames.length; i++) {
  var percentage = (studentScores[i] / totalMarks) * 100;
  document.write(
    "Score of " +
      studentNames[i] +
      " is " +
      studentScores[i] +
      ". Percentage: " +
      percentage.toFixed(2) +
      "%<br>"
  );
}

//questions 12
var colors = ["Red", "Green", "Blue"];
document.write("<h3>Initial Colors:</h3>");
document.write(colors.join(", ") + "<br>");
var colorToAddBeginning = prompt("Enter a color to add to the beginning:");
colors.unshift(colorToAddBeginning);
document.write("<h3>After adding to beginning:</h3>");
document.write(colors.join(", ") + "<br>");
var colorToAddEnd = prompt("Enter a color to add to the end:");
colors.push(colorToAddEnd);
document.write("<h3>After adding to end:</h3>");
document.write(colors.join(", ") + "<br>");
colors.unshift("Yellow", "Purple");
document.write("<h3>After adding two more to beginning:</h3>");
document.write(colors.join(", ") + "<br>");
colors.shift();
document.write("<h3>After deleting first color:</h3>");
document.write(colors.join(", ") + "<br>");
colors.pop();
document.write("<h3>After deleting last color:</h3>");
document.write(colors.join(", ") + "<br>");
var indexToAdd = parseInt(prompt("Enter the index to add a color:"));
var colorNameToAdd = prompt("Enter the color name to add:");
colors.splice(indexToAdd, 0, colorNameToAdd);
document.write("<h3>After adding color at index " + indexToAdd + ":</h3>");
document.write(colors.join(", ") + "<br>");
var indexToDelete = parseInt(prompt("Enter the index to delete color(s):"));
var numberOfColorsToDelete = parseInt(prompt("Enter the number of colors to delete:"));
colors.splice(indexToDelete, numberOfColorsToDelete);
document.write("<h3>After deleting " + numberOfColorsToDelete + " color(s) from index " + indexToDelete + ":</h3>");
document.write(colors.join(", ") + "<br>");

//questions 13
var studentScores = [320, 230, 480, 120];
document.write("<h3>Student Scores:</h3>");
document.write("Scores of Students: " + studentScores.join(", ") + "<br>");
studentScores.sort(function(a, b) {
  return a - b;
}
);
document.write("Ordered Scores of Students: " + studentScores.join(", ") + "<br>");

//questions 14
var fruits = ["strawberry", "apple", "orange", "banana"];
document.write("<h3>Fruits:</h3>");
document.write("Fruits list: " + fruits.join(", ") + "<br>");
fruits.sort();
document.write("Sorted Fruits list: " + fruits.join(", ") + "<br>");

//questions 15
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(0, 3);
document.write("<h3>Cities:</h3>");
document.write("Cities list: " + cities.join(", ") + "<br>");
document.write("Selected Cities list: " + selectedCities.join(", ") + "<br>");

//questions 16
var arr = ["This ", " is ", " my ", " cat"];
var singleString = arr.join("");
document.write("<h3>Array to String:</h3>");
document.write("Array: " + arr.join(", ") + "<br>");
document.write("String: " + singleString + "<br>");

//questions 17
var fifoArray = [];
fifoArray.push("First");
fifoArray.push("Second");
fifoArray.push("Third");
document.write("<h3>FIFO Array:</h3>");
document.write("Array elements: " + fifoArray.join(", ") + "<br>");
document.write("Accessing elements in FIFO order:<br>");
while (fifoArray.length > 0) {
  var element = fifoArray.shift();
  document.write(element + "<br>");
}

//questions 18
var lifoArray = [];
lifoArray.push("First");
lifoArray.push("Second");
lifoArray.push("Third");
document.write("<h3>LIFO Array:</h3>");
document.write("Array elements: " + lifoArray.join(", ") + "<br>");
document.write("Accessing elements in LIFO order:<br>");
while (lifoArray.length > 0) {
  var element = lifoArray.pop();
  document.write(element + "<br>");
}

//questions 19
var phoneManufacturers = [
  "Apple",
  "Samsung",
    "Motorola",
    "Nokia",
    "Sony",
    "Haier"
];
document.write("<h3>Phone Manufacturers:</h3>");
document.write('<select>');
for (var i = 0; i < phoneManufacturers.length; i++) {
  document.write(
    '<option value="' + phoneManufacturers[i] + '">' + phoneManufacturers[i] + "</option>"
  );
}
document.write("</select>");

//questions 20
var multiDimensionalArray = [
  [],
  [],
  []
];

//questions 21
var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];
document.write("<h3>Matrix:</h3>");
for (var i = 0; i < matrix.length; i++) {
  document.write(matrix[i].join(" ") + "<br>");
}
//End of chapter 14-17.js