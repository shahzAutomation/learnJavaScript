let score = 33
console.log(typeof score);

let stringValue = String(score)
console.log(stringValue);
console.log(typeof stringValue);

let marks = "33abc"
let updatedM = Number(marks)
console.log(updatedM); // print NAN
console.log(typeof updatedM); //type is giving number

let random = null
let text;
console.log(random);  //print null
console.log(typeof random); // prints object - some consider it as an issue
console.log(text); // undefined
console.log(typeof text); // prints undefined which is correct


/* Postfix and prefix*/
let x = 3
const y = x++
console.log(`x: ${x} -- y: ${y}`);  // prints x:4 -- y:3

let a = 3
const b = ++a
console.log(`a: ${a} -- b: ${b}`);  // prints a:4 -- b:4

/* ============comparison of datatypes================= */
console.log("**********************************************");

console.log("2" > 1);  //JS done the type conversion which TS does not allow
console.log("02" > 1);  //JS done the type conversion which TS does not allow
console.log("02" < 1);  //JS done the type conversion which TS does not allow

console.log(null > 0);  // The reason is that an equality check == and comparison >< >= <=
console.log(null == 0 ); // works differently, Comparison convert null to number treatung it as 0 
console.log(null >= 0);  // thats why null>=0 is true & null>0 is false
console.log(null <= 0);
console.log(null < 0);
console.log(null == null);
console.log(null === null);



