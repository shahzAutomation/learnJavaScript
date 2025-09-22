//prototype: is a special property of JS objects that is either null or references other object
//when we try to read a property from a object & its missing, JS automatically takes it from the prototye. This is called prototypal inheritance.
//we can set prototype by setting __proto__


let a = {
    names:'Shahbaz',
    language: 'JavaScript'
}
console.log(a);

let p = {
    run: () => {
        console.log("Running...");
        
    }
}
a.__proto__ = p // we can set a prototype for any objects
// koi bhi object hai usme kuch property ya method aa jaye to app uske prototype me dal sakte h like above .
// property not found in a prototype it will check in nxt if not found again it will chk in nxt this way is called prototype chaining
console.log(a.run());

