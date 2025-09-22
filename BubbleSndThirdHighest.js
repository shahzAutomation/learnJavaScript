function bubbleSortPrintSecondHighest(arr) {
    let tmp = 0
    for (let i = 0; i < arr.length; i++) {
        
        for (let j = i+1; j < arr.length; j++) {
            
            if(arr[i]>arr[j]){
                tmp = arr[i]
                arr[i]=arr[j]
                arr[j]=tmp
            }
        }
    }
    return `Sorted Array is ${arr} and Second Highest in the array is ${arr[arr.length-2]}`
}

console.log(bubbleSortPrintSecondHighest([30,50,10,40,90,45]))
