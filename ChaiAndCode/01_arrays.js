// array

const myArr = [0, 1, 2, 3, 4, 6]
const myHeors = ["shaktiman", "naagraj"]
//console.log(typeof myArr); //prints object type

const myArr2 = new Array(1, 2, 3, 4)
//console.log(typeof myArr); //prints object type
// console.log(myArr[1]);

// Array methods

//  myArr.push(6)
//  myArr.push(7)
// console.log(myArr);

//  myArr.pop()
// console.log(myArr);

//myArr.unshift(9) 
// console.log(myArr); // Add the value in the begining of the array & shifts the entire arr element takes alot time to do a shifting
// myArr.shift()
// myArr.shift()
// console.log(myArr); // Removes the first index array element

// console.log(myArr.includes(9)); // Returns true if value exist
// console.log(myArr.indexOf(5)); // Gives the index position for specified value, if value not exist returns -1

// const newArr = myArr.join()

// console.log(myArr);
// console.log( newArr);


// slice, splice
//slice - returns a new array containing the selected elements, without modifying the original array.
//Splice - is modifiying the original array by removing or replacing existing elements and/or adding new elements

// console.log("A ", myArr);

// const myn1 = myArr.slice(1, 3)

// console.log(myn1);
console.log("B ", myArr);


//syntax: splice(start, deleteCount, item1, item2, /* …, */ itemN)
const myn2 = myArr.splice(1, 3)
console.log("C ", myArr);
console.log(myn2);

//Splice Ex:
const months = ["Jan", "March", "April", "June"];
months.splice(1, 0, "Feb");
// Inserts at index 1
console.log(months);
// Expected output: Array ["Jan", "Feb", "March", "April", "June"]

months.splice(4, 1, "May");
// Replaces 1 element at index 4
console.log(months);
// Expected output: Array ["Jan", "Feb", "March", "April", "May"]