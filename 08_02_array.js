const marvel_heros=["shaktiman","ironman","spiderman"]
const dc=["superman","flash","radhe"]

// marvel_heros.push(dc)// push function or" .concat()" bhi push ki tarah work karta hai
// console.log(marvel_heros[3])// push fuction array ko array form me jodta hai 
const heros=marvel_heros.concat(dc)
// console.log(heros[3])

//++++  2 or more array add by spread out method +++
const all_heros=[...marvel_heros,  ...dc]
// console.log(all_heros)


const another_arr=[1,2,3,[4,5,[7,8,9,[10,12,13,[15,1,3,[98]]]]]] //this prooblem solve by flat method
console.log(another_arr.flat(Infinity))// esme depth bhi deni padti hai ki kis number tak usko convert kaer rahe ho


console.log(Array.isArray("hitesh"))
console.log(Array.from("hitesh"))// convert into ARRAY
console.log(Array.from({name: "hitesh"})) //that gave an empty set kyunki usko pta nahi hai ki tum key ka array bna rahe ho ya value ka 


let score1 =100
score2= 200
score3=300
console.log(Array.of(score1,score2,score3));