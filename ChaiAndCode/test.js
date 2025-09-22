console.log(typeof 234 === "number"); //true

let arr = [10,20,30,40]

// for(let index in arr){
//     console.log(index);
    
// }
// for(const value of arr){
//     console.log(value);
    
// }

// const chk =new String("Shahbaz")
// console.log(typeof null);        // object
// console.log(typeof undefined);   // undefined
// console.log(typeof Boolean);     // function
// console.log(typeof Number);      // function
// console.log(typeof String);      // function
// console.log(typeof BigInt);     // function
// console.log(typeof Symbol);     // function

// console.log(chk instanceof String);

function isAnagram(str1, str2){
    
    if(str1.length != str2.length)
        return false

    let st1 = str1.split('').sort().join('')
    let st2 = str2.split('').sort().join('')

    return st1 === st2 ? true : false
}

//console.log(isAnagram('abcde','cbdea'));

const a=10
console.log(a);



