/**How to Create a Set
You can create a JavaScript Set by:
Passing an array to new Set()
Create an empty set and use add() to add values */

const set = new Set([1,2,3,4,5,6,6,7,4])
set.add(8)
console.log(set);
console.log(typeof set); //object


let set1 = new Set()
console.log(typeof set1); //object

set1.add('Md')
set1.add('Shahbaz')
set1.add('Alam')
set1.add('32')
set1.add("Shahbaz")

console.log(set1); //prints Set(4) { 'Md', 'Shahbaz', 'Alam', '32' }

/**Listing the Elements
You can list all Set elements (values) with a for..of loop: */
let txt=0
for(let x of set)
{
    txt += x
}
console.log(txt);
console.log(typeof txt);
console.log(set instanceof Set);

//Set size property
console.log(set.size); //8
console.log(set.clear()) //clering the set // prints undefined
console.log(set) // print set(0) {}
console.log(set.size) // prints 0

const set2 = new Set([1,2,3,4,5,6,6,7,4])
console.log(set2.delete(5)); // delete the specified values
console.log(set2.delete()); // wont work
console.log(set2);


/**The has() Method
The has() method returns true if a specified value exists in a set. */
let hasValueChk = set2.has(7)
console.log(hasValueChk); // returns true
 
/**The forEach() Method
The forEach() method invokes a function for each Set element: 
forEach() does not return anything — it always returns undefined.
*/
let txts=0/**The values() Method */

set2.forEach((ele) => {
    console.log(txts += ele)
})


/**The values() method returns an Iterator object with the values in a Set: */
// Create a Set
const letters = new Set(["a","b","c"]);

// List all Values
let text = "";
for (const entry of letters.values()) {
  text += entry;
}
console.log(text);

/**The keys() Method
The keys() method returns an Iterator object with the values in a Set: 
A Set has no keys, so keys() returns the same as values().
This makes Sets compatible with Maps.
*/
// Create a Set
const letter = new Set(["a","b","c","d"]);

// List all Elements
let textS = "";
for (const x of letter.keys()) {
  textS += x;
}
console.log(textS);


//The union() method returns a new set containing the elements which are in this set, or in the argument set, or in both:
//JavaScript's native Set object doesn't have a built-in .union() method
const A = new Set(['a', 'b', 'c']);
const B = new Set(['b', 'c', 'd']);

// Union: combine both sets into a new one
const C = new Set([...A, ...B]);

console.log(C); // Output: Set { 'a', 'b', 'c', 'd' }


//The intersection() method returns a new set containing the elements which are in this set and in the argument set:

const D = new Set(['a', 'b', 'c']);
const E = new Set(['b', 'c', 'd']);

const F = new Set();

for (let item of D) {
  if (E.has(item)) {
    F.add(item);
  }
}

console.log(F); // Output: Set { 'b', 'c' }

//The difference() method returns a new set containing elements which are in this set but not in the argument set:
const S1 = new Set(['a', 'b', 'c']);
const S2 = new Set(['b', 'c', 'd']);

const difference = new Set();

for (let item of S1) {
  if (!S2.has(item)) {
    difference.add(item);
  }
}

console.log(difference); // Output: Set { 'a' }

//The symmetricDifference() method returns a new set containing elements which are in this set or in the argument set, but not in both:
const A1 = new Set(['a', 'b', 'c']);
const B1 = new Set(['b', 'c', 'd']);

const symmetricDiff = new Set();

for (let item of A1) {
  if (!B1.has(item)) {
    symmetricDiff.add(item);
  }
}

for (let item of B1) {
  if (!A1.has(item)) {
    symmetricDiff.add(item);
  }
}

console.log(symmetricDiff); // Output: Set { 'a', 'd' }

