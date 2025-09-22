let arr = []
		for(let i=1;i<=100;i++)
		{
			let counter = 0;
			for(let j=i;j>=1;j--)
			{
				if(i%j==0)
					counter++;
			}
			if(counter==2)
				//primeNumbers = primeNumbers + i + " ";
				arr.push(i); // without using string
		}
        console.log(arr);
        