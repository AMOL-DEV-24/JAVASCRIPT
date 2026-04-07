//! at( )
//* The at() method takes an integer value and returns the character at that index in a string. 
//* The index of the first character is 0, the second character is 1, and so on.
//* If the provided index is out of range, it returns undefined. 
//* Negative integers count back from the last character in the string, with -1 being the last character.  
//? Syntax: string.at(index)

    let text = "Amol Pawar";
    console.log("text : ", text);// Output: Amol Pawar
    console.log("Character at index 0 : ", text.at(0)); // Output: A
    console.log("Character at index -1 : ", text.at(-1)); // Output: r (the last character)
    console.log("Character at index 11 : ", text.at(11)); // Output: undefined (index is out of range)
    console.log("Length of text : ", text.length); // Output: 10
    console.log("length-3 character : ", text.at(text.length - 3)); // Output: w (the third last character)