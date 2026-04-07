let s1 = "Hello There"; //Using double quotes
console.log("s1 : ", s1); 

let s2 = 'Single quotes work fine'; //Using single quotes
console.log("s2 : ", s2); 

let s3 = `can embed ${s1}`;// Using backticks (template literals) allows for string interpolation and multi-line strings
console.log("s3 : ", s3);

let str1 = "Amol";
let str2 = "Amol";

console.log("typeof s1 : ", typeof s1); // Output: string
console.log("typeof s2 : ", typeof s2); // Output: string
console.log("typeof s3 : ", typeof s3); // Output: string
console.log("str1 == str2 : ", str1 == str2); // Output: true
console.log("str1 === str2 : ", str1 === str2); // Output: true