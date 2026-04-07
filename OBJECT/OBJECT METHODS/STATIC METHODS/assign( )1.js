
     let user ={
        name: "Amol Pawar",
        age: 24,
        proff: "Software Devloper",
        city: "Pandharpur",
        mob: 9373428581
    }
   
    let newUser = Object.assign({},user);
    console.log("newUser :",newUser);

    let extraObject ={age: 25, country : "India" };
    console.log("Merged :",Object.assign(user, newUser, extraObject))
    