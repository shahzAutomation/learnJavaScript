function removeSpaces(str) {
  return str.replace(/\s+/g, '');
}

console.log(removeSpaces("  Hello   World  JS  "))

// \s → matches any whitespace character (spaces, tabs, newlines).
// + → matches one or more occurrences.
// g → global flag, so it replaces all matches in the string