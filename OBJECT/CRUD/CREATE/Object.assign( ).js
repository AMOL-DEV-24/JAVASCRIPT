//! 4.Object.assign()

    let user={
        name: "Amol Pawar"
    }

    console.log("Before Adding the Properties : ",user);
    
    Object.assign(user, {age : 25, city: "Pandharpur"});

    console.log("After Adding the Properties : ",user);
    