//! Object.seal()
//* Object.seal() is a static method that locks the structure of an object. 
//* Seal means locks the Object 
// 👉 After sealing:
// ❌ You cannot add new properties
// ❌ You cannot delete properties
// ✅ You CAN modify existing properties 

    let property ={
        car: "Fortuner",
        watch: "G Shock",
        house: "Bunglow",
        bike: "Unicorn",
        mobile: "PocoX3"
    }
    console.log("property : ",property);
    Object.seal(property);

    //! Cannot Add properties
    property.tv = "SAMSUNG"
    
    //! cannot delete the properties
    delete property.bike;
    
    //* Modification is possible
    property.mobile = "IQoo 10"

    //? Cheks object is sealed using isSealed() method
    console.log("isSealed : ",Object.isSealed(property));

    console.log("After Modification : ",property);
    
     
    
