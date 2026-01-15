// singleton litteral ki tarah declared  karte hai to singalton object * nahi bnata

// object literals
// how to define a symbol
const mysym=Symbol("key1")
 const jsUser={ 
    name: "ravi",// ye "name,age ,anything" key ek string hoti hai ese ham dot se excess karte hain
    "age": 21,// ab hamne es key ko string ki tarah excess kiya hai to print 
    // karte time" [" "]" square bracket ka use karna hoga
    location: "jaipur",
    [mysym]:"mykey1",
    isLoggedIn: false,
    lastLogginday: ["sunday","monday"]

 }
 console.log(jsUser[mysym])
 console.log(typeof mysym)
//  console.log(jsUser.name)

//  console.log(jsUser["age"])

 jsUser.age=22// edhar [" "] nahi chalega for updation me
//  Object.freeze(jsUser)// eske bad ham jsuser me koi updation nahi kar sakte hain

//  jsUser.age=24
//  jsUser.location="newdelhi"
//  console.log(jsUser["age"],jsUser.location)

jsUser.greeting=function(){
    console.log("hello js user")
}
jsUser.greetingtwo=function(){
    console.log(`hello js user${this.name}`) // ab muje js user ke name ko reference karna hai
}
console.log(jsUser.greeting())
console.log(jsUser.greetingtwo())