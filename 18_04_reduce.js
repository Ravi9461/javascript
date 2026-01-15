const mynums=[1,2,3,4,5,]
// const mytotal=mynums.reduce(function(accu,currval){
// console.log(`acc :${accu} and currval ${currval}`)      // acc: accumulator  currval: current value or ,0 intiliase value of accumulator
// return accu+currval
// },0)

// console.log(mytotal)
 
const mytotal=mynums.reduce((acc,curr)=>acc+curr,0)
console.log(mytotal)

