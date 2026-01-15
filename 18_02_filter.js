// const arr=["js", "radhe", "faujdar","krishan", "laxman"]

// const value=arr.forEach((item)=>{
//     // console.log(item)
//     return item
// })
// console.log(value)  // conclusion for each loop koi bhi value return nahi karta hia

const mynum=[1,2,3,4,5,6,7,8,9,10]

// const newnum=mynum.filter((num)=>(num>5))// filter function return value deta hai
// console.log(newnum)
// const newnum=mynum.filter((num)=>{
// return num>5
// })// filter function return value deta hai
// console.log(newnum)

const newnum=[]

mynum.forEach((item)=>{
if(item>5){
    newnum.push(item) // agar me console.log(newnum.push(item)) karta hun to ye us arre ki total length batayega
    console.log(item)
}
})
let arr=[1,5]
let result=arr.push(4) // push function hamesa length batata hai ki ab array length kitni hai
console.log(result)