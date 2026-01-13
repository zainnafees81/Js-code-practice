// 🔹 1. Primitive Data Types (Individual Problems)

// Q1.
// Ek variable age banao aur usme apni age store karo.
// Uska data type typeof se print karo.

// var age = 26;
// let type = typeof age;
// console.log( `age ${age} or iske type ${type}`);

// Q2.
// Ek variable isStudent banao jo true ya false ho.
// Console me uski value aur data type print karo.

// let isStudent = true
// let type = typeof isStudent
// console.log( `value ${isStudent} or iske type ${type}`);

// Q3.
// Ek variable price banao jisme decimal number ho.
// Check karo ke ye number type ka hai ya nahi.

// let price = 20.2
// let type = typeof price
// console.log(type);

// Q4.
// Ek variable username banao jisme tumhara naam ho.
// Uska length aur data type print karo.

// let userName =  "zain".length
// console.log(userName , typeof userName);

// Q5.
// Ek variable banao jisme koi value assign na ki ho.
// Console me uska data type print karo.

// let user
// console.log(user , typeof user);

// 🔹 2. Arithmetic Operators

// Q1.
// Do numbers lo aur unka:

// addition
// let num = 2+2
// console.log(num);

// subtraction
// let num = 2 - 2;
// console.log(num);

// multiplication
// let num = 2 * 2
// console.log(num);

// division
// let num =  2 / 2
// console.log(num);

// remainder
// let num = 2 % 2
// console.log(num);
// console me print karo.

// Q2.
// Ek student ke 5 subjects ke marks lo aur average calculate karo.

//     var maths = 50
//     var eng = 30
//     var urdu = 60
//     var islam = 80
//     var arabic = 90

//  var totalMarks = maths + eng + urdu + islam + arabic
//  console.log(totalMarks);
//  var aveg = totalMarks / 5
//  console.log(`totalMarks ${totalMarks} average marks ${aveg}` );

// Q3.
// Ek number lo aur check karo ke wo even ya odd hai ( % use karo ).
//  let num = 2
//  if(  num % 2== 0){
//     console.log("even num ");

//  }
//  else{
//     console.log("odd num ");

//  }

// Q4.
// Circle ka radius lo aur area of circle calculate karo.

// 🔹 3. Assignment Operators

// Q1.
// Ek variable x = 10 lo aur:

// +=
// -=
// *=
// /=

// ka use karke value change karo aur print karo.

// var x = 10
// var y = x+= 5
// console.log("plus " +y);
// var y = x-= 5
// console.log("minus " +y);
// var y = x*= 5
// console.log("multi " +y);
// var y = x/= 5
// console.log("divid " + y);

// Q2.
// Ek variable score = 50 lo aur har step me score increase karo.
// var score = 50
// score++
// score+= 5
// console.log(score);

// Q3.
// Ek variable balance lo aur shopping ke baad updated balance print karo.

// var balance = 100
// var shopping = 40
// balance = balance - shopping
// console.log(balance);

// 🔹 4. Logical Operators

// Q1.
// User ki age aur nationality lo.
// Check karo ke user vote de sakta hai ya nahi.

// let age = +prompt("enter your age please ");
// let nationality = prompt("enter your  nationality please").toLowerCase();
// if (age >= 18 && nationality === "pakistan") {
//   console.log("you are eligiable for vote ");
// } else {
//   console.log("you are not eligiable for vote");
// }

// Q2.
// Check karo ke student pass hai agar:

// marks >= 50
// attendance >= 75

// var marks = +prompt("enter your marks");
// var attendance = +prompt("enter your attendance ");

// if (marks != ""  && attendance != "" ) {
//   if(marks >= 50 && attendance >= 75 ){
//     console.log(" aap pass hain");

//   }else{
//     console.log(" aap fail hogae ");

//   }
// } else {
//     console.log("enter full details ");

// }

// Q3.
// Teen numbers lo aur check karo ke sab positive hain ya nahi.
// let one = +prompt("enter first number")
// let two = +prompt("enter two number")
// let three = +prompt("enter three number")

//   if(one >= 1 && two >= 1 && three >= 1 ){
//     console.log(" positive number");

//   }else{
//     console.log(" negitive number ");

//   }

// 🔹 5. Unary Operators

// Q1.
// Ek variable count = 5 lo aur:

// pre-increment
// post-increment
// ka difference console me show karo.

// var count = 5
// count++
// console.log(count);
// ++count
// console.log(count);

// Q2.
// Ek number lo aur uska negative version print karo.

// var num = 4;
// var neg = -num;
// console.log("actuail value " + num + " neg " + neg);

// Q3.
// Ek boolean variable lo aur ! operator se uski value reverse karo.
// var boolean = false
// var reverce = !boolean
// console.log(reverce);

// 🔹 6. Ternary Operator

// Q1.
// Ek number lo aur ternary operator se check karo ke wo positive ya negative hai.

// var num = -1
// var result = (num >= 0)? console.log("positive number"): console.log("negitive number");

// Q2.
// Marks lo aur ternary se print karo:
// "Pass"
// "Fail"
// var marks = 5
// var result = (marks >= 50)? console.log("pass"): console.log("fail");

