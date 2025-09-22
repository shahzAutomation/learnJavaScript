function example() {    
    return { 
        xyz : 'Shahbaz'
    };      
}
console.log(example());
let p=[], q=[]
console.log({} == {}) //false
console.log([] == []) // false
console.log(p === q) // false
console.log(5 == '5');   // true  → because '5' is coerced to number
console.log(5 === '5');  // false → different types: number vs string

//Primitives (numbers, strings, booleans)
let a = 10;
let b = 10;
console.log(a === b); // true

// Objects (arrays, functions, plain objects)
let x = [1, 2];
let y = [1, 2];
console.log(x === y); // false → different memory locations

//Reference Equality
let obj1 = { name: "Alice" };
let obj2 = obj1;
console.log(obj1 === obj2); // true

//You want to check if two objects have the same data, not the same reference:
let objj1 = { name: "Alice" };
let objj2 = { name: "Alice" };
console.log(objj1 === objj2); // false

//special Cases
console.log(null == undefined); // true
console.log(null === undefined); // false

console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true








