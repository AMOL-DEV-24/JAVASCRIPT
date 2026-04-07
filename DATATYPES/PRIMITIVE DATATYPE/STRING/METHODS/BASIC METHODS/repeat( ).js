//! repeat()
//* The repeat() method constructs and returns a new string which contains the specified number of copies of the string on which it was called, concatenated together.
//* It does not change the original string, but returns a new string with the repeated pattern.
//? Syntax: string.repeat(count)

    let str = "Hello ";
    console.log("str : ", str);// Output: Hello
    let repeatedStr = str.repeat(3);
    console.log("repeatedStr : ", repeatedStr); // Output: Hello Hello Hello (original string repeated 3 times)
    console.log("str : ", str); // Output: Hello (original string remains unchanged)
    
    let text = "abc";
    console.log("text : ", text);
    // let repeatedText = text.repeat(-2);// Output: RangeError: Invalid count value (negative number)
