const arr=[1,2,3,4,5]// Array different data type ke ho sakte hai ek js me
const char=["ravi", "faujdar","sinsinwar"]
const array=new Array(1,2,3,4,5,6,7,)
// console.log(`my arrar first element is: ${arr[0]}and second array first element is${char[0]}`)

//++++++++++ ARRAY METHOD+++++++++++//
//arrays implementations 
//  arr.push(8)
//  arr.push(9)// add in in the last 
//  arr.pop()// poop out the lAst element
//  arr.unshift(2)// add in the start
//  arr.shift()// remove first element in the array
//  console.log(arr)
//  console.log(arr.includes(8))
//  console.log(arr.indexOf(2))

let newarr=arr.join()// ".join " work array convert into a string
// console.log(arr)
// console.log(newarr)

//++++different between slice and splice++++++?////////
  let newarr1=arr.slice(1,4)
  console.log("A",arr)
  console.log(newarr1)
  console.log("b",arr)
  let newarr2=arr.splice(1,4)
  
  console.log("c",arr)// slice array ke elemnt ko nikalta hai according me
  // but splice me end elemet include to hota hi hai or jo hamara original array me only slice ke aalava element chhodta hai
  
  console.log(newarr2)
  


