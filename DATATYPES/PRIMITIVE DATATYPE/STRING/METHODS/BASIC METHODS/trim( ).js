//! trim()
//* The trim() method removes whitespace from both ends of a string. 
//* It does not change the original string, but returns a new string with the whitespace removed. 
//? Syntax: string.trim()

    let str = "   Hello World!   ";
    console.log("str : ", str); // Output: "   Hello World!   "
    let trimmedStr = str.trim();
    console.log("trimmedStr : ", trimmedStr);// Output: "Hello World!" (whitespace removed from both ends)  