//! Default Values
//* If the values is there then it shows the actual value if not then it will shows the Default Value
//* If there is no property inside the Object and in the Destructuring you added that then it will displayed.  
     let user={
        name : "Amol",
        age: 25,
        city: "Pandharpur",
        proff: "Software Devleoper"
    }

    let {name ="Onkar", age, city, proff, salary= 5000} = user;
    console.log("Name : ",name);
    console.log("Age : ",age);
    console.log("Proff : ",proff);
    console.log("Salary : ",salary);
    
    
    
    
