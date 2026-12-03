// WAP to check whether a number is ANAGRAM. means check if two string are
// sorted alphabetically and if both have same alphabets it is anagram. 


// let str1 = "listen"
// let str2 = "silent"


// // let str_1_arr_to_str = str1.split().sort().join()
// let result1 = str1.split("").sort().join();
// let result2 = str1.split("").sort().join();

// if (result1===result2){
//     console.log("It is anagram");
    
// }else{
//     console.log("It is not an anagram");
    
// }


// WAP which will count a specific alphabet


// let word = "programming"

// let count = 0
// for (let index = 0; index < word.length; index++) {

//     if(word[index]==="m"){
//         console.log(word[index]);
//         count++
//     };
// }

// console.log(count);


// Finding second largest number from an array. 

// arr = [9,122,123,1,2]

// let newArr = arr.sort((a,b)=>a-b)
// let unique_arr = [... new Set(newArr)]
// console.log(unique_arr);
// console.log(unique_arr[unique_arr.length-2]);


// Two SUM 
debugger

// let arr = [2,7,11,17]
// let target = 9


// var twoSUm = function (arr,target){
//     for (let index = 0; index < arr.length; index++) {
//         for (let i = 0; i < arr.length; i++) {
//             if(arr[index]+arr[i]===target){
//                 console.log([index,i])
//                 return
//             };
//         };
//     }

// }

// twoSUm([2,7,11,19],9)   
// function argument(... args) {
//     console.log(args)
// }
// argument(10, 20, 30, 40, 50, 60, 70, 80, 90, 100)

// 35 .Remove Duplicates Without Set Remove duplicate elements without using 
// Set. [1, 2, 2, 3, 4, 4, 5] // [1, 2, 3, 4, 5]

// let arr = [1,2,2,3,4,4,5]
// let unique_arr = []
// for (let index = 0; index < arr.length; index++) {
//     if(!unique_arr.includes(arr[index])){
//         unique_arr.push(arr[index])
//     };
// }
// console.log(unique_arr);

// 36 .Find Common Elements Find elements that are present in both arrays.
// let a = [1, 2, 3, 4, 5]; 
// let b = [3, 4, 5, 6, 7]; // Output: [3, 4, 5]


// let a = [1,2,3,4,5]
// let b = [3,4,5,6,7]

// let same = []
// for (let index = 0; index < a.length; index++) {
//     for (let i = 0; i < b.length; i++) {
//         if(a[index]===b[i]){
//             same.push(a[index])
//         };
//     }
// }
// console.log(same);

// 38. Rotate Array by One Position Rotate an array one position to the right.
//  [1, 2, 3, 4, 5] // [5, 1, 2, 3, 4]


