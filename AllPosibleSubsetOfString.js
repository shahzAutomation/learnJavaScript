function allPossibleSubset(str) {
    
    let len = str.length
    let arr = []

    // This loop maintains the starting character
		for (let i = 0; i < len; i++) 
		{
			for (let j = i; j < len; j++)        // This loop adds the next character every iteration for the subset												 
			{											// to form and add it to the array
				 arr.push(str.substring(i, j + 1))
			}
		}
        return arr
}
console.log(allPossibleSubset('ABCDE'));
