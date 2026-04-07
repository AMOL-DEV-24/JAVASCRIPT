//! OBJECT DESTRUCTURING
//* We can directly access the variable using value
//? Syntax 1 : let {property1:variable1,property2:variable2,property3:variable3} = Object Reference -->

    let obj={
        key1 : "Value1",
        key2 : "Value2",
        key3 : "value3"
    }
    console.log(obj.key1);
    console.log(obj.key2);
    console.log(obj.Key3);

    //! OBJECT DESTRUCTING
    const {key1: var1, key2: var2, key3:var3} =obj;
    console.log("var1 :",var1);
    console.log("var2 :",var2);
    console.log("var3 :",var3);

    //! We have to Take care that Original object Key Matching with Destructuring Keys

     let obj1 ={
            Key1:"Value1",
            Key2:"Value2",
            Key3:"Value3"
        }
        const {Key1,Key2,Key3} = obj1;
        console.log(Key1);
        console.log(Key2);
    
    