// Q3.
// Age lo aur ternary se decide karo:
// "Adult"
// "Minor"

// var age = 55;
// var result = age >= 18 ? console.log("adult") : console.log("minor");

// 🔹 7. Type Coercion

// Q1.
// String "10" aur number 5 ko add karo.
// Result aur uska data type print karo.
// var str = "20"
// var convert = +str
// console.log(convert * 5);

// Q2.
// String "20" ko number me convert karo aur multiply karo.

// var str = "105"
// var num = 5
// var convert = +str
// console.log( convert  + num);

// Q3.
// Boolean true ko number me convert karo aur print karo.

// var boolean = +true
// console.log(boolean);

// Q4.
// User se input lo (string) aur usko number bana kar calculation karo.
// var str = prompt("enter number")
// var num = 5
// var convert = +str
// console.log( convert  + num);

// 🔹 8. Control Flow – if / else / else if

// Q1.
// Ek number lo aur check karo:
// positive
// negative
// zero

// var num = 1
// if(num == 0){
//     console.log("print zero" );

// }else if (num >= 1) {
//     console.log("positive");

// }else{
//     console.log("negative");

// }

// Q2.
// Marks ke basis par grade do:
// 80+ → A
// 60–79 → B
// 40–59 → C
// below 40 → Fail

// var marks = 72;

// if (marks >= 80) {
//     console.log("Grade: A");
// }
// else if (marks >= 60) {
//     console.log("Grade: B");
// }
// else if (marks >= 40) {
//     console.log("Grade: C");
// }
// else {
//     console.log("Fail");
// }

// Q3.
// Ek number lo aur check karo ke wo even ya odd hai.
// var num = 50;
// if (num % 2 == 0) {
//     console.log("even number");

// }else{
//     console.log("odd number");

// }

// Q4.
// User ka password check karo:
// correct → "Login Successful"
// wrong → "Invalid Password"

// var password = 1234568
// if(password  == 12345678){
//     console.log("login");

// }else{
//     console.log("invalid password");

// }

// 🔹 9. Switch Statement

// Q1.
// Ek number (1–7) lo aur day of week print karo.
var num = 8;
switch (num) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("wednesday");
    break;
  case 4:
    console.log("Thrusday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;

  default:
    console.log("please select only 1 to 7 number");

    break;
}

// Q2.
// Ek number (1–12) lo aur month name print karo.

var month = 8;
switch (month) {
  case 1:
    console.log("jan");
    break;
  case 2:
    console.log("feb");
    break;
  case 3:
    console.log("march");
    break;
  case 4:
    console.log("april");
    break;
  case 5:
    console.log("may");
    break;
  case 6:
    console.log("june");
    break;
  case 8:
    console.log("july");
    break;
  case 9:
    console.log("aug");
    break;

  case 10:
    console.log("sep");
    break;

  case 11:
    console.log("oct");
    break;

  case 12:
    console.log("nov");
    break;

  case 7:
    console.log("dec");
    break;

  default:
    console.log("please select only 1 to 12 number");

    break;
}

// Q3.
// Calculator banao using switch:
// +
// -
// *
// /

// var num1 = Number(prompt("Pehla number enter karo"));
// var num2 = Number(prompt("Dusra number enter karo"));
// var operator = prompt("Operator enter karo (+, -, *, /)");

// switch (operator) {
//     case "+":
//         console.log("Result: " + (num1 + num2));
//         break;

//     case "-":
//         console.log("Result: " + (num1 - num2));
//         break;

//     case "*":
//         console.log("Result: " + (num1 * num2));
//         break;

//     case "/":
//         if (num2 === 0) {
//             console.log("0 se divide nahi ho sakta");
//         } else {
//             console.log("Result: " + (num1 / num2));
//         }
//         break;

//     default:
//         console.log("Invalid Operator");
// }

// Q4.
// Traffic light color lo aur message print karo:

// red
// yellow
// green

// var light = "Green".toLowerCase()
// switch (light) {
//     case "red":
//         console.log("stop");

//         break;
//     case "yellow":
//         console.log("start");

//         break;
//     case "green":
//         console.log("run");

//         break;

//     default:
//         console.log("enter red yellow and green only ");

//         break;
// }

// 🔹 Bonus (Logic Strong Karne Ke Liye)

// Q1.
// Ek number lo aur check karo ke wo divisible by 3 AND 5 hai ya nahi.

var num = 30;

if (num % 3 === 0 && num % 5 === 0) {
  console.log("Number 3 aur 5 dono se divisible hai");
} else {
  console.log("Number 3 aur 5 dono se divisible nahi hai");
}

// Q2.
// Teen numbers lo aur largest number find karo.

var a = 10;
var b = 25;
var c = 15;

if (a >= b && a >= c) {
    console.log("Largest Number: " + a);
} 
else if (b >= a && b >= c) {
    console.log("Largest Number: " + b);
} 
else {
    console.log("Largest Number: " + c);
}


// Q3.
// Electricity bill calculate karo units ke basis par.
