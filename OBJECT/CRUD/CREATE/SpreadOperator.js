//! Spread Operator

    let user ={
        name: "Amol Pawar"
    }

    console.log("Before Adding the Properties : ",user);
    
    user = {...user, age: 25, city: "Pandharpur"}

    console.log("After Adding the Properties : ",user);
    