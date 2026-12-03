// What is Function?
// It is reusable piece of code that performs a specific task. 

// function sum(a,b){
//     return a+b
// }


// console.log(sum(5,10));

// function table_generator(num){
//     for (let index = 1; index <= 10; index++) {
//         console.log(`${num} X ${index} = ${num*index}`);
//     }
// }

// table_generator(17);



// function add(a,b,c,d,e,f){
//     // let res =  a+b+c+d+e+f
//     // return res
//     return  a+b+c+d+e+f
// }

// // console.log(add(1,2,3,4,5,6));
// // let  add_1 = add(1,2,3,4,5,6);
// console.log(add(1,2,3,4,5,6));

// Difference between console.log & return 
// Return does not stores it we could not reuse the value 

// function expense(a,b,c,d){
//     return a+b+c+d
// }

// function totalexp(exp1,exp2){
//     return exp1+exp2
// }

// let kharcha1 = expense(1000,2000,3000,4000)
// console.log(kharcha1);

// let kharcha2 = expense(10,20,30,40)
// console.log(kharcha2);

// console.log(totalexp(kharcha1,kharcha2));

// function expense(a,b,c,d){
//     console.log(a+b+c+d)
// }

// function totalexp(exp1,exp2){
//     console.log(exp1+exp2)
// }

// let kharcha_january = expense(1000,2000,3000,4000)
// let kharcha_march = expense(10,20,30,40)

// console.log(totalexp(kharcha_january,kharcha_march));


// function remainder(a,b=9){
//     return a%b
// }
// console.log(remainder(10));



// function greet(naam,message="Hello"){
//     // console.log(`${message} ${naam}`);
//     console.log(message,naam);
    
// }
// greet("Krish","Good Morning")
// greet("Krish")

// function add(a,b){
//     return a+b
// }

// // Arguments 

// function totalsum(){
//     total = 0
//     for (let index = 0; index < arguments.length; index++) {
//         total= total+ arguments[index]
//     }
//     console.log(total);
// }
// totalsum(10,20,50,50,60)
// totalsum(1,2,5)
// totalsum(100,20,50)

// function totalproduct(){
//     total = 1
//     for (let index = 0; index < arguments.length; index++) {
//         total= total* arguments[index]
//     }
//     console.log(total);
// }

// totalproduct(1,2,3,4,5,6)



// let arr1 = [1,2,3]
// let arr2 = [42,2,23,32]

// let arr_3 = [...arr1,...arr2]
// console.log(arr_3);
// console.log(arr1.concat(arr2));

function restArg(...arg){
    total = 0
    for (let index = 0; index < arguments.length; index++) {
        total= total+ arguments[index]
    }
    console.log(total);     
    
}
restArg(10,20,40,50)
restArg(10,20,40,50,40)
restArg(10,20,40,50,40,50)

// Types of Function
// 1. Pure - (which give same input for  same output) / Always return same output for same input. 
// 2. Impure - same input but gives different outputs


// function random_multiply(num){
//     randomValue = (Math.floor(Math.random()*Math.floor(Math.random()*70)))
//     console.log(num*randomValue);
    
// }
// // let x = 
// // console.log(x);

// random_multiply(5);
// random_multiply(5);
// random_multiply(5);
// random_multiply(5);

// function random_multiply(num){
//     randomValue = (Math.floor(Math.random()*Math.floor(Math.random()*70)))
//     console.log(num*randomValue);
    
// }
// // let x = 
// // console.log(x);

// random_multiply(5);
// random_multiply(5);
// random_multiply(5);
// random_multiply(5);


// let count = 0;

// function increment(){
//     count++
//     return count
// }

// console.log(increment());