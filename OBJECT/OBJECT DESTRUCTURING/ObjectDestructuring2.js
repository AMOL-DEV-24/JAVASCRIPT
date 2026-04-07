//! Destructuring with the Rest Values  
//todo : ...rest : It constins the remianing values of the Object; 
     let user={
        name : "Amol",
        age: 25,
        city: "Pandharpur",
        proff: "Software Devleoper"
    }

    let {name, ...rest} = user;
    console.log("Name : ", name);
    console.log("...Remaining : ",rest);
