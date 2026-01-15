const mynumbers=[1,2,3,4,5,6,7,8,9,10]

// const nums=mynumbers.map((num)=>num+10)
// console.log(nums)

/*    channimg method  */
const newnum=mynumbers
                        .map((num)=>num*10)
                        .map((num)=>num+1)
                        .filter((num=>num>=41))

                        console.log(newnum)

