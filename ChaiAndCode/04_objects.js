// const tinderUser = new Object()  // this way is called as singleton object
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary"
        }
    }
}

// console.log(regularUser.fullname?.userfullname.firstname); // ? - called as optional chaining


// Object merge learn 
const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2 } // This is not merging this will just add obj1 & obj2 in a object

// Syntax: Object.assign(target, source)
// const obj3 = Object.assign({}, obj1, obj2, obj4) // This is merges all obj into object and if we use {} so it gurantees we will get all in a sinle object

const obj3 = {...obj1, ...obj2} //this is more usefull this will do exact same task merge all object in a single object
// console.log(obj3);


const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]

users[1].email
// console.log(tinderUser);

// console.log(Object.keys(tinderUser)); // Returned all keys in a array
// console.log(Object.values(tinderUser)); //Returned all values in a array
// console.log(Object.entries(tinderUser)); // so entries will create each key, value into array

// console.log(tinderUser.hasOwnProperty('isLoggedIn')); //checks if that object has this property



// Destructuring
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// course.courseInstructor

const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);

//JSN example
// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }

[
    {},
    {},
    {}
]

// randomuserme api is like reqres 