const coding=["c++","python","dsa","rubby","javascript"]

coding.forEach(function(item){ // foreach loop me function name nahi likhta or parameter me koi bhi variable name hi likha jata hai
    // console.log(item)
})


coding.forEach(((val)=>{   // ek function ko call back karta hai
    // console.log(val)
})) 

function printme(item){ // printme ek function hai
    // console.log(item)
}
// coding.forEach(printme)// only refrence de na ki total function call karna 


coding.forEach((item,index,arrr)=>{
    // console.log(item,index,arrr)

})


const myarr=[
    {
        languagename: "javascript",
        languagefilename:"js hindi"
    },
    {
        languagename: "python",
        languagefilename:"pyjon"
    },
    {
        languagename: "c++",
        languagefilename:"mingw"
    },
]

myarr.forEach(function(item){
    console.log(item.languagename)
})


