 // immediately invoked function expression(IIFE)
function chai(){
    console.log(`DB connected`)
}
//  chai()
 // iife jo fuction immediately excute ho jaye or global scope ke polution se 
 // problem hoti hai kai bar uske variable global scope ke hatane ke liye iife use

( function chai(){// iife ke liye esko ek peranthesis me raep kare
    console.log(`DB CONNECTED`)
 }) () ;// note ye vale () es liye ki agar ham esko nahi likhte to chai() likhna padta 
// es upar vale code ko end karne ke liye ";" lagayen


// upar vala named iife hai or neeche vala nahi
(
 aurcode=(name)=>{
console.log(`DB CONNETED TWO ${name}`)
 }) ("ravi")



 /// arrow function
 const set=(num1,num2)=>{
    return num1+num2
 }

 console.log(set(3,5))