// Question 1 
// Create variables containing a number, string, boolean, undefined, null, object, and
// array. Print the data type of each using typeof.

// arr = [1,"Hello",true,null,undefined,{5:2},[1,2,3]]
// for (let index = 0; index < arr.length; index++) {
//     console.log(typeof(arr[index]));
//     ;
    
// }

// Question 2 
// Swap Two Variables
// Swap the values of two variables without using a third variable.

// let bhaksa1 = 9
// let bhaksa2 = 10

// // bhaksa2 = bhaksa1
// // bhaksa1 = bhaksa2


// // function swap(a,b){
//     //     bhaksa 
//     // }
    
// let arr = [bhaksa1,bhaksa2]
    
// bhaksa1 = arr[1]
// bhaksa2 = arr[0]

// console.log(bhaksa1,bhaksa2);
// let a = 5;
// let b = 10;

// // Swap values
// [a, b] = [b, a];

// console.log(a); // 10
// console.log(b); // 5

// Question 9 
// Count Digits
// Count how many digits are present in a given number.
// Example: 12345 → 5

// let num = 232323
// // console.log(String(num).length);

// let num_str = String(num)
// let reverse_str = ""
// for (let index = num_str.length-1; index >= 0; index--) {
//     reverse_str+=num_str[index]; 
// }
// let reverse_num = Number(reverse_str)
// console.log(reverse_num);


// Question 11. 
// Find Largest Element
// Find the largest number in an array without using Math.max().
// [10, 25, 7, 40, 15]

// let arr = [10, 25,190, 7, 40,100,120,15]
// let num1 = arr[0]

// for (let index = 0; index < arr.length; index++) {
//     let num2 = arr[index]
//     if (num1>=num2){
//         num1==num2
//     }
//     else if (num1<num2){
//         num1= num2
//     }
// }
// console.log(num1);


// let arr = [10, 25,190, 7, 40,100,120,15]
// let num1 = arr[0]

// for (let index = 0; index < arr.length; index++) {
//     let num2 = arr[index]
//     if (num1>=num2){
//         num1==num2
//     }
//     else if (num1<num2){
//         num1= num2
//     }
// }
// console.log(arr.indexOf(num1));
// arr.splice(arr.indexOf(num1),1)
// console.log(arr);


// function second_highest(arr){
//     let num1 = arr[0]
    
//     for (let index = 0; index < arr.length; index++) {
//         let num2 = arr[index]
//         if (num1>=num2){
//             num1==num2
//         }
//         else if (num1<num2){
//             num1= num2
//         }
//     }
//     // console.log(arr);
    
//     // console.log(arr.indexOf(num1));
//     let highest_index = arr.indexOf(num1)
//     let chopped = arr.splice(arr.indexOf(num1),1)
//     console.log(`${num1} is the first highest`);

//     num1 = arr[0]
    
//     for (let index = 0; index < arr.length; index++) {
//         let num2 = arr[index]
//         if (num1>=num2){
//             num1==num2
//         }
//         else if (num1<num2){
//             num1= num2
//         }
//     }
//     console.log(`${num1} is the second highest`);
//     arr.splice(highest_index,0,chopped)
//     console.log(arr);
    
// }

// let arr = [10, 25,190, 7, 40,100,120,15]
// second_highest(arr)
// function getSecondHighest(arr) {

//   // Handle edge cases where array has fewer than 2 elements
//     if (arr.length < 2) return null;

//     let highest = -Infinity;
//     let secondHighest = -Infinity;

//     for (let num of arr) {
//         if (num > highest) {
//         // Current highest becomes second highest, new num becomes highest
//         secondHighest = highest;
//         highest = num;
//         } else if (num > secondHighest && num !== highest) {
//         // If num is smaller than highest but larger than second highest
//         secondHighest = num;
//         }
//     }

//     return secondHighest;
//     }

// let arr =[10, 25,190, 7, 40,100,120,15];
// console.log(getSecondHighest(arr)); // Output: 120


// let arr =[1,1,1,2,2,2,3,3,3,4,4,4];
// let unique_arr = [... new Set(arr)]; 
// console.log(unique_arr); // Output: [1, 2, 3, 4]

// Question 18 
// . Count Occurrence of an Element
// Count how many times a particular number occurs in an array.
// Example:
// [1, 2, 3, 2, 4, 2]
// Find occurrence of 2.

// let array = [1,2,3,2,4,2];
// let unique_array = [... new Set(array)]
// let toFind = 2;
// let count = 0;

// for (let index = 0; index < array.length; index++) {
//     if (array[index]===toFind){
//         count++
//     };
    
// }
// console.log(`${toFind} --> ${count} times`);

// Finding Occurence of all elements 
// let array = [1,2,3,2,4,2];
// let unique_array = [... new Set(array)]
// let toFind = 2;
// let count = 0;

// for (let i = 0; i < unique_array.length; i++) {
//     for (let index = 0; index < array.length; index++) {
//         if (array[index]===unique_array[i]){
//             count++
//         };
        
// }
// console.log(`${unique_array[i]} --> ${count} times`);
// count = 0
// }


// Question 19 
// 19. Reverse a String
// Reverse a string without using reverse().
// Example:
// "JavaScript"
// →
// "tpircSavaJ"


// let str = "JavaScript"
// let revese_str = ""

