function capitilizeFirstCharInEveryWord(str) {

    let splittedStr = str.split(' ')

    let capitilizeWord=''
    for(let w of splittedStr){
        let fst = w.substring(0,1)
        let remaining = w.substring(1)

         capitilizeWord+=fst.toUpperCase() + remaining+" " 
    }

    return capitilizeWord
    
}
console.log(capitilizeFirstCharInEveryWord('my name is md shahbaz alam'));
