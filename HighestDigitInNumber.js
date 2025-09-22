function highestDigitInNum(num) {

    var arr = num.toString().split('').sort()
     return (Number(arr[arr.length-1]))
}
console.log(highestDigitInNum(54612349));
