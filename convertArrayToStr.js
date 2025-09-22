function convertArrayToString(arr) {

    //let convertedString = arr.toString() // This is also converting to string
    let convertedString2 = arr.join('-')
    return convertedString2
}
console.log(convertArrayToString([10,20,30,5]));
console.log(convertArrayToString(['Apple','Banana','Grapes']));

