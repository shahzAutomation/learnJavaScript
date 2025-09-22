function patternPrinting(sttr) {
    
    const names = sttr.split('')

    for (let index = 0; index < names.length; index++) {
        
        for (let j = 0; j <= index; j++) {
            //console.log(names[j]+' ') 
            process.stdout.write(names[j] + " ")        
        }   
        console.log();   
    }
}

console.log(patternPrinting('names'));
