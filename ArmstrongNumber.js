function isArmstrong(num) {
    
    let len = num.toString().length
    let tmp = num, sum=0
    
    while (num!=0) {
        let temp = num%10
         sum += temp ** len
         //sum += Math.pow(temp,len) This also works
         num = Math.floor(num/10)
    }
    
    if (sum === tmp) 
        return `${sum} is a Armstrong Number`
    return 'Not Armstrong'
    
}
console.log(isArmstrong(1634));
