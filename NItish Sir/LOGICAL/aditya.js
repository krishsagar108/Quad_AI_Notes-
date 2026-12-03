// // Q1. Take a number and check whether it is positive or negative using if. 

// let num = 5;

// if (num===0){
// 	console.log("It is zero");
// }
// else if(num>0){
// 	console.log("It is positive");
// }

// else{
// 	console.log("It is negative");
// }


// // Q2. Take a number and check whether it is even or odd.

// let num = 8
// if (num%2===0){
// 	console.log("It is even")
// }

// else{
// 	console.log("It is odd")
// }


// //Q3. Greater Number

// let num1= 5;
// let num2 = 6;

// if (num1>num2){
// 	console.log(`${num1} is greater than ${num2}`)
// }

// else{
// 	console.log(`${num2} isgreater than ${num1}`)
// }


// //Q4. Temperature Check -: Take a number and print: 

// let temp = 35;
// if (temp>30){
// 	console.log("Hot")
// }

// else{
// 	console.log("Normal")
// }


// //Q5. Same as Solution one. 

// //Q6. 
// let num = 2;

// if (num===2){
// 	console.log("Tuesday")
// }

// else if (num===1){
// 	console.log("Monday")
// }

// else if (num===3){
// 	console.log("Wednesday")
// }

// else{
// 	console.log("Be in limit)
// }



// //Q7. Ternary - Adult or Minor 

// let age = 20;

// if (age>=18){
// 	console.log("You are adult")
// }

// else{
// 	console.log("You are minor")
// }


// //Q8. Ternary - Login Status

// let isLoggedIn = true; 

// if (isLoggedIn==true){
// 	console.log("Welcome")
// }

// else{
// 	console.log("Please login")
// }


// // Q9. Nested if - Number Check:
// // Take a number: First check if the number is positive 
// // 		If positive, check whether it is even or odd. 


// let num = 6;
// if (num>0){
// 	if (num%2===0){
// 		console.log("It is Positive and even")
// 	}
// 	else{
// 		console.log("It is positive and odd")

// else{
// 	if (num%2===0){
// 		console.log("It is negative and even")
// 	}
// 	else{
// 		console.log("It is negative and odd")
// 	}




// Q11. Nested if - Sample Password Check 

// let username = "admin";
// let password = "1234";

// if (username==="admin"){
// 	if (password==1234){
// 		console.log("Login Successfully")
// 	}

// 	else{
// 		console.log("Password is Wrong")
// 	}
// }
// else{
// 	console.log("Username is wrong")
// }



// for (let index = 0; index <= 50; index++) {
// 	console.log(index);
	
	
// }


// for (let index = 0; index <=50; index +=2) {
// 	console.log(index);

// }
	
// // }
// for (let index = 0; index <=50; index++) {

// 	if (index%2===0){
// 		console.log(index);
// 	}
// }
// let num = 10;
// for (let index = 1; index <=10; index++) {
// 	console.log(`${num} X ${index} = ${num*index}`);
	
// }

// Sum of number between 1 to 100 

// let Sumtotal = 0;
// for (let index = 1; index <=100; index++) {
// 	if (index%2===0){
// 		Sumtotal = Sumtotal + index;

// 	}
// }
// console.log("Sum of Even numbers from 1 to 100:",Sumtotal);
// let Oddtotal = 0;
// for (let index = 1; index <=100; index++) {
// 	if (index%2!==0){
// 		Oddtotal = Oddtotal + index;

// 	}
// }
// console.log("Sum of Odd numbers from 1 to 100:",Oddtotal);

// let wholetotal = 0;
// for (let index = 0; index <=100; index++) {
// 	wholetotal = wholetotal+index;
	
// }
// console.log("Sum of both Even & Odd numbers from 1 to 100:",wholetotal);

// if (Sumtotal+Oddtotal==wholetotal){
// 	console.log(`${Sumtotal} + ${Oddtotal} = ${wholetotal}`);
// 	console.log("You have written the right code");
	
// }
// else{
// 	console.log("You were wrong");
	
// }

// let num = 10;
// total = (num*(num+1))/2
// console.log(total);

// let total = 0;
// let Eventotal = 0;
// let Oddtotal = 0;

// for (let index = 0; index <=100; index++) {
// 	if(index%2===0){

// 		Eventotal = Eventotal + index;
// 		console.log(Eventotal);

// 	};

// 	else if(index%2!==0){
// 		Oddtotal = Oddtotal + index;
// 		console.log(Oddtotal);

// 	};

// }



// While Loop ======================================================================================

// while (condition){
//      code
//     increment/decrement
// }

// Table Generator
// let num = 10;
// let i = 1;
// while (i<=10){
//     console.log(num*i);
//     i++;
// }

// Sum of num 1 to 10 
// let i = 1;
// let total = 0;
// while (i<=10){
//     total = total + i;
//     i++; 
// }
// console.log(total);

// Sum of Even & Odd 1 to 100
// let i = 1;
// let even_Sum = 0;
// while (i<=100){
//     // if (i%2===0){
//     //     even_Sum = even_Sum + i
//     //     i++
//     // }
// }
// console.log(even_Sum);


let n = 5;

while (n===1) {
    if (n%2==0){
        n = n/2;
    }else






