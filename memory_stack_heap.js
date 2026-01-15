// stack memory (primitive data type me use hoti hai variable ki copy milti hai), heap(Non primitive change original variable me hota hai)


let score1=100
let score2=score1
  score2=99
  console.log(score1)
  console.log(score2) 


  let user1={                                 /// kyunki ye ek object hai jo ki non primative means heap
    EmailId: "ravisinsinwar9461@gmail.com",
    upi: "radhe9461@ybl",
  }

  let user2=user1   // edhar data call by reference means data ki copy nahi actual data change hota hai
  user2.EmailId="radheshyam.com"
  console.log(user1.EmailId)
  console.log(user2.EmailId)