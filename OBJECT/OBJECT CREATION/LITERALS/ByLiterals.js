//! BY USING LITERALS

    let person = {
        firstName: "Amol",
        lastName: "Pawar",
        age: 25,
        greet: function(){
            console.log("Hello, My Name is :" + this.firstName + " " + this.lastName);
        }
    }

    console.log(person);
    person.greet();
    
    //? Ex:2
    let obj = {
        fun : function(){
            let obj1={
                a:10,
                b:20,
                c:30
            }
            return obj1;
        }
    } 
    console.log(obj);
    console.log(obj.fun());
    