// for (let index = str.length-1; index>=0; index--) {
//     revese_str+= str[index];
    
// }
// console.log(revese_str);

// Questin 20 
// Count Vowels
// Count the number of vowels in a string.
// Example:
// "javascript"
// → 3

// function countVowels(str){
//     const Vowels = "aAeEiIoOuU"
//     let count = 0;
//     for (let char of str) {
//         if(Vowels.includes(char)){
//             count++
//         }
//     }
//     return count
// }
// console.log(countVowels("rrr"));


// Question 21
// Number Palindrome without converting into String

// function isPalindromeMath(num) {
//   // Negative numbers or numbers ending in 0 (except 0 itself) aren't palindromes
//     if (num < 0 || (num % 10 === 0 && num !== 0)) return false;

//     let original = num;
//     let reversed = 0;

//     while (num > 0) {
//         let lastDigit = num % 10;
//         reversed = (reversed * 10) + lastDigit;
//         num = Math.floor(num / 10);
//     }

//     return original === reversed;
//     }

// console.log(isPalindromeMath(121));  // true
// console.log(isPalindromeMath(1234)); // false

// Finding Occurence of all elements 
// let str = "programming"
// let unique_array = [... new Set(str.split(""))]
// // let toFind = 2;
// let count = 0;
// const counting = {}
// for (let i = 0; i < unique_array.length; i++) {
//     for (let index = 0; index < str.length; index++) {
//         if (str[index]===unique_array[i]){
//             count++
//         };
        
//     }
//     counting[unique_array[i]] = count
//     // console.log(`${unique_array[i]} --> ${count} times`);
//     count = 0
// }
// console.log(counting);



// 27. Function to Find Largest
// Create a function that accepts an array as an argument and returns the largest
// element.
// // 80

// function findLargest(args){
//     let arr = args
//     let num1 = arr[0]
//     for (let index = 0; index < arr.length; index++) {
//         let num2 = arr[index]
//         if (num1>=num2){
//             num1==num2
//         }
//         else if (num1<num2){
//             num1= num2
//         }
//     }
//     console.log(num1);
// }

// findLargest([10, 50, 20, 80, 30])


// Question 28 
// 28. Function with Rest Operator
// Create a function sum() that can accept any number of arguments and returns their
// sum.
// sum(10, 20)
// sum(10, 20, 30, 40)
// sum(5, 10, 15, 20, 25)


// function sum(...args){
//     total = 0;
//     for (let index = 0; index < args.length; index++) {
//         total+=args[index];
//     }
//     return total
// }

// console.log(sum(1,2,3,90,34,23,234));

// 29. Find Maximum Using Rest Operator
// Create a function that accepts any number of numbers using the rest operator and
// returns the largest number.
// findMax(10, 50, 20, 80, 30)
// // 80

// function Findmax(...args){
//     let arr = args
//     let num1 = arr[0]
//     for (let index = 0; index < arr.length; index++) {
//         let num2 = arr[index]
//         if (num1>=num2){
//             num1==num2
//         }
//         else if (num1<num2){
//             num1= num2
//         }
//     }
//     console.log(num1);
// }
// Findmax(10, 50, 20, 80, 30)



// let x = 10;
// function test() {
//     let x = 20;
//     if (true) {
//         let x = 30;
//         console.log(x);
//     }
//     console.log(x);
// }
// test();
// console.log(x);



// var x = 10;
// function test() {
//     var x = 20;
//     if (true) {
//         var x = 30;
//         console.log(x);
//     }
//     console.log(x);
// }
// test();
// console.log(x);


// // Second Highest
// function findSecondLargest(arr) {
//     // Handle edge case where array has fewer than 2 elements
//     if (arr.length < 2) return null; 

//     let largest = -Infinity;
//     let secondLargest = -Infinity;

//     for (let i = 0; i < arr.length; i++) {
//         let current = arr[i];

//         if (current > largest) {
//             // The old largest becomes the second largest
//             secondLargest = largest; 
//             // Update the new largest
//             largest = current; 
//         } else if (current > secondLargest && current !== largest) {
//             // If current is between largest and second largest, update second largest
//             secondLargest = current; 
//         }
//     }

//     return secondLargest;
// }

// const numbers =[1,2,3,4,5,6];
// console.log("Second Largest:", findSecondLargest(numbers)); // Output: 25


// 50 .Longest Consecutive Character Find the character that occurs consecutively for the longest time. "aaabbccccdd" // Output: c // Count: 4

// let str = "aaabbcccddd";

// let  unique_str = [... new Set(str.split(""))]

// console.log(unique_str);

// const counting = {}
// let count = 0 
// for (let index = 0; index < unique_str.length; index++) {
//     for (let i = 0; i < str.length; i++) {
//         if (unique_str[i]===str[i]){
//             count++
//         };
//     }
//     counting[unique_str[index]]===count
//     count=0;
//     // console.log(str[index]);
    
// }
// console.log(counting);

let str = "aaabbcccddd"
let unique_array = [... new Set(str.split(""))]
// let toFind = 2;
let count = 0;
const counting = {}
for (let i = 0; i < unique_array.length; i++) {
    for (let index = 0; index < str.length; index++) {
        if (str[index]===unique_array[i]){
            count++
        };
        
    }
    counting[unique_array[i]] = count
    // console.log(`${unique_array[i]} --> ${count} times`);
    count = 0
}
console.log(counting);




