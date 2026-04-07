
    let obj ={
        name: "Amol Pawar",
        address: {
            country: "India",
            state: {
                nameState: "Maharastra",
                Dist: {
                    nameDist: "Solapur",
                    city: "Pandharpur",
                    village: "Bhalawani",
                    Pincode: 413310
                }
            }
        }
    }

    let {name, address: {country, state: {nameState, Dist : {nameDist, city, village, Pincode}}}} =obj;
    console.log("Name : ", name);
    console.log("Country : ",country);
    console.log("State: ",nameState);
    console.log("Distric: ",nameDist);
    console.log("City: ",city);
    console.log("Village: ",village);
    console.log("Pincode: ",Pincode);
    
    
    
    
    
    
    