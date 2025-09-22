function countPunctuation(str) {
  // Define punctuation characters to look for
  const punctuationRegex = /[.,!?;:'"(){}\[\]\/\\\-]/g;

  // Match all punctuation characters & returned matched char array
  const matches = str.match(punctuationRegex)

  return matches ? matches.length : 0;
}

// Example usage
const input = "Hello, world! How's everything going?";
console.log("Punctuation count:", countPunctuation(input));