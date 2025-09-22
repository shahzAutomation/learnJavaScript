// function giveLastTwoWordsInString(str) {

//     let arr = str.split(' ')
    
//     let lastTwoWord = []
//     for (let i=arr.length-3; i<arr.length; i++ ){
//         lastTwoWord.push(arr[i])
//     }
//     return lastTwoWord.toString().split(',').join(' ')
// }
// console.log(giveLastTwoWordsInString('My name is Md Shahbaz Alam'));

function getLastTwoWords(str) {
  // Trim to remove extra spaces at start/end
  // Split by one or more spaces into an array of words
  const words = str.trim().split(/\s+/);

  // If there are fewer than 2 words, return the whole string
  if (words.length <= 2) {
    return str.trim();
  }

  // Slice the last two words and join them back into a string
  return words.slice(-2).join(" ");
}

// Example usage:
console.log(getLastTwoWords('Name Md Shahbaz'))

