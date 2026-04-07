//! Object.freezw()
//* Object.freeze is used to make the object completely immutable.
//* Once the Object is Freezed then you cannot Modify the Object. It is in Strict Mode it cannot give permission to modify it.
//* After freezing:
//* ❌ Cannot add new property
//* ❌ Cannot delete property
//* ❌ Cannot modify existing property
//* ❌ Cannot change property descriptors  

    let duster ={
        company: "camline",
        weight: "200gm",
        height: "12cm",
        price: "100rs"
    }
    Object.freeze(duster);
    //! Adding Not allowed 
    duster.color= "Black";
    //! Updating is also Not allowed
    duster.company= "Apsara";
    //! Dleteing also Not Allowed
    delete duster.weight; 

    console.log("duster : ",duster);
    //! Check Object is Frozen using isFrozen() method;
    console.log("isFrozem : ", Object.isFrozen(duster));

    //! Nested Object is Not Frozen
    //* Because it Forze only shallow copy.  
    let user = {
        name: "Amol",
        address: {
            city: "Pandharpur"
        }
    };

    user.address.city = "Pune";
    console.log(user.address.city);
     
    

