function sumfEvnNumbers(arr) {
    
   return arr.reduce((sum, num)=> {

    if(num % 2 ==0){
        return sum + num
    }
    return sum
   },0)

}

const numbers = [10, 2, 3, 4, 5, 6];
const sumEvens = sumfEvnNumbers(numbers);
console.log(sumEvens);