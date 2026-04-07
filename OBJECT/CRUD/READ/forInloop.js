//! 7.forInLoop

    let user ={
        name: "Amol",
        age: 25
    }

    for(const key in user){
        console.log("forInLoop : ",user[key])
    }