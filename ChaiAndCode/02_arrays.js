
const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

//marvel_heros.push(dc_heros)

// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// const allHeros = marvel_heros.concat(dc_heros) // concat merges 2 arrays & gives a new array
// console.log(allHeros);

const all_new_heros = [...marvel_heros, ...dc_heros] // ... spread operator (Jaise ... lagaye ab wo array nahi raha uske ek ek element individual ho gaye hai)

//console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)  //flat method jitna bhi array ho ek k andar ek ho sab ko ek hi array me dedta hai, ye accept karta hai depth parameter kitna level depth tak array ko nikale so if we not sure just pass Infinity.
//console.log(real_another_array);



// console.log(Array.isArray("Hitesh")) //false
// console.log(Array.from("Hitesh")) // Hum jo bhi value denge from() usko array me convert kar dega, hum kuch bhi de sakte hai object, string.
// console.log(Array.from({name: "hitesh"})) // interesting ( it will print empty array[] usko batana parta hai k keys ka array banaye ya values ka array banaye, agar nahi bana paya to [] dega)

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3));
// Array.of() method returns a new array from set of elements
