const tinderuser=new Object() //that is singalton object
// const tinderuser={}// that is a non singalton object

 tinderuser.Id="123abc"
 tinderuser.name="faujdar"
 tinderuser.isLoggedIn=false

// console.log(tinderuser)

const regularuser={
    email: "ravifaujdar*gmail.com",
    userfull: {
        othername:{
            firstname: "radhe"
        }
    }

}

// console.log(regularuser.userfull.othername.firstname)
 //+++ how to combined to a object***//

 const obj1={
    1: "a",
    2: "b"
 }
 const obj2={
    3: "c",
    4: "d"
 }

//spread method  but array me [] bracket or onject me {} cureley bracket use karte ha9in
 //const obj3={ obj1,obj2}
 //constobj3=Object.assign({},obj1,obj2) // yah curly bracket target hai or obj1 ,obj2 source hain jo assign ho rahe hain target me 

 const obj3 ={...obj1, ...obj2}
//  console.log(obj3)

//  console.log(Object.keys(tinderuser)) // eska output data type arrray hai
//  console.log(Object.values(tinderuser)) 
//  console.log(Object.entries(tinderuser)) 

//  console.log(tinderuser.hasOwnProperty('isLoggedIn'))
console.log(typeof regularuser.email)

// user base se jab nkoi object aaata hai to vo array of objject aata hai
const user=[
    {
       id: 1,
       email: "radheshyam@gmail.com" 
    },
    {
        id: 2,
        email: "radheshyam@gmail.com" 
     }

]
const x=user[1].id// esme pahle arrray ke 1st element  {
 //   id: 1,
 //   email: "radheshyam@gmail.com" 
// }, esko index diya phir dot se object ki key ko excess kiya 
console.log(x)