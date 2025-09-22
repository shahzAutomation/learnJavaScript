function removeDuplicate(arr) {

   // const uniqueArray = [...new Set(arr)] // using new ES6 working finr

let uniqArr = []
    for (let i = 0; i < arr.length; i++) {
        let isDuplicate = false

        for(let j=0; j < uniqArr.length; j++){
            if(arr[i] === uniqArr[j]){
                isDuplicate = true
                break
            }
        }
        if(!isDuplicate)
                uniqArr.push(arr[i])
    }
    return uniqArr
    //return uniqueArray // using new ES6 working finr
}
// console.log(removeDuplicate([10,20,10,30,50,20,40]));
console.log(removeDuplicate(['ab','cb','ab','fg']));
