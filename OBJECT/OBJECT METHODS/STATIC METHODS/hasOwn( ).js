//! Object.hasOwn()
//* Object.hasOwn() is a static method used to check whether a property exists directly on the object (own property).
//* 👉 It does NOT check properties from the prototype chain.
// ? syntax: Object.hasOwn(object, "propertyName")

    let user ={
        name: "Amol Pawar",
        age: 25,
        proff: "Software Devloper",
        city: "Pandharpur",
        mob: 9373428581
    }

    console.log("name : ",Object.hasOwn(Object, "name"));

    //! Showing false for prototype proerties
    console.log("toString : ",Object.hasOwn(Object, "toString"));

    //! false "" Because name is inherited from user, not directly inside admin.
    let admin = Object.create(user);
    console.log("admin.name : ",admin.name);
    console.log(Object.hasOwn(admin,"name"));
    
    
