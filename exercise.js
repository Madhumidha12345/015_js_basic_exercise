// even or odd
let num = 12;

if (num % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}

//age eligiblity
let age = 16;
if (age >= 18) {
  console.log("Eligible");
} else{
  console.log("Not Eligible");
}


//minimum numbers
let x = 10, y = 5, z = 8;

if (x > y && x > z) {
  console.log(x + " is greater");
} else if (y > x && y > z) {
  console.log(y + " is greater");
} else {
  console.log(z + " is greater");
}


//positive negative

let number = 0;

if (number > 0) {
  console.log("Positive");
} else if (number < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

   

// grade calculation
let score = 85;
if (score >= 90) {
  console.log("Grade A");
} else if (score >= 80) {
  console.log("Grade B");
} else if (score >= 70) {
  console.log("Grade C");
} else if (score >= 60) {
  console.log("Grade D");
} else {
  console.log("Fail");
}


//chech divisiblity by 5 and 11
let num1 = 45;
if (num1 % 5 === 0 && num1 % 11 === 0) {
    console.log("Divisible");
}   else {
    console.log("Not Divisible");
}

// leap year
let year = 2078;   
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log("Leap Year");
}   
else {
    console.log("Not a Leap Year");
}

//simple login system
let username = "admin";
let password = "password123";
if (username === "admin" && password === "password123") {
    console.log("Login Successful");
}
else {
    console.log("Login Failed");
}


 //traffic light system
 let lightColor = "green";

    if (lightColor === "green") {
        console.log("Go");
    } else {
        console.log("stop");
    }

    //minimum numbers
let a = 10, b = 5, c = 8;

if (a <= b && a <= c) {
  console.log(a + " is smallest");
} else if (b <= a && b <= c) {
  console.log(b + " is smallest");
} else {
  console.log(c + " is smallest");
}

//BMI
let weight = 50;
let height = 1.65;
let bmi = weight / (height * height);
if (bmi < 18.5) {
  console.log("Underweight");
} else if (bmi < 25) {
  console.log("Normal");
} else if (bmi < 30) {
  console.log("Overweight");
} else {
  console.log("Obese");
}

// character check
let vowels = "aeiouAEIOU";
let ch = "a";

if (vowels.includes(ch)) {
  console.log("Vowel");
}
else if (/[a-zA-Z]/.test(ch)) {
  console.log("Consonant");
} else if (/[0-9]/.test(ch)) {
  console.log("Digit");
} else {
  console.log("Special Character");
}

//shop discount
let amount = 1200;
let discount = 0;

if (amount >= 1000) {
  discount = amount * 0.10;
} else if (amount >= 500) {
  discount = amount * 0.05;
}

let netAmount = amount - discount;
console.log("Net Amount ₹" + netAmount);

//exam resukt with attendance
let examScore = 55;
let attendance = 70;

if (attendance < 75) {
  console.log("Result Withheld");
} else if (examScore >= 40) {
  console.log("Pass");
} else {
  console.log("Fail");
}

//calculator
let calcNum1 = 10;
let num2 = 3;
let op = "+";

if (op === "+") {
  console.log(calcNum1 + num2);
} else if (op === "-") {
  console.log(calcNum1 - num2);
} else if (op === "*") {
  console.log(calcNum1 * num2);
} else if (op === "/") {
  console.log(calcNum1 / num2);
} else if (op === "%") {
  console.log(calcNum1 % num2);
} else {
  console.log("Invalid Operator");
}

//palindrome/not palindrome
let value = "179";
let reversed = value.split("").reverse().join("");

if (value === reversed) {
  console.log("Palindrome");
} else {
  console.log("Not Palindrome");
}



//add number
function addNumbers(a, b) {
  return a + b;
}

console.log(addNumbers(5, 3)); 

// even number
function isEven(num) {
  return num % 2 === 0;
}

console.log(isEven(10)); 
console.log(isEven(7));  

//finf maximum value
function findMax(a, b, c) {
  let max = a;

  if (b > max) max = b;
  if (c > max) max = c;

  return max;
}

console.log(findMax(10, 25, 15)); 


//reverse string
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("javascript")); 

//count vovels
function countVowels(str) {
  let count = 0;

  let vowels = "aeiouAEIOU";


  for (let ch of str) {
    if (vowels.includes(ch)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("Green Apple institute")); 

//prime number
function isPrime(n) {
  if (n <= 1) return false;

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
} 
console.log(isPrime(7));  
console.log(isPrime(10)); 


//to title case
function toTitleCase(str) {
  let words = str.split(" ");
  let result = [];

  for (let w of words) {
    result.push(w.charAt(0).toUpperCase() + w.slice(1));
  }
  return result.join(" ");
}

console.log(toTitleCase("hello guys"));

//factorial
function factorial(n) {
  let fact = 1;

  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  return fact;
}

console.log(factorial(5)); 

//get grade
function getGrade(score) {
  if (score >= 90) return "A";
  else if (score >= 75) return "B";
  else if (score >= 60) return "C";
  else if (score >= 40) return "D";
  else return "Fail";
}
console.log(getGrade(82));

//remove duplicates array
function removeDuplicates(arr) {
  let unique = [];

  for (let item of arr) {
    if (unique.includes(item)) {
      unique.push(item);
    }
  }
  return unique;
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); 






