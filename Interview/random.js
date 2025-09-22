//Generate random numbers
const fiveDigitNum = Math.floor(Math.random()*100000)
console.log(fiveDigitNum);

//.toString(36) → converts that number to base-36, giving something like "0.x9k3zq".
//Generate random strings
const randomString = Math.random().toString(36).substring(2, 14);
console.log(randomString);

//Generate random strings
let chars ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnoprstuvwxyz0123456789"
let result = ''
console.log(chars.length);

for (let i = 0; i < 10; i++) {
    
    result += chars[Math.floor(Math.random() * chars.length)]
    
}
console.log(result);