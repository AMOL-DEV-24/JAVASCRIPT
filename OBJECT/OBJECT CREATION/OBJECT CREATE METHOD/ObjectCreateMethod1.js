
    let animal = {
        type : "Mammel",
    }

    let dog = Object.create(animal);
    dog.name="Tommy";
    console.log("dog :", dog);
    console.log("dog type :", dog.type);