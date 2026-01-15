function addtwonumber(number1,number2){// number 1 and 2  ko bolte hain parameter
   const result=number1+number2
   return result
}

let twonumber=addtwonumber(3,4) // or 3,4 ko bolte hai argument pass karna 
// console.log(twonumber)       // yah addtwonumber ho gya reference or curley bracket lagane par exicutation bola jayega  

function loginusername(username="sam"){// eska matlab hai ki agar ham koi user name nahi  dalte hain to 
    if(username===undefined){          // ye sam chalega agr dfalte hai to sam udhar se over right kar diya jayega
        // console.log("please enter a valid user name")
        return
    }
    return`${username}just logged in`
}

const x=loginusername("radhe")
// console.log(x)
        //// jab hamko pta nahi hota kji hamko kitne argument pass karne hain
        // to parameter kitne hone chaiye eske liye ek rest operator hota hai jo un value ko arrray me store karta hai
         function calculatecartprice( ...num1){
            return num1; 
         }
         console.log(calculatecartprice(100,200,300,400,500))//output [100,200,300,400,500]
         // or agar function calculatecartprice(val1,val2, ...num1)
         // matlab val 1 & val2 ki value 100 200 le gaye par ...num1 ek array 
         // le gya [300,400,500]

         const user={
            username: "ravi",
            price:   199
         }

         function handelobjects(anyobject){
            console.log(`username is${anyobject.username} and price is ${anyobject.price}`)
         }
         handelobjects(user)

         const newarray=[100,200,500,600]
         function returnsecondvalue(anyArray){
            return anyArray[1]
         }

         console.log(returnsecondvalue(newarray))