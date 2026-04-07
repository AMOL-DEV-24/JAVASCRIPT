//! trimEnd()
//* The trimEnd() method removes whitespace from the end of a string.
//* It does not change the original string, but returns a new string with the whitespace removed from the end.
//? Syntax: string.trimEnd()

    let str = "   Hello World!   ";
    console.log("str : ", str);
    let trimmedEndStr = str.trimEnd();
    console.log("trimmedEndStr : ", trimmedEndStr);// Output: "   Hello World!" (whitespace removed from the end)