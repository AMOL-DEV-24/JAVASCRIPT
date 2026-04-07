//! subStr()
//* 1.subStr() method similar to slice()
//* 2.It does not accept negative indices.  
//* 3.If the start index is greater than the end index, it will swap the two indices and extract the substring accordingly.
//* 4.If the length parameter is omitted, it will extract the substring from the start index to the end of the string. 
//? Syntax: string.substr(startIndex, length) 
    let text = "Let's Learn JavaScript";
    console.log("text :",text);// Output: "Let's Learn JavaScript"
    console.log(text.substr(6)); // Output: "Learn JavaScript"
    console.log(text.substr(6,5));// Output: "Learn"
    console.log(text.substr(-10,11)); // Output: "Let's Learn"
    