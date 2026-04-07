//! toLowerCase() method
//* toLowerCase() method returns the calling string value converted to lowercase (the value will be converted to a string if it isn't one).
//* It does not change the original string, but returns a new string with all characters converted to lowercase.
//? Syntax: string.toLowerCase()

    let text = "LET'S START PROGRAMMING";
    console.log("text : ", text); // Output: LET'S START PROGRAMMING
    console.log("text.toLowerCase() : ", text.toLowerCase());
    console.log("text : ", text); // Output: LET'S START PROGRAMMING (original string remains unchanged)

    let str = undefined;
    console.log("str : ", str); // Output: undefined
    // console.log("str.toLowerCase() : ", str.toLowerCase()); // Output: TypeError: Cannot read properties of undefined (reading 'toLowerCase')