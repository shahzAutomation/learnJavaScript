let fst = 0 , snd =1, next
let num = 5
    for(let i=0; i<=num; i++)
    {
        if(i<=1)
           next=i
        else
        {
            next = fst + snd
            fst = snd
            snd = next
        }
        process.stdout.write(next+" ")
    }