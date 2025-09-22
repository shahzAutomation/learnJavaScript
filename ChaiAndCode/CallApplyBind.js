// First way to use call

let names = {
    firstName: "MD",
    lastName: "Alam",
    printFullName: function () {
        console.log(this.firstName +" "+ this.lastName);
        
    } 
}
//names.printFullName()

let name2 = {
    firstName: "Mohammed",
    lastName: "Shahbaz Alam",
    
}
//using call method we can do a function borrowing, we can borrow function from other objects and
// use it with the data of some other objects
//so using call we will tell where we want 'this' keyword to pointed to
// In Call method first argument always be reference & 2nd can be function argument & so on using , & provide more args

//names.printFullName.call(name2)

///******************************************************************************** */
//2nd Way keep function outside (using this way in industry)
let name1 = {
    firstName: "MD",
    lastName: "Alam"
}

let printFullName = function (hometown, state) {
        console.log(this.firstName +" "+ this.lastName +" belongs to "+ hometown +" And "+state);
} 

//printFullName.call(name1,"Kolkata","Howrah")

let name3 = {
    firstName: "My Name is",
    lastName: "Md Shahbaz Alam",
    
}

//printFullName.call(name3, "Kolkata","Howrah")

/*************************************************************************** */
// Apply method - The only difference b/w the call & apply method is the way we pass arguments
// So in apply method first arg always be reference & 2nd arg we need to pass as an array

//printFullName.apply(name3, ["Kolkata","Howrah"])


/************************************************************************8*****/
// Bind method - looks exactly the same as call method but the only difference is
//The bin() binds menthod with a object and return us the copy of that method.
//The only diff b/w call() & Bind() is like it gives you the copy but which can be invoked later
//rather than directly invoking

let printMyName = printFullName.bind(name3, "Kolkata", "Howrah")

// it will create a copy of printFullName and it will bind that to name3 object & 
// will return a function (it does not directly call the method)
// so Bind() will return us some method which can be called later

console.log(printMyName); //output: [Function: bound printFullName]

//if want to invoke this method
printMyName()

