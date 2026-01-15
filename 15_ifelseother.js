// if statement
const isuserLoggedIn=true
const temp=41
if(temp<51){
    // console.log("excute code")

}
else{
    // console.log("temperature is greature than 41")
}
 // <,> ==,=== ,!=,!===

//  let score =100;
//  if(score<200){
//     let power="radhe"
//     console.log(`user power: ${power}`)
//  }
//  console.log(`user power: ${power}`)// edhar excute nahi hoga kyunki power ka scope yah nahi hai
  const balance=500

//   if(balance>200) console.log("hello"),console.log("radhe radhe") // edhar if ka scope available hai
//   

//++++++nested condition
 if(balance<200){
   
    // console.log("balance less than 200")
 }
 else if(balance<350){
    // console.log("less than 350")
 }
 else if(balance<600){
    // console.log("less than 600")
 }
 else{
    // console.log("balance is above is 600")
 }


 const userloggedin=true
 const debitcard=true
 const userloggedingoogle=false
 const userloggedinemail=true

 if(userloggedin && debitcard){
    console.log("allow to buy course")
 }
 if( userloggedingoogle||userloggedinemail){
    console.log("user logged in ")
 }