// console.log("js is running");

// ------------ Problems Statment

// --------- 📘 ASSIGNMENT: VARIABLES (var / let / const)

// 🧠 PART 1 — Declaration & Output

// var use karke ek variable banao jisme tumhara naam ho. Console karo.

// var name = "zain"
// console.log(name);

// let use karke ek variable banao jisme tumhari age ho. Console karo.

// let age = 26
// console.log(age);

// const use karke ek variable banao jisme institute ka naam ho. Console karo.

// const institute = "Za It Park"
// console.log(institute);
// 🧠 PART 2 — Reassignment (value change)

// var se variable banao, uski value change karo, phir console karo.

// var val = "zain"
// val = "Zain Nafees"
// console.log(val);

// let se variable banao, uski value change karo, phir console karo.

// let val = "zain"
// val = "Zain Nafees"
// console.log(val);

// const se variable banao, uski value change karne ki koshish karo.
// Kya hota hai? Error likho.

// const val = "zain";
// val = "Zain Nafees";
// console.log(val);

// assignment 1.js:42 Uncaught TypeError: Assignment to constant variable.

// 🧠 PART 3 — Re-declaration (same naam dobara)

// var se same naam ka variable dobara declare karo. Console karo.

// var name = "zain"
// console.log(name);

// let se same naam ka variable dobara declare karne ki koshish karo.
// Error likho.

// let age = 26
// console.log(age);

// Uncaught SyntaxError: Identifier 'age' has already been declared (at assignment 1.js:59:5)

// const se same naam ka variable dobara declare karne ki koshish karo.
// Error likho.

// const institute = "Za It Park"
// console.log(institute);

// Uncaught SyntaxError: Identifier 'institute' has already been declared (at assignment 1.js:67:7)

// 🧠 PART 4 — Mixing Checks

// Pehle var se variable banao, phir usi naam se let declare karo.
// Kya hota hai?

// var foo = "abd"
//  let foo = "efg"

//  console.log(foo);

//  Uncaught SyntaxError: Identifier 'foo' has already been declared (at assignment 1.js:80:6)


// Pehle let se variable banao, phir usi naam se var declare karo.
// Kya hota hai?

// let foo = "abd";
// var foo = "efg";

// console.log(foo);

// Uncaught SyntaxError: Identifier 'foo' has already been declared (at assignment 1.js:83:5)


// Pehle var se variable banao, phir usi naam se const declare karo.
// Result likho.

// var foo = "abd";
// const foo = "efg";

// console.log(foo);

// Uncaught SyntaxError: Identifier 'foo' has already been declared (at assignment 1.js:98:7)


// 🧠 PART 5 — Thinking Without Running (Predict First)

// Predict karo output:

// var a = 10;
// a = 20;
// console.log(a); //20

// let a = 10;
// a = 20;
// console.log(a); //20

// const c = 7;
// c = 9;
// console.log(c); // type error

// 🎯 FINAL TASK (Must Do)

// Ek short note likho (5–6 lines):
// Kab var use karna chahiye, kab let, aur kab const?


// var use tab krna chahye jab us varible ko bar bar use nhi krna ho  var ziada use krty bhe nhi hai kyn ke wo reinitializ or declare hojata hai

// let normaily isliye use kiya jata hai kyn ke wo re declare krsukty hain reinitializ nhi krsukty isse help milti hai ke same name ka variable  uper bana tu nhi  or erros se bacha jasukta hai

// const hum tab use krty hain jab hame name or value dono change nhi krni ho constent he rakhna ho 