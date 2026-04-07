//! Slice
//* The slice() method extracts a section of a string and returns it as a new string, without modifying the original string.
//* It takes two parameters: the starting index and the ending index (optional). 
//* It accepts negative indices, which count from the end of the string. 
//? Syntax: string.slice(startIndex, endIndex)  

    let text = "Let's Learn JavaScript";
    console.log("text :",text);// Output: "Let's Learn JavaScript"
    console.log(text.slice(6)); // Output: "Learn JavaScript"
    console.log(text.slice(12,22));// Output: "JavaScript"
    console.log(text.slice(-11));// Output: "JavaScript"
    console.log(text.slice(-11,-1));// Output: "JavaScript"
    
    
    
