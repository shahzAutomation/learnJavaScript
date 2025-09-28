/**
A Regular Expression is a sequence of characters that forms a search pattern.
JavaScript RexExp is an Object for handling Regular Expressions.

RegExp are be used for:
Text searching
Text replacing
Text validation  */

/**
Using String Methods
Regular expressions are often used with the string methods:

Method	Description
match(regex)	Returns an Array of results
replace(regex)	Returns a new String
search(regex)	Returns the index of the first match */

let text = "Visit W3schools from W3schools";
let n = text.match(/W3schools/);
console.log(n); //['W3schools',index: 6, input: 'Visit W3schools from W3schools', groups: undefined]
console.log(typeof n); //object

/**
RexExp Alteration (OR)
In a regular expression an alteration is denoted with a vertical line character |.

An alteration matches any of the alternatives separated with |. */

let texts = "Black, white, red, green, blue, yellow.";
let result = text.match(/red|green|blue/g);

//JavaScript Regex Flags
///pattern/flags
/**Flag	Description
/g	Performs a global match (find all) 
/i	Performs case-insensitive matching
/u	Enables Unicode support (new 2015) 
*/
let textt = "Is this all there is?";
const pattern = /is/g;

let results = textt.match(pattern);
console.log(results); //[ 'is', 'is' ]

//RexExp Metacharacters
// Match words
const patternn = /\w/;
/**Metacharacters are characters with a special meaning.

They can be used to match digts, words, spaces, and more.

These are the most common:

Meta Description

\d	Matches Digits
let text = "Give 100%!";
const pattern = /\d/g;
let result = text.match(pattern);

\w	Matches Words
\s	Matches Spaces */


//JavaScript RegExp Quantifiers
// Match at least one zero
const pattrn = /0+/;

//Quantifiers define the numbers of characters or expressions to match.
/**Code	Description
x*	Matches zero or more occurrences of x
x?	Matches zero or one occurrences of x
x{n}	Matches n occurences of x */

//Regular Expression Assertions
/**
 * // Match beginning of string
const pattern = /^W3Schools/;

// Match end of string
const pattern = /W3Schools$/;
 */


