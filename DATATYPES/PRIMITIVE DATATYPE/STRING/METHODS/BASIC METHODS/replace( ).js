//! replace()
//* The replace() method returns a new string with some or all matches of a pattern replaced by a replacement.
//* The pattern can be a string or a RegExp, and the replacement can be a string or a function to be called for each match. 
//* It does not change the original string, but returns a new string with the replacements applied.
//? Syntax: string.replace(searchValue, newValue)

    let str = "Hello World";
    console.log("str : ", str);
    let newStr = str.replace("World", "JavaScript");
    console.log("newStr : ", newStr); // Output: Hello JavaScript (the word "World" is replaced with "JavaScript")
    console.log("str : ", str); // Output: Hello World (original string remains unchanged)

//! 1.It will replace first caught string only. If you want to replace all occurrences, you can use a regular expression with the global flag (g). 
    let text = "Java is awesome. Java is fun.";
    let replacedText = text.replace("Java", "javaScript");
    console.log("replacedText : ", replacedText); // Output: javaScript is awesome. Java is fun. (only the first occurrence of "Java" is replaced)

//! 2.By default, the replace() method is case sensitive. Writing MICROSOFT (with upper-case) will not work:  -->
    let message = "Please visit Microsoft!";
    let newMessage = message.replace("MICROSOFT", "Google");
    console.log("newMessage : ", newMessage); // Output: Please visit Microsoft! (no replacement occurs because "MICROSOFT" does not match "Microsoft" due to case sensitivity)

//! 3.To replace case insensitive, use a regular expression with an /i flag (insensitive)/ 
    let message1 = "Please visit Microsoft!";
    let newMessage1 = message1.replace(/MICROSOFT/i, "Google");
    console.log("newMessage1 : ", newMessage1); // Output: Please visit Google! (the word "Microsoft" is replaced with "Google" regardless of case)

//! 4.To replace all occurrences of a string, use a regular expression with the global flag (g):
    let text1 = "Java is awesome. Java is fun.";
    let replacedText1 = text1.replace(/Java/g, "javaScript");
    console.log("replacedText1 : ", replacedText1); // Output: javaScript is awesome. javaScript is fun. (all occurrences of "Java" are replaced with "javaScript") 