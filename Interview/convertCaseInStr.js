// const input = "ABCDeFGHijk";
// let output = "";

// for (let i = 0; i < input.length; i++) {
//   const char = input[i];
  
//   if (char === char.toUpperCase()) {
//     output += char.toLowerCase();
//   } else {
//     output += char.toUpperCase();
//   }
// }

// console.log(output); // Output: ABCDeFGHijk

let str = "FlipMe";
let flipped = [...str].map(char =>
  char === char.toUpperCase() ? char.toLowerCase() : char.toUpperCase()
).join('');
console.log(flipped);

