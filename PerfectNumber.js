function isPerfect(num) {
    let temp = num/2
    var sum = 0
      for (let i = 1; i <= temp; i++) {
        
        if (num%i == 0) 
                sum += i
     }
        if (sum === num)
            return `${sum} is a Perfect Number...`
        else
            return false
    }

    console.log(isPerfect(18));
    