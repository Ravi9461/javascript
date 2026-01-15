const user={
    username:"ravi",
    price: 999,
    welcomemessage: function(){
        console.log(`${this.username} , welcome to this website`);
        console.log(this);//cirrrent context ki baat karta hai 
    }
}

// user.welcomemessage()
// user.username="sam" // this hai vo current variable name  ko excess karta hai
// user.welcomemessage()// this current contest ko excess karta hai
console.log(this)// ab hame empty object milta hai or jabki broser me hamko window milta hai


// important point
/* 1. global context=(global context usko bolte hai jab koi cheez object ke bahar hoti hai)
/* matlab innode js environment me global context console.log(this) ek empty object dega */
/* or jabki browser me console.log(this) ek window object dega 
/* or object ke andar console.log(this ) us sare object ko excess dega*/


// function chai(){
//     let username="ravi"
//     console.log(this.username)
// }

// chai()// or jab kisi function ke andar this likhte haintab kuch esa hota hai ru karke dekhe
// this ek object ke andar hi work karta hai na ki function me 


// const chai=function chai(){
//     let username="ravi"
//     console.log(this.username)
// }

// chai()



const pp=()=>{
    let username="radhe"
    // console.log(this.username)
    console.log(this) /// arrow funtction me this ek emptyu object deta hai
}

// pp()


// const add_two=(num1,num2)=>{
//     return num1+num2
// } // normal method

// implicit return method me return keyword nahi likhna hota only peranthesis lagate hai
// const add_two=(num1,num2)=>(num1+num2)
// agar hame object return karna hai
const add_two=(num1,num2)=>({username:"ravi"})
console.log(add_two(3,17))
