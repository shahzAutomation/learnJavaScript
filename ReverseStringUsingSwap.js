function revStrUsingSwap(str) {
    
    let arr = str.split('')
    let newArr = []
    let temp = ''
    for (let i = 0; i < arr.length; i++) {
        //newArr.push(arr[(arr.length-1)-i])
        for(let j=i+1; j<arr.length; j++){
                  
            temp = arr[i] // tmp=S, arri=h, arrj=S,  
            arr[i] = arr[j]
            arr[j] = temp
        }
    }
    return arr.toString().split(',').join('')
    //return newArr.toString().split(',').join('') //This method also works fine
    //let st = newArr.toString()
  
    //return st.replace(/,/g,"")
}
console.log(revStrUsingSwap('Shahbaz'));
