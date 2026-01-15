// for of
// ["", "",""]
// [{},{},{}]
const arr=[1,2,3,4,5]

for (const num of arr) {     
        // yah object variable ka name hota hai
        // console.log(num)
    

}

const greeting="hello world"
for (const i of greeting) {
    // console.log(`each char is ${i}`)
    
}

// MAP   map object hold kry value pair and remember the original insertion order of the key

const map=new Map()
map.set('In',"India")
map.set('usa',"America")
// map.set('fr',"France")
map.set('fr',"noida")

// console.log(map)
for(const [key,value] of map){
    // console.log(key ,":-",value)
}

// const myobject={ // object for of loop se itterate nahi hota hai
//     game1: "NFS",
//     game2: "spiderman"
// }

// for(const [key,value] of myobject){
//     // console.log(key,":-", value)
// }


// object ke liye for in use hota hai

const myobjects={
js: "javascript",
cpp: "c++",
rb: "ruby",
swift:"swift by apple"

}

for (const key in myobjects) {
    // console.log(` ${key} for sortcut is for ${myobjects[key]}`)
    
}

const myarr=[1,2,3,4,5]
for(const key in myarr){     // for in loop indexkey leta hai
    // console.log(myarr[key])
}




const maps=new Map()
maps.set('In',"India")
maps.set('usa',"America")
// map.set('fr',"France")
maps.set('fr',"noida")

for(const key in maps){ // map par for in loop itterable nahi hai
    console.log(key)
}
