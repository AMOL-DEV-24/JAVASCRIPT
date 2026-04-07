//! spilt()
//* The split() method is used to split a string into an array of substrings based on a specified separator. 
//* It takes a separator as an argument and returns an array of substrings. 
//* If the separator is not provided, the entire string will be returned as a single element in the array.
//? Syntax: string.split(separator, limit)
//? Parameters:
//* separator → where to cut the string (space, comma, letter, etc.)
//* limit (optional) → how many pieces you want

    let text = "Java is a popular programming language.";
    let words = text.split(" ");
    console.log(words); // Output: ["Java", "is", "a", "popular", "programming", "language."]

    let str = "apple,banana,orange";
    let fruits = str.split(",");
    console.log(fruits); // Output: ["apple", "banana", "orange"]

    let sentence = "Hello World!";
    let characters = sentence.split("");
    console.log(characters); // Output: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d", "!"]

    let data = "one,two,three,four,five";
    let limitedData = data.split(",", 3);
    console.log(limitedData); // Output: ["one", "two", "three"]

    
