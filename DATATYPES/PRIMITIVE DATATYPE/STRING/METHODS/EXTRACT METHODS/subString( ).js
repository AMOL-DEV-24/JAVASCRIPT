//! subSTring()
//* substring() is used to extract part of a string between two indexes.
//* It takes two parameters: the starting index and the ending index (optional).
//* It does not accept negative indices. If a negative index is provided, it will be treated as 0.
//? Syntax: string.substring(startIndex, endIndex)

    let text = "Let's Learn JavaScript";
    console.log("text :",text);// Output: "Let's Learn JavaScript"
    console.log(text.substring(6)); // Output: "Learn JavaScript"
    console.log(text.substring(12,22));// Output: "JavaScript"
    console.log(text.substring(-11)); // Output: "Let's Learn JavaScript"
    console.log(text.substring(11,2)); //output "t's Learn"