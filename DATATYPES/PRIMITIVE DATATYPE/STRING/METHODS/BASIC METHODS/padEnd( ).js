//! padEnd()
//* The padEnd() method pads the current string with another string (multiple times, if needed) until the resulting string reaches the given length. 
//* The padding is applied from the end of the current string.
//* It does not change the original string, but returns a new string with the padding applied.
//? Syntax: string.padEnd(targetLength, padString)

    let str = "CODE";
    console.log("str : ", str); // Output: CODE
    let paddedStr = str.padEnd(10, "*");
    console.log("paddedStr : ", paddedStr); // Output: CODE****** (original string padded with '*' to reach a total length of 10)
    console.log("str : ", str); // Output: CODE (original string remains unchanged)
