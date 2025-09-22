/**JavaScript String indexOf()
The indexOf() method returns the index (position) of the first occurrence of a string in a string,
or it returns -1 if the string is not found: 
*/
let text = "Please locate where 'locate' occurs!";
let index = text.indexOf("locate");
console.log(index);

/**JavaScript String lastIndexOf()
The lastIndexOf() method returns the index of the last occurrence of a specified text in a string:
it returns -1 if not found
 */
let textt = "Please locate where 'locate' occurs!";
let indexx = textt.lastIndexOf("locate");
console.log(indexx);

/**JavaScript String search()
The search() method searches a string for a string (or a regular expression) and returns the position of the match
*/
let textS = "Please locate where 'locate' occurs!";
console.log(textS.search("locate"));

let textSt = "Please locate where 'locate' occurs!";
console.log(textSt.search(/locate/));

/**The two methods are NOT equal. These are the differences:
The search() method cannot take a second start position argument.
The indexOf() method cannot take powerful search values (regular expressions). */

/**JavaScript String match()
The match() method returns an array containing the results of matching a string against a string (or a regular expression).
 */
let textts = "The rain in SPAIN stays mainly in the plain";
console.log(textts.match("ain"));
/**
 * output: [
  'ain',
  index: 5,
  input: 'The rain in SPAIN stays mainly in the plain',
  groups: undefined
]
 */

let txt = "The rain in SPAIN stays mainly in the plain";
txt.match(/ain/g);

let txtt = "The rain in SPAIN stays mainly in the plain";
txtt.match(/ain/gi);

/**JavaScript String matchAll()
The matchAll() method returns an iterator containing the results of matching a string against a string (or a regular expression).
*/
let text1 = "I love cats. Cats are very easy to love. Cats are very popular."
const iterator = text1.matchAll("Cats");
console.log(Array.from(iterator));

//If you want to search case insensitive, the insensitive flag (i) must be set:
let text2 = "I love cats. Cats are very easy to love. Cats are very popular."
const iterators = text2.matchAll(/Cats/gi);
console.log(Array.from(iterators));

/**JavaScript String includes()
The includes() method returns true if a string contains a specified value.
Otherwise it returns false. */
let textSts = "Hello world, welcome to the universe.";
console.log(textSts.includes("world"))

//Check if a string includes "world". Start at position 12:
let tets = "Hello world, welcome to the universe.";
console.log(tets.includes("world", 12))

//prototype	Allows you to add properties and methods to an object