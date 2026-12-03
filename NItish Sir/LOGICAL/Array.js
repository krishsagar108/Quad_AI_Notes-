// let arr = [1,2,3,4,5,6];

// // console.log(arr[0]);
// // console.log(arr[1]);
// // console.log(arr[2]);
// // console.log(arr[3]);
// // console.log(arr[4]);
// // console.log(arr[5]);


// console.log("Index  Value");
// for (let index = 0; index <arr.length; index++) {
//     console.log("  ",index,"-->",arr[index]);
    
    
// }

// console.log(arr.length);



// let arr = [1,2,3,4,5,6,7,8,9]
// // console.log(arr);

// // arr[2] = 4
// // console.log(arr);

// console.log(arr[arr.length-1]);

// arr_String = arr.toString()
// console.log(arr_String);


let arr = [5,10,15,16,17]

let total = 0;
for (let index = arr.length-1; index >= 0; index--) {
    // console.log(`${index} --> ${arr[index]}`);
    console.log(arr[index]);
    total = total + arr[index];
}
console.log("Total sum of array: ",total);


let arr_1 = ["Mango","Orange","Cherry","Banana","Apple"]

for (let index = 0; index < arr_1.length; index++) {
        console.log(`${index} --> ${arr_1[index]}`);
}




