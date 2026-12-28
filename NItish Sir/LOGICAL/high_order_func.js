// Function which accept another function in paramenter 
// that accepts callback as an argument. 

// let arr = [1,2,3,4,5,6,7]
// arr.forEach((num)=>{console.log(num);})
// arr.forEach((num,i)=>{console.log(i,num);
// })

// For each never  give returns 




// arr.forEach((num)=>{
//     if(num>4){
//         console.log(num);
        
//     }
// })


// let element_greater_than_4 = arr.filter((num)=>{
//     return num>4
// })


// let element_greater_than_3 = arr.filter((num)=> num>3)
// console.log(element_greater_than_3);


// let element_div_3 = arr.filter((num)=>num%3===0)
// console.log(element_div_3);


let arr = [1,2,3,4,5,6]
let initial = 10 
// let sum = arr.reduce((acc,currentVal)=>acc+=currentVal,initial)


// console.log(sum);
// console.log(arr);

// console.log("Accumulator  Current Value");

// let mul = arr.reduce((acc,currentVal)=>{
//     console.log(`${acc}               ${currentVal}`);
//     return acc *currentVal
// },initial)
// console.log(mul);



// Method	                What it does	                                                          Example
// .map()	             Transforms every item and returns a new array.	                          [1, 2, 3].map(n => n * 2) → [2, 4, 6]
// .filter()	        Keeps items that pass a condition and returns a new array.	          [1, 2, 3, 4].filter(n => n % 2 === 0) → [2, 4]
// .reduce()	       Combines all items into a single value.	                              [1, 2, 3].reduce((sum, n) => sum + n, 0) → 6
// .forEach()	       Runs a function once for each item (returns undefined).	              ['a', 'b'].forEach(char => console.log(char))


// .map - T








async function getData(){
    let response = await fetch('https://jsonplaceholder.typicode.com/users')
    let result = await response.json()
    // console.log(result);
    let dataSet = result.map((ob)=>ob.name==='Leanne Graham')
    let dataOne = result.find((ob)=>ob.name==='Leanne Graham')

    console.log(dataSet);
    console.log(dataOne);
    
    
}
getData()



let sum = (a,b)=>{
    return a+b
}

let sum_dusura = (a,b)=>a+b
