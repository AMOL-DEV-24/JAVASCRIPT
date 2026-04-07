//! trimStart()
//* The trimStart() method removes whitespace from the beginning of a string.
//* It does not change the original string, but returns a new string with the whitespace removed from the start.
//? Syntax: string.trimStart()

    let str = "   Hello World!   ";
    console.log("str : ", str); // Output: "   Hello World!   "
    let trimmedStartStr = str.trimStart();
    console.log("trimmedStartStr : ", trimmedStartStr);// Output: "Hello World!   " (whitespace removed from the start)