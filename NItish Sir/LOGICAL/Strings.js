// //  What is Strings - Sequence of Characters
// // Declaration - :
// // 1. let str = '', "", ``

// // Checking type - typeof 
// // 


// // let str_1 = "abc"
// // let str_2 = 'apple'
// // let str_3 = `mango`
// // // console.log(typeof str_1);
// // // console.log(typeof(str_2));
// // // console.log(typeof(str_3));
// // console.log(str_2[-1]);
// // console.log(str_2.at(-1));
// // console.log(str_3.slice(0, 5));


// // let newStr_1 = str_1.toUpperCase() // Make string all characters uppercase
// // console.log(newStr_1);

// // let arr = [10,14,16]
// // arr[0] = 108
// // console.log(arr);

// // String is read only 
// // let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
// // let str = "ABCDE FGHIJ KLMNO PQRST UVWXYZ"
// // let smallStr = str.toLowerCase()
// // for (let index = 0; index < str.length; index++) {
// //     console.log(str[index],"-->",smallStr[index]);
    
// // }

// // console.log(typeof(str.split("")));
// // console.log(str.split(" "));
// // console.log(str.split(" ").join("-->"));



// // let str = 'krish'
// // for(let index=0;index<str.length;index++){
// //     console.log(str[index]);   
// // }


// // For of loop - works in array and strings only
// // for (const element of object) {
    
// // }


// // let str = "Mango"
// // for (let himanshu of str){
// //     if (himanshu==="a"){
// //         continue
// //     }
// //     else{
// //         console.log(himanshu);
// //     }
// // }



// // let str = "Hello worldwwwwwww"
// // str = str.replace('w',"Quad")
// // console.log(str);
// // str = str.replaceAll('world',"Wuaaw")
// // console.log(str);
// // str = str.replace("Wuaaw","world")
// // console.log(str);
// // console.log(str.charAt(index));

// // let str = "Mango"
// // for (let himanshu of str){
//     //     if (himanshu==="a"){
//         //         continue
//         //     }
//         //     else{
//             //         console.log(himanshu);
//             //     }
//             // }
            
// // let str = "Mango"
// // console.log(str.toUpperCase());
// // console.log(str.toLowerCase());

// // let str = 'helloworldh';
// // console.log(str.includes('lo'));

// // let arrstr = str.split("")
// // console.log(arrstr);
// // let toFind = "l"
// // let indexarr = [];
// // for (let index = 0; index < arrstr.length; index++) {
// //     if (arrstr[index]===toFind){
// //         indexarr.push(index)
// //     }
// // }
// // console.log(indexarr);


// // console.log(arrstr.indexOf("h"));


// // console.log(str.split(" ").join("-->"));



// // for (let char of str) {
// //     console.log(str.indexOf(char));
    
// // }


// // console.log(str.indexOf("lo")); // Gives index of the given value
// // console.log(str.indexOf("a")); // Gives index of the given value (first occurence) given -1 if the value does not exist in the object 


// // .lastIndexof()
// // let str = "HelloHadasdasd"

// // // console.log(str.lastIndexOf("c"));

// // console.log(str.startsWith("H"));
// // console.log(str.startsWith("c"));
// // console.log(str.endsWith("d"));
// // console.log(str.endsWith("c"));


// // let str = "Hello"
// // console.log(str.length,str.replaceAll(' ','$'));
// // console.log((str.trim()).length); // This trims the extra spaces in the string. 
// // console.log((str.trimStart()).length); // This trims the extra spaces in the string. 
// // console.log((str.trimEnd()).length); // This trims the extra spaces in the string. 


// // console.log(str.repeat(10));
// // console.log(str.slice(0,5));
// // strarr = str.split("")
// // console.log(strarr.splice(0,2,"a","v"));
// // console.log(strarr);
// // str = strarr.join("")
// // console.log(str);
// // console.log(str.concat(str_2));
// // console.log(str_2[3]);

// // console.log(str_2);

// // let str_2 = "World"
// // let res = ""
// // for (let index = str_2.length-1; index >=0; index--) {
// //     // console.log(str_2[index]);   
// //     res+=str_2[index]
// // }
// // console.log(res);


// // let str_2Arr = str_2.split("").reverse().join("");
// // console.log(str_2Arr);
// // reverse_str = str_2Arr.reverse().join("");
// // console.log(reverse_str);


// // function check_palindrome(str){
// //     reverse = str.split("").reverse().join("");
// //     if (str===reverse){
// //         console.log(`${str} === ${reverse}`);
// //         console.log("it is Palindrome");
        
// //     }
// //     else{
// //             console.log(`${str}!==${reverse}`);
// //         console.log("It is not Palindrome");
        
// //     }
// // }


// // check_palindrome("wow")
// // check_palindrome("madam")
// // check_palindrome("not")
// // check_palindrome("pico")

// // let str = "wowk";
// // reverse = str.split("").reverse().join("");
// //     if (str===reverse){
// //         console.log(`${str} === ${reverse}`);
// //         console.log("it is Palindrome");
        
// //     }
// //     else{
// //             console.log(`${str}!==${reverse}`);
// //         console.log("It is not Palindrome");
        
// //     }


// // reverse = str.split("").reverse().join("");
// // console.log(str_Arr);
// // console.log(str[0].toUpperCase());

// // str_Arr = str.split("")
// // str_Arr[0] = str_Arr[0].toUpperCase()
// // str = str_Arr.join("")
// // console.log(str);

// // console.log(`${str[0].toUpperCase()}${str.slice(1,str.length)}`);
// // let str = "Godzilla"
// // let vow = ""
// // for (let index = 0; index < str.length; index++){
// //     if (str[index]==="a"||str[index]==="e"||str[index]==="i"||str[index]==="o"||str[index]==="u"){
// //         vow+=[str[index]]
// //         if (vow.length>0){
// //             console.log("It contains vowel");
// //             console.log(vow,vow.length);
// //         }
// //         else{
// //             console.log("It does not contain vowel");
// //         }

// //     }
// // }
//         // console.log("It contains vowels");
//     // if (str[index]==="a"||str[index]==="e"||str[index]==="i"||str[index]==="o"||str[index]==="u"){
//     //     // console.log("It contains vowels");
//     //     vow+=[str[index]]
//     // }
    
// // console.log(vow,vow.length);


            
            
// let str = "madam"
// // let str = "dfc"

// // if(str.includes("a","e","i","o","u")){ // IT CHECK ONLY ONE PARAMETER 
// //     console.log("vowel");
// }
// else{
//     console.log("It does not");
    
// }
// console.log();

let num = 101;


// num_str = num.toString().split("")
// num_str_arr = num_str.split("")
// reverse = num_str_arr.reverse()
// reverse_str = num_str_arr.join("")
// if (num_str===reverse_str){
//     console.log("It is palindrome");
    
// }else{
//     console.log("It is not");
    
// }

    
















