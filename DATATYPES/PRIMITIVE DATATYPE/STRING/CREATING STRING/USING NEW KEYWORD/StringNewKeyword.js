    let str = new String("Amol Pawar");
    let str1 = new String('Hey');
    let str2 = new String(`Hello`)
    let str3 = new String("Hello")
    console.log(str);
    console.log(str.length);
    console.log(str2 == str3); // false, because they are different objects
    console.log(str2 === str3); // false, because they are different objects