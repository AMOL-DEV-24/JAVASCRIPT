//! Object.assign()
//* It is used to merge the two different object.
//* But there is one problem with the assign() method
//* If two object contains same keys then it will take recent updated key
//* Recent means the second object updated key 

    let car ={
        company: "TATA",
        model: "Nano"
    }

    let engine ={
        engineOrigin: "German",
        make: "India",
        company: "Mercedes"
    }

    console.log(Object.assign(car, engine));
    console.log(Object.assign(engine,car));
    