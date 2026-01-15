//## data type primitive 
// 7 type : string, number boolean null undefined symbol bigInt
const score =111
const scorevalue=100.78
const isLoggedIn=false
const outtemp=null
let userEmail;

const Id=Symbol("123")
const AnotherId=Symbol("123")

console.log(Id==AnotherId)
console.log(Id)
// ## reference type(Non premitive ) 
// array objects functions

const heros=["radhe ","neeraj","shaktiman"]
let myObj={
    name: "ravi",
    age: 21,
}
let name=function(){
    console.log("hello world")
}
console.log(typeof name)