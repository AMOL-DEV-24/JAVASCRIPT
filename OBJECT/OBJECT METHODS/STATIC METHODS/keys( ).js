//! Object.keys(object)
//* It Return the array of the properties keys of an object.
//* Result is always an array.
//* It shows only enumrable properties  
    let user ={
        name: "Amol Pawar",
        age: 25,
        proff: "Software Devloper",
        city: "Pandharpur",
        mob: 9373428581
    }

    console.log("user : ",user);
    console.log("keys : ",Object.keys(user));

//! Enumerable properties
//* Enumerable means property is visible during iteration (like in loops).
//* By default, normal properties are enumerable.  
    Object.defineProperty(user, "salary",{
        value : 25000,
        enumerable: false
    })
    console.log("user : ",user);

    
