let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let length = text.length;
console.log(length);

/**Extracting String Characters
There are 4 methods for extracting string characters:

The at(position) Method
The charAt(position) Method
The charCodeAt(position) Method
Using property access [] like in arrays */

let txt = "HELLO WORLD";
let char = txt.charAt(0);
console.log(char);


/**JavaScript String charCodeAt()
The charCodeAt() method returns the code of the character at a specified index in a string:

The method returns a UTF-16 code (an integer between 0 and 65535). */
let textt = "HELLO WORLD";
let charr = textt.charCodeAt(0);
console.log(charr);

/**JavaScript String at() method returns the character at a specified index (position) in a string.
 * It allows the use of negative indexes while charAt() do not.
 * Now you can use myString.at(-2) instead of charAt(myString.length-2).
ES2022 introduced the string method at(): */
const nam = "W3Schools";
let letter = nam.at(1);  
console.log(letter);  //3

const names = "W3Schools";
let letterr = names[2];
console.log(letterr); //S


/*Property Access [ ]
If no character is found, [ ] returns undefined, while charAt() returns an empty string.
It is read only. str[0] = "A" gives no error (but does not work!)
*/

let str = "HELLO WORLD";
let chr = str[0];
console.log(chr); //H

let texts = "HELLO WORLD";
texts[0] = "A";    // Gives no error, but does not work
console.log(texts[0]);  // Still returns H

/**JavaScript String concat()
concat() joins two or more strings:
 */
let text1 = "Hello";
let text2 = "World";
let text3 = text1.concat(" ", text2); 
//The concat() method can be used instead of the plus operator. These two lines do the same:
text = "Hello" + " " + "World!";
text = "Hello".concat(" ", "World!");

/**All string methods return a new string. They don't modify the original string.
Formally said:
Strings are immutable: Strings cannot be changed, only replaced. */

/**Extracting String Parts
There are 3 methods for extracting a part of a string:
slice(start, end) :extracts a part of a string and returns the extracted part in a new string.
substring(start, end)
substr(start, length)
*/
let txtt = "Apple, Banana, Kiwi";
let part = txtt.slice(7, 13);
console.log(part); //Banana
//If you omit the second parameter, the method will slice out the rest of the string:
let textStr = "Apple, Banana, Kiwi";
let partt = textStr.slice(7);
console.log(partt); // Banana, Kiwi
//If a parameter is negative, the position is counted from the end of the string:
let textSt = "Apple, Banana, Kiwi";
let parts = textSt.slice(-12);
console.log(parts); // Banana, Kiwi
//This example slices out a portion of a string from position -12 to position -6:
let textS = "Apple, Banana, Kiwi";
let prt = textS.slice(-12, -6); // Banana
console.log(prt);

//JavaScript String substring()
/**substring() is similar to slice().
 * If you omit the second parameter, substring() will slice out the rest of the string.
The difference is that start and end values less than 0 are treated as 0 in substring(). */
let strr = "Apple, Banana, Kiwi";
let partts = strr.substring(7, 13);
console.log(partts);  //Banana

/**JavaScript String padStart()
The padStart() method pads a string from the start.
It pads a string with another string (multiple times) until it reaches a given length. */
let textCh = "5";
let padded = textCh.padStart(4,"0");
console.log(padded); //0005

let textC = "5";
let paddedd = textC.padStart(4,"x");
console.log(paddedd); //xxx5

/**Note
The padStart() method is a string method.
To pad a number, convert the number to a string first.
See the example below. */

let numb = 5;
let texttt = numb.toString();
let paddeddd = texttt.padStart(4,"0");
console.log(paddeddd);

/**JavaScript String padEnd()
The padEnd() method pads a string from the end.
It pads a string with another string (multiple times) until it reaches a given length. */
let ttxt = "5";
let paded = ttxt.padEnd(4,"0");
console.log(paded);

/**Replacing String Content
The replace() method replaces a specified value with another value in a string:
The replace() method replaces only the first match
If you want to replace all matches, use a regular expression with the /g flag set. See examples below.
 
*/
let textT = "Please visit Microsoft!";
let newText = textT.replace("Microsoft", "W3Schools");

//By default, the replace() method is case sensitive. Writing MICROSOFT (with upper-case) will not work:
let txttt = "Please visit Microsoft!";
let newTextt = txttt.replace("MICROSOFT", "W3Schools");
//To replace case insensitive, use a regular expression with an /i flag (insensitive):
//To replace all matches, use a regular expression with a /g flag (global match):
let textNew = "Please visit Microsoft!";
let newTexttt = textNew.replace(/MICROSOFT/i, "W3Schools");

/**JavaScript String ReplaceAll()
In 2021, JavaScript introduced the string method replaceAll():
The replaceAll() method allows you to specify a regular expression instead of a string to be replaced.
If the parameter is a regular expression, the global flag (g) must be set, otherwise a TypeError is thrown.
*/
let string = "I love dogs. Dogs are very easy to love. Dogs are very popular"
    string = string.replaceAll("Dogs",/Cats/g);
    console.log(string);
    
/**JavaScript String split()
A string can be converted to an array with the split() method:
text.split(",")    // Split on commas
text.split(" ")    // Split on spaces
text.split("|")    // Split on pipe
If the separator is omitted, the returned array will contain the whole string in index [0].
If the separator is "", the returned array will be an array of single characters:
 */
let textString = "Hello";
const myArr = textString.split("");
console.log(myArr);
