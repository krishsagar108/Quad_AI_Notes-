// // // let myname="Khusi";
// // // console.log(typeof myname);
// // // let number=7;
// // // console.log(typeof number);

// // let isLoggedIn=true;
// // console.log(typeof isLoggedIn);
// // let a = null;
// // console.log(typeof a);
// // let b = undefined;
// // console.log(typeof b);
// Q
// // let i_am_eligible_to_drive = true;
// // console.log(typeof i_am_eligible_to_drive);

// // let i_am_drunk = false;
// // console.log(typeof i_am_drunk);

// // let x = '';
// // console.log(typeof x);

// // let y;
// // console.log(typeof y);
// // y = 20;
// // console.log(typeof y);

// // let number = BigInt(Number.MAX_SAFE_INTEGER);
// // console.log(typeof number);
// // console.log(number+1n);
// // let himanshu = 34n;
// // console.log(typeof himanshu);
// // console.log(number+3n);

// // let id = Symbol(1);
// // console.log(id);
// // let id_1 = Symbol(1);
// // console.log(id_1);

// // console.log(id==id);
// // console.log(id==id_1);

// // let num = "5";
// // let num_string = "5";

// // console.log(num==num_string);
// // console.log(num===num_string);

// let piyush_rank = "1";

// let krish_rank = null;

// console.log(piyush_rank);
// console.log(typeof krish_rank);

// // let piyush_rank_string = "1";

// let himanshi = null;
// console.log(typeof himanshi);

// let o = {
//     "name": "Krsna",
//     "occupation": "God"
// }
// console.log(o);
// o.consort = "Srimati Radharani";
// console.log(o);
// o.isbeautyful = false;
// console.log(o);

// let age = 89;

// if (age > 18) {
//   console.log("You can drive");
// } else {
//   console.log("You cannot drive");
// }


// a = 6;
// b = 8;
// let c =  a>b?  (a-b):(b-a);
// console.log(c);



// translates to:
// if (a>b){
//   let c = a-b;
// }
// else{
//   let c = a-b;
// }



// Loops
array = [1,2,3,4,5,6]
// For Loop
// Syntax
// for (initialization; condition; increment) {
//     // code
// }

// for (let i = 0; i < array.length; i++) {
//     const element = array[i];
//     console.log(element);
    
// }

// for (let z = 5; z > -1; z--) {
//     const element = array[z];
//     console.log(`position is ${z} and value is ${element}`);
    
// }

// While Loop
// let i = 5

// while (i<=100) {
//     console.log(i);
//     i +=5;
// }
// Table Generator
// num = 5;
// itr = 10;
// for (let i = 1; i<=itr; i++) {
//     console.log(`${num} X ${i} = ${num*i}`);
// }


// for..... in - It mainly used for  objects 

// let student = {
//     name: "Krish",
//     age: 20,
//     course: "Computer science"
// };


// for (let key in student){
//     console.log(`${key} = ${student[key]}`);
    
// }


let numbers = [10, 20, 30, 40];

// numbers.forEach(function(number) {
//     console.log(number);
// });

numbers.forEach((number,index) => {
    console.log(number,index);
});

numbers.forEach(number => console.log(number));