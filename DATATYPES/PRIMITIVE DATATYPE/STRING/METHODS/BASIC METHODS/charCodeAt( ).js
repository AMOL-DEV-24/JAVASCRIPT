//! charCodeAt()
//* The charCodeAt() method returns an integer between 0 and 65535 representing the UTF-16 code unit at the given index in a string.
//* If the index is out of range, it returns NaN.  
//* It return the code of the character at the specified index in a string. The index of the first character is 0, the second character is 1, and so on.
//? Syntax: string.charCodeAt(index)

    let str = "Amol";
    console.log("str : ", str); // Output: Amol
    console.log("Character code at index 0 : ", str.charCodeAt(0)); // Output: 65 (code for 'A')
    console.log("Character code at index 1 : ", str.charCodeAt(1)); // Output: 109 (code for 'm')
    console.log("Character code at index -1 : ", str.charCodeAt(-1));// Output: NaN (index is out of range)   
    console.log("Character code at index 5 : ", str.charCodeAt(5)); // Output: NaN (index is out of range)