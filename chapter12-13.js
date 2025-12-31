//Chapter 12-13 JavaScript Code
// questions 1
function checkDivisibilityBy3(number) {
    if (number % 3 === 0) {
        return `${number} is divisible by 3.`;
    } else {
        return `${number} is not divisible by 3.`;
    }

}


console.log(checkDivisibilityBy3(9));  
console.log(checkDivisibilityBy3(10)); 

// questions 2
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return `${number} is an even number.`;
    } else {
        return `${number} is an odd number.`;
    }
}


console.log(checkEvenOdd(4));  
console.log(checkEvenOdd(7));  

// questions 3
function checkAge(age) {
    if (age > 18) {
        return "Old enough";
    } else {
        return "Too young";
    }
}


console.log(checkAge(20)); 
console.log(checkAge(16)); 

// questions 4
function greetUser(userName, myName) {
    if (userName === myName) {
        return `Hello, ${myName}! It's great to see you!`;
    } else {
        return '';
    }
}


console.log(greetUser("Alice", "Alice")); 
console.log(greetUser("Bob", "Alice"));   

// questions 5
function checkDivisibilityBy3Switch(number) {
    switch (number % 3) {
        case 0:
            return `${number} is divisible by 3.`;
        default:
            return `${number} is not divisible by 3.`;
    }

}

console.log(checkDivisibilityBy3Switch(9));  
console.log(checkDivisibilityBy3Switch(10)); 

// questions 6
function checkCharacterType(char) {
    const asciiCode = char.charCodeAt(0);   
    if (asciiCode >= 48 && asciiCode <= 57) {
        return `${char} is a number.`;
    }
    else if (asciiCode >= 65 && asciiCode <= 90) {
        return `${char} is an uppercase letter.`;
    }
    else if (asciiCode >= 97 && asciiCode <= 122) {
        return `${char} is a lowercase letter.`;
    }
    else {
        return `${char} is neither a number nor a letter.`;
    }
}


console.log(checkCharacterType("A")); 
console.log(checkCharacterType("a")); 
console.log(checkCharacterType("5")); 
console.log(checkCharacterType("@")); 

// questions 7
function calculator(number1, number2, operator) {
    let result;
    switch (operator) {
        case '+':
            result = number1 + number2;
            break;
        case '-':
            result = number1 - number2;
            break;
        case '*':
            result = number1 * number2;
            break;
        case '/':
            result = number1 / number2;
            break;
        case '%':
            result = number1 % number2;
            break;
        default:
            return 'Invalid operator';
    }
    return `The result of ${number1} ${operator} ${number2} is ${result}.`;
}


console.log(calculator(10, 5, '+')); 
console.log(calculator(10, 5, '-')); 
console.log(calculator(10, 5, '*')); 
console.log(calculator(10, 5, '/')); 
console.log(calculator(10, 5, '%')); 
console.log(calculator(10, 5, '^')); 

//questions 8
function convertTimeTo12HourFormat(time) {
    if (time >= 0 && time < 1200) {
        let hours = Math.floor(time / 100);
        return `${hours} AM`;
    } else if (time >= 1200 && time < 2400) {
        let hours = Math.floor(time / 100);
        if (hours > 12) {
            hours -= 12;
        }
        return `${hours} PM`;
    } else {
        return 'Invalid time format';
    }
}


console.log(convertTimeTo12HourFormat(0));    
console.log(convertTimeTo12HourFormat(900));  
console.log(convertTimeTo12HourFormat(1200)); 
console.log(convertTimeTo12HourFormat(1900)); 
console.log(convertTimeTo12HourFormat(2500)); 

//questions 9
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return `${year} is a leap year.`;
    } else {
        return `${year} is not a leap year.`;
    }
}


console.log(isLeapYear(2020)); 
console.log(isLeapYear(1900)); 
console.log(isLeapYear(2000)); 
console.log(isLeapYear(2021)); 

