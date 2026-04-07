//! Object.hasOwnProperty()
//* It is a Prototype method 
//* hasOwnProperty() is a method that checks whether a property exists directly inside the object (own property).
//* 👉 It does NOT check properties from the prototype chain.

    let user ={
        name: "Amol Pawar",
        age: 25,
        proff: "Software Devloper",
        city: "Pandharpur",
        mob: 9373428581
    }

    console.log("user.name : ",user.hasOwnProperty("name"));

    let admin = Object.create(user);
    // console.log("admin.name : ",admin.hasOwnProperty("name")); //ERROR
    
