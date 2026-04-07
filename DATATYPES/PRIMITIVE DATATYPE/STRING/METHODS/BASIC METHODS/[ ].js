//! [] 
//* The [] operator is used to access a character at a specific index in a string.
//* The index of the first character is 0, the second character is 1, and so on.
//* If the index is out of range, it returns undefined.  
//? Syntax: string[index]

    let str = "Amol";
    console.log("str : ", str); // Output: Amol
    console.log("Character at index 0 : ", str[0]); // Output: A
    console.log("Character at index 1 : ", str[1]); // Output: m
    console.log("Character at index -1 : ", str[-1]); // Output: undefined (index is out of range)   
    console.log("Character at index 5 : ", str[5]); // Output: undefined (index is out of range)