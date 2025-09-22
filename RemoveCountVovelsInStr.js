function removeVovel(str) {
    
    let regEx = /['aAeEiIoOuU']/g

    let removedVovelStr = str.replace(regEx,'')  

    const matched = str.match(regEx)
    
    return `${removedVovelStr} and the removed vovel count is ${matched ? matched.length : 0}`
}
console.log(removeVovel('shahbAzAlamoU'));
