
    let obj={
        Amol : {
            age: 25,
            mob: "9373428581"
        },
        Ganesh : {
            age: 25,
            mob: "9370049100"
        }
    }

    let {Amol: {age},Ganesh} = obj;
    console.log("Amol Age : ",age);
    console.log("Ganesh : ",Ganesh);