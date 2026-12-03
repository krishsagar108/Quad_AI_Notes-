// // debugger
// // A callback function is a function passed as an argument to another function, and it is called (or executed) later inside that function

// function calculate(a,b,func1,func2,func3){
//     oprns1 = func1(a,b)
//     oprns2 = func2(a,b)
//     oprns3 = func3(a,b)
//     // await func3(a)

//     return (`Result of Operation 1--> ${oprns1}      Result of Operation 2 --> ${oprns2}     Result of Operation 3 --> ${oprns3}`)
// }

// function add(a,b){
//     return a+b
// }

// function multiply(a,b){
//     return a*b
// }

// function sub(a,b){
//     return a-b
// }

// console.log(calculate(1,2,add,multiply,sub));


// // function tin_sec_ruk(){
// //     setTimeout((a)=>{
// //         console.log(a);
        
// //     },3000)
// // }



// function add(a,b,callback){
//     let res = a+b 
//     callback(res)
// }

// add(10,20,(function(res){
//     console.log(res);
// }))

// // const add = function(a, b) {
// //     return a + b;
// // };


// // console.log("Hello");

// // async function wait_karayega (){
// //     setTimeout(() => {
// //     console.log("This runs after 2 seconds");
// // }, 2000);
// // }

// // await wait_karayega()
// // console.log("Hello");


// What is High Order Function 
//  ---> Function in which we use callbacks  or it returns a function is called as High Order Function. 



function outer(){
    return function greet(Name){
        return "hello " + Name    
    }
}

// let func = test()
// console.log(func("Varldd"));

let outer_return_func = outer() // Stores which returns from the outer function 
console.log(outer_return_func); // prints the returned function : greet
let return_from_outer = outer_return_func("B row") // stores which returned from the greet function 
console.log(return_from_outer); 





