//! ForInLoop
    let user={
        name: "Amol",
        age: 25,
        mob: "9373428581",
        city: "Pandharpur",
        proff: "FrontEnd Developer"
    }

    for(let key in user){
        console.log(key+": "+user[key])
    }