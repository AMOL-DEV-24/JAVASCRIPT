//! toUpperCase()
//* toUpperCase() method returns the calling string value converted to uppercase (the value will be converted to a string if it isn't one).
//* It does not change the original string, but returns a new string with all characters converted to uppercase.
//? Syntax: string.toUpperCase()

    let str = "amol pawar";
    console.log("str : ", str);// Output: amol pawar
    console.log("str.toUpperCase() : ", str.toUpperCase()); // Output: AMOL PAWAR
    console.log("str : ", str); // Output: amol pawar (original string remains unchanged)
    
    let text = undefined;
    console.log("text : ", text); // Output: undefined
    // console.log("text.toUpperCase() : ", text.toUpperCase()); // Output: TypeError: Cannot read properties of undefined (reading 'toUpperCase')