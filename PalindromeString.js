function checkPalindrome(str) {

    let text = str.split('').reverse().join('')
    console.log(text);
    
    if (str === text) 
        return true
    else
        return false
}

console.log(checkPalindrome('bob'));
