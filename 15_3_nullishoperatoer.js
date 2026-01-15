// Nullish coalescing operator(??):null undefined

let val1;
// val1=5??10
val1=null??10
val1=undefined??1545
val1=null??14??19


console.log(val1);


// ++++++terniary operator++++++++
// condition   ? true: false

const iceteaprice=100
iceteaprice<=80 ? console.log("less than 80"): console.log("more than 80")