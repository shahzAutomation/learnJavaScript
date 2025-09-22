/**
 * JavaScript Declarations are Hoisted
 * In other words; a variable can be used before it has been declared.
 * Example 1 gives the same result as Example 2:
 */
//Eample 1
x = 5
console.log(x);
var x
//Example 2
var y
y=5
console.log(y);

/**
 * Hoisting is JavaScript's default behavior of moving all declarations to the top of the current scope (to the top of the current script or the current function).
 * The let and const Keywords
Variables defined with let and const are hoisted to the top of the block, but not initialized.
Meaning: The block of code is aware of the variable, but it cannot be used until it has been declared.
Using a let variable before it is declared will result in a ReferenceError.
 */

// carName = "Volvo";
// let carName;
// console.log(carName); //ReferenceError: Cannot access 'carName' before initialization

// carNam = "Volvo";
// const carNam        // Throwing syntax error
// console.log(carNam);

/**JavaScript Initializations are Not Hoisted
JavaScript only hoists declarations, not initializations.
*/
//Example 1 does not give the same result as Example 2:
//Example1
var p = 5; // Initialize x
var q = 7; // Initialize y
console.log( p + " " + q);  // 5 7

//Example2
var i = 5; // Initialize x
console.log( i + " " + j);
var j = 7;
//Example 2 is the same as writing:
// var i = 5
// var j
// console.log( i + " " + j);
// j=7

//JavaScript in strict mode does not allow variables to be used if they are not declared.
//Declaring Strict Mode
//Declared at the beginning of a script, it has global scope (all code in the script will execute in strict mode):
//Example 
"use strict";
x = 3.14;  
console.log(x);
/**
 * Why Strict Mode?
Strict mode makes it easier to write "secure" JavaScript.
Strict mode changes previously accepted "bad syntax" into real errors.

As an example, in normal JavaScript, mistyping a variable name creates a new global variable. In strict mode, this will throw an error, 
making it impossible to accidentally create a global variable.
 */

/**
 * Using an object, without declaring it, is not allowed:
 * "use strict";
    x = {p1:10, p2:20};  // This will cause an error 
    
  Deleting a variable (or object) is not allowed.
    "use strict";
        let x = 3.14;
        delete x;       // This will cause an error 

  Deleting a function is not allowed.
        "use strict";
    function x(p1, p2) {};
    delete x;    // This will cause an error 
 */

/**
 * The == comparison operator always converts (to matching types) before comparison.
The === operator forces comparison of values and type:

JavaScript is loosely typed.
A variable can contain all data types.
A variable can change its data type
 */