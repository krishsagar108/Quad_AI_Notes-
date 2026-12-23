// Promises
//  1. Resolve - Sucess
//  2. Reject  - Failure
//  3. Pending Stage -

// A JavaScript Promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
// Think of it like a receipt or an "IOU": when you request data from an API or read a file, JavaScript gives you a Promise immediately so your app doesn't freeze while waiting for the slow task to finish. Later, that Promise will deliver either the data you asked for or an error.

// The Three States of a Promise

// A Promise is always in one of three states:
// • Pending. The initial state; the asynchronous operation is still running in the background.
// • Fulfilled (Resolved). The operation finished successfully, and the Promise now holds the resulting value.
// • Rejected. The operation failed, and the Promise holds the error reason

// let promise = new Promise((resolve,reject)) => {
//     setTimeout(()=>{
//         console.log("Task Completed");

//     },5000)
// }

// console.log(promise);
// let promise = new Promise((resolve, reject) => {

//     setTimeout(()=>{
//         console.log("Task Completed");

//     },5000)
// });

// let promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Task Completed");
//     }, 2000);
// });

// console.log(promise); // Immediately logs: Promise { <pending> }

// promise.then((a)=>{              // When Succes 
//     console.log(a);
    
// }).catch(err=>{
//     console.log(err);
    
// })

// console.log(promise);





// let pro = new Promise((resolve,reject)=>{
//     console.log('Promise Created');
//     setTimeout(()=>{
//         resolve('Promise Fulfiiled')
//     },5000)
// });

// pro.then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
    
// })
// let pro = new Promise((resolve,reject)=>{
//     console.log('Promise Created');
//     let num = Math.random()
//     setTimeout(()=>{
//         reject('Promise Rejected')
//     },5000)
// });

// pro.then((data)=>{
//     console.log(data);
// }).catch((err)=>{
//     console.log(err);
    
// })



// console.log(a);

let pro = new Promise((res,rej)=>{
    
    let a = Math.floor(Math.random()*10);
    console.log('Promise Created');
    console.log(a);
    
    setTimeout(()=>{

        if (a>5){
            res("Data Fetched")
        }
        else{
            rej("Data Fetch error")
        }
    },3000)

})

pro.then((data)=>{
    console.log(data);
    
}).catch((err)=>{
    console.log(err);
    
})


// let pro = new Promise((res,rej)=>{
//     console.log('Promise Created');

//     let isuserLoggedIn = true; 
//     setTimeout(()=>{
//         if (isuserLoggedIn){
//             res("user Logged in");
//         }
//         else{
//             rej("Something went wrong")
//         }
//     },3000)
    
// })

// pro.then((data)=>{
//     console.log(data);
    
// }).catch((err)=>{
//     console.log(err);
    
// })