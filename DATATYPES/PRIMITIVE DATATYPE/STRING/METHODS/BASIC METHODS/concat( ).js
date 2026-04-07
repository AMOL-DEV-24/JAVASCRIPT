//! concat ()
//* The concat() method is used to merge two or more strings. 
//* It does not change the existing strings, but returns a new string that contains the text of the joined strings.
//* The concat() method can be used to concatenate any number of strings.
//? Syntax: string.concat(string2, string3, ..., stringN)  

    let str1 = "Hello";
    let str2 = "World!";
    console.log("str1 : ", str1);// Output: Hello 
    console.log("str2 : ", str2);// Output: World!
    let result = str1.concat(" ", str2);
    console.log("result : ", result);// Output: Hello World! (str1 and str2 are not modified)
    