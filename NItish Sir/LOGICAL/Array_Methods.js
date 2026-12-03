// // let array = [1,2,3,4,5]


// // array.push(6) // adds element at the end of array 
// // console.log(array); 

// // // let evenArr = []
// // // for (let index = 0; index < array.length; index++) {
// // //     if (array[index]%2===1){
// // //         evenArr.push(array[index])
// // //     }  
// // // }
// // // console.log(evenArr);

// // array.unshift(108) //  adds element at the very first of the array. 
// // console.log(array);

// // array.pop();
// // console.log(array); // Remove the last element 

// // array.shift(); // Remove element from start
// // console.log(array);

// // console.log(array.indexOf(109)); // Tells the index of element  & if the element is not present then it will return - 1. 

// // console.log(array.join("")) // Joins the element of array with delimiter
// // console.log(array.join(" --> "))
// // console.log(array);



// // let fruits = ["Apple","Banana","Mango"]
// // for (let fruit of fruits){
// //     console.log(fruit);
    
// // }

// // console.log(typeof(array.toString()));
// // console.log(array.slice(1,3)); // Returns portion (non - destructive)
// // console.log(array.splice(0,2,108,109)); // array.splice(starting_index,how many items to move,item1, item2, ..)
// // console.log(array);


// // let a = [1,2,3,4,5]
// // let b = [6,7,8,9,10]

// // console.log(a.concat(b));
// // console.log(a.reverse());




// // let fruits = ["Apple","Banana","Orange","Mango","Grapes"]

// // // fruits.slice(1,3)
// // // console.log(fruits.slice(1,3));
// // // console.log(fruits);

// // // fruits.splice(3,2)
// // console.log(fruits.splice(3,2,"Pumpkin","Kaduu"));
// // console.log(fruits);

  
// // fruits.sort()
// // console.log(fruits);

// // let scores =[1,2,4,36,45,17,20];

// // // Ascending (Smallest to Largest)
// // scores.sort((a, b) => a - b);
// // console.log(scores); // [2, 5, 10, 80]

// // // Descending (Largest to Smallest)
// // scores.sort((a, b) => b - a);
// // console.log(scores); // [80, 10, 5, 2]


// // console.log(scores.sort());

// const dayNumber = 3;
// let dayName;

// switch (dayNumber) {
//   case 1:
//     dayName = "Monday";
//     break;
//   case 2:
//     dayName = "Tuesday";
//     break;
//   case 3:
//     dayName = "Wednesday"; // Matches!
//     break;
//   default:
//     dayName = "Unknown Day";
// }

// console.log(dayName); // Output: Wednesday
// let eligibilty;

// const age = 85;
// switch (age){
//     case age>=18:
//         eligibilty =  "You are Major"
//         break;

//     case age<18:
//         eligibilty = "You are minor"
//         break;

//     default:
//         eligibilty = "Error"

// }
// console.log();


// for (let index = 1; index <=10; index++) {
//     console.log(`Loop: ${index}`);
//     for (let j = 1; j <=10; j++) {
//         console.log(j);
//     }
    
// }


// let arr1 = [1,2,3,4,5,6]
// let arr2 = [2,4,6,8,10]

// let arr3 = arr1.concat(arr2)
// console.log(arr3);

// console.log(arr1.join(""));
// console.log(arr1.join(" + 1 = "));
// console.log(arr1.join("-"));

// let aaarey = [10,11,8,9,4,17,16]
// // console.log(aaarey.sort());

// arr_1 = aaarey.sort((a,b)=> a-b)
// console.log(arr_1);


// arr_decending = aaarey.sort((a,b)=> b-a)
// console.log(arr_decending);

let array = [4,5,12,14,16]
// console.log(array.splice(1,3,108,109)); // array.splice(starting_index,how many items to move,item1, item2, ..)
console.log(array);
console.log(typeof(array.toString())); 
console.log(array.reverse()); // This reverse the array 



