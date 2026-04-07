//! replaceAll()
//* The replaceAll() method returns a new string with all matches of a pattern replaced by a replacement. 
//* The pattern can be a string or a regular expression, and the replacement can be a string or a function to be called for each match. 
//* This method does not change the original string.  
//? Syntax: string.replaceAll(searchValue, newValue)

    const message = "ball bat";
    console.log(message.replaceAll("b","c"));// Output: call cat (all occurrences of "b" are replaced with "c")
    console.log(message.replaceAll(/b/g,"c"));

//! 1.The replaceAll() method is case sensitive
    const text = "Java is awesome. Java is fun.";
    console.log(text.replaceAll("JAVA", "JavaScript"));
    console.log(text.replaceAll(/JAVA/g, "JavaScript"));// Output: Java is awesome. Java is fun. (no replacement occurs because "JAVA" does not match "Java" due to case sensitivity)
