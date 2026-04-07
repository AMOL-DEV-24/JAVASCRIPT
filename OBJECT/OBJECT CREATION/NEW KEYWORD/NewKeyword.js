//! BY USING NEW KEYWORD
//* Javascript is a Object based language so here we does not need to same Class Name as a constructor.
//* We can create the object directly : new Object().
//* Here we cannot load the data in the object as we do in literals, we need to assign the value one by one.

    //? Ex:1 
    let obj = new Object();
    console.log("obj :", obj);
    obj.name="Amol";
    obj.age=25;
    console.log("obj :", obj);

    //? Ex:2 
    let obj1= new Object();
    obj1.nestObj = new Object();
    obj1.fun=()=>{
        console.log("Hello, I am a function");
    }
    console.log("obj1 :", obj1);
    obj1.fun();