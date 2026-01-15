/*     for loop     */

 
for (let i = 0; i <= 10 ; i++) {
    const element = i
    if(i==5){
        // console.log("5 is the best number")
    }
    // console.log(element)
    
}

// for (let i = 0; i < 10; i++) {
// console.log(`outer loop value: ${i}`)
//    for(let j=0;j<=10;j++){
// console.log(`inner loop value${j} and inner loop${i}`)
//    }
    
// }


let myheros=["flash","batam","superman"]
for (let index = 0; index <myheros.length; index++) {
    const element = myheros[index];
    // console.log(`my all heros ${index}=${element}`)
    
}

for (let index = 0; index < 10; index++) {
    if (index==5){
        console.log("detected 5")
       continue
    }
    console.log(`value of i is ${index}`)
    
}

