let name="ravi"
let surname ="faujdar"
console.log(`my name is  ${name}${surname}`)// this sign is ` is back tick and ${} and this is templete string jiske under variable inject karte

const useraccount=new String('ravi9461@not.com')

// console.log(useraccount[0]) //excess each element 
// console.log(useraccount.length) //excesslenght
// console.log(useraccount.toUpperCase()) //excess change string alphabet
// console.log(useraccount.toLowerCase()) //
// console.log( useraccount.charAt(3)) //
// console.log(useraccount.indexOf(t)) //
console.log(useraccount.trim())// extre space ko hatata hai ex "    ravi  " final ans "ravi" trimStart and end bhi hota hai
console.log(useraccount.substring(0,4))// but end index not include
                                     // 0 1 2 3 4 5 6 7 8 9 10
console.log(useraccount.slice(-16,-9))// r a v i f a u j d a r
                                    //  -11-10-9-8-7-6-5-4-3-2-1 slice.(-11,-9) ye means 
const url="http//ravisinsinwarcom%20radheshyam"   
console.log(url.replace('%20','-'))       // ham kisi word ko replace kar sakte hai 
      console.log(url.includes('eshyam')) 
      console.log(url.split("-")) //esse string ko split kar sakte by the space or anything array me convert hota hai    
                                   