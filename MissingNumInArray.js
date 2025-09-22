function printMissingNumInArray(arr) {
    
    let i=0, j=1
    let missingNum = []
    while (i<arr.length) {
        
        if(arr[i]!=j)
            missingNum.push(j)
        else
            i++
        j++
    }
    return missingNum.toString()
}
const missingNum = printMissingNumInArray([1,2,3,5,6,8,10,12,20,24])
process.stdout.write(missingNum)
