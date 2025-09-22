let num = 29, i=2
		let temp=num;
		while(i<=num-1)
		{
			if(num%i==0) {
				console.log(temp+" is not a Prime Number")
				break;
			}
			i++;
		}
		if(i==temp)
			console.log(temp+" is a prime number")