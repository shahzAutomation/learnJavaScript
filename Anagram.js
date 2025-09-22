function isAnagram(str1, str2) {

    str1 = str1.toLowerCase()
    str2 = str2.toLowerCase()

    if(str1.length!=str2.length)
        return false

   const sortedStr1 = str1.split('').sort().join('')
   const sortedStr2 = str2.split('').sort().join('')

   return sortedStr1 === sortedStr2
}

console.log(isAnagram('listen', 'silenT'));
console.log(isAnagram('hello', 'hellworld'));

