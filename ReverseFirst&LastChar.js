function reverseFstAndLstChar(str) {

    let arr = str.split('')
    let tmp = arr[0]
    arr[0] = arr[arr.length-1]
    arr[arr.length-1] = tmp

    return arr.toString().split(',').join('')
}
console.log(reverseFstAndLstChar('shahbaz'));
