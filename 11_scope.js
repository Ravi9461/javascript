
// let a=10
// {} bracket ko scope bola jata hai
if(true){

    let a=5 
    // esko edhar print karana safe hai scope ke bahar nahi hoga 
    const b=6
    var c =9

}
// console.log(a)// edhar a undefined hoga 

// ++++ let var simple hai 
// ham agar let ka use karte hai to vo only us scope ke andar valid hai scope ke par print karna possible nahi hai
// or var key word ko scope ke andar or bahar dono print kara sakte hain 
// jisse kai bar code me bug aa jata hai
// mostly let ka use kare var ko avoid karen

    /* nested fuction scope++++++++*/
    function one(){
        const username="ravi"
        function two(){
            const website="youtube"
            // console.log(username); //edhar username ka excess mil jayega ex chota bachha bade se kuch bhi le sakta hai
        }
        // console.log(website); // excess nahi kar sakta hun
        two()
    }

    one()


    if(true){
      const username="ravi"
      if(username==="ravi"){
        const website="youtube"
        // console.log(username+website)
      }
    //   console.log(website)
    }
    // console.log(username)


    /*/+++++++ interesting++++++++++++///*/


    function one(num){ // esme hamne function ko bad me call kiya hai 
        return num+1// es tarah define karne par function ko upar neeche call kar sakte hai
    }
     one(9)



     const addtwo=function two(num){// variable name dene par function ko only neeche se call kiya ja sakta hai
        return num+2

     }

     two(6)