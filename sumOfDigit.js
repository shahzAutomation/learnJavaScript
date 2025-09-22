function sumOfDigit(num) {
    
    const digits = num.toString().split('')

    const sumDigit = digits.reduce((accumulator, element) => {
        return accumulator + Number(element)
    },0)

    return sumDigit
}

console.log(sumOfDigit(12345))