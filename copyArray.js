function copyReturnSameArray(arr) {
    
    let copiedArray = arr.map(element => {
        return element * element
    })
    return copiedArray
}
console.log(copyReturnSameArray([20,10,5,2]));