//questions 10
function validatePassword(correctPassword, userPassword) {
    if (!userPassword) {
        return "Please enter your password.";
    } else if (userPassword === correctPassword) {
        return "Correct! The password you entered matches the original password.";
    } else {
        return "Incorrect password.";
    }
}


const correctPassword
    = "mySecret123";
console.log
(validatePassword(correctPassword, "")); 
console.log
(validatePassword(correct
Password, "mySecret123")); 
console.log
(validatePassword(correctPassword, "wrongPass")); 

//questions 11
function checkName(firstName) {
    if (firstName === "Fahad") {
        return "Hello Fahad!";
    } else {
        return "You are not Fahad.";
    }
}

console.log(checkName("Fahad")); 
console.log(checkName("Ali"));   

//questions 12
function getGreeting(hour) {
    let greeting;
    if (hour < 18) {
        greeting = "Good day";
    }
    else {
        greeting = "Good evening";
    }
    return greeting;
}
console.log(getGreeting(13));

console.log(getGreeting(19));


//questions 13
function compareIntegers(num1, num2) {
    if (num1 > num2) {
        return `${num1} is larger than ${num2}.`;
    } else if (num2 > num1) {
        return `${num2} is larger than ${num1}.`;
    } else {
        return `Both numbers are equal.`;
    }
}


console.log(compareIntegers(10, 5));  
console.log(compareIntegers(3, 8));   
console.log(compareIntegers(7, 7));   

//questions 14
function checkNumberSign(number) {
    if (number > 0) {
        return `${number} is a positive number.`;
    } else if (number < 0) {
        return `${number} is a negative number.`;
    } else {
        return `The number is zero.`;
    }
}


console.log(checkNumberSign(10)); 
console.log(checkNumberSign(-5)); 
console.log(checkNumberSign(0));  

//questions 15
function mealTimeMessage(hour) {
    if (hour >= 6 && hour < 9) {
        return "Breakfast is served.";
    } else if (hour >= 11 && hour < 13) {
        return "Time for lunch.";
    } else if (hour >= 17 && hour < 20) {
        return "It's dinner time.";
    } else {
        return "Sorry, you'll have to wait, or go get a snack.";
    }
}


console.log(mealTimeMessage(7));   
console.log(mealTimeMessage(12));  
console.log(mealTimeMessage(18));  
console.log(mealTimeMessage(15));  

//questions 16
\function checkVariableType(variable) {
    const type = typeof variable;
    return `The type of the variable is ${type}.`;
}


console.log(checkVariableType(42));            
console.log(checkVariableType("Hello"));       
console.log(checkVariableType(true));          
console.log(checkVariableType(undefined));     

//questions 17
function isVowel(char) {
    const vowels = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    return vowels.includes(char);
}

console.log(isVowel('a')); 
console.log(isVowel('b')); 
console.log(isVowel('E')); 
console.log(isVowel('Z')); 

//questions 18
function isNotEqual(num1, num2) {
    return num1 !== num2;
}

console.log(isNotEqual(10, 8));


//questions 19
function getMonthName(monthNumber) {
    let monthName;
    switch (monthNumber) {
        case 1:
            monthName = "January";
            break;
        case 2:
            monthName = "February";
            break;
        case 3:
            monthName = "March";
            break;
        case 4:
            monthName = "April";
            break;
        case 5:
            monthName = "May";
            break;
        case 6:
            monthName = "June";
            break;
        case 7:
            monthName = "July";
            break;
        case 8:
            monthName = "August";
            break;
        case 9:
            monthName = "September";
            break;
        case 10:
            monthName = "October";
            break;
        case 11:
            monthName = "November";
            break;
        case 12:
            monthName = "December";
            break;
        default:
            monthName = "Invalid month number";
    }
    return monthName;
}

console.log(getMonthName(8));  
console.log(getMonthName(13));   

//questions 20
function isVoteable(age) {
    const voteable = (age < 18) ? "Too young" : "Old enough";
    return voteable;
}

console.log(isVoteable(16)); 
console.log(isVoteable(20));   
// End of Chapter 12-13 JavaScript Code