//! BY USING FUNCTION CONSTRUCTOR 
//* Function constructor is a special type of function that is used to create objects.
//* It is a template for creating objects and it is defined using the function keyword.
//* The function constructor is called with the new keyword to create an object.

    //? Ex:1
    function Emp(ename, eid, esal){
        this.ename= ename;
        this.eid= eid;
        this.esal= esal;
    }

    let emp1= new Emp("Amol",101,25000);
    console.log("emp1 :", emp1);

    let emp2= new Emp("Satyam",102,30000);
    console.log("emp2 :", emp2);