function smallestElementInArray(arr) {

    //Sort in ascending order
    let sortedarr = arr.sort((a,b) => a - b)
    
    //Sort in descending order
    //arr.sort((a, b) => b - a);
    
    
    return sortedarr[0]   
}
console.log(smallestElementInArray([10,6,5,3,8]));
