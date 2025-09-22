function reverseFromArray(arr) {
    let reversedArray = arr.toString().split(',').reverse()
    
    let array = []
    reversedArray.forEach(element => {
        array.push(element)
    });
    
    //let array = reversedArray.map(element => element)
    
    return reversedArray
}

console.log(reverseFromArray([10,20,30,40,50]));
