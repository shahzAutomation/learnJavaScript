// function countCharFrequency(str) {
//   let arr = str.split(""); // Convert string to array of characters
//   let freq = [] // Frequency array

//   for (let i = 0; i < arr.length; i++) {
//     freq[i] = 1;

//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         freq[i]++;
//         arr[j] = '0'; // Mark as visited
//       }
//     }
//   }
//   // console.log("Characters and their corresponding frequencies:");
//   for (let i = 0; i < freq.length; i++) {
//     if (arr[i] !== ' ' && arr[i] !== '0') {
//       console.log(`${arr[i]} -> ${freq[i]}`);
//     }
//   }
// }
// countCharFrequency("Shahbaz Alam");


//Using Plain object
// function countCharFrequency(str) {
//   const freq = {};

//   for (const char of str) {
//     freq[char] = (freq[char] || 0) + 1;
//   }

//   return freq;
// }

// // Example
// console.log(countCharFrequency("Shahbaz Alam"));

/****************************************************************************** */

function countCharFrequency(str) {
  const map = new Map();

  for (const char of str) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  return map;
}

// Example
console.log(countCharFrequency("Shahbaz Alam"));


/****************************************************************************** */

//Using reduce()
// function countCharFrequency(str) {
//   return [...str].reduce((acc, char) => {
//     acc[char] = (acc[char] || 0) + 1;
//     return acc;
//   }, {});
// }

// // Example
// console.log(countCharFrequency("Shahbaz Alam"));