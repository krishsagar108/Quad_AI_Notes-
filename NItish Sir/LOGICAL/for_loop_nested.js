// for (let i = 1; i <=5; i++) {
//     let star =""
//     for (let index = 1; index <=5; index++) {
//         star+="*";
//     };
//     console.log(star);
// };
    
// // Increasing starts 
// debugger
// for (let i = 1; i <=5; i++) {
//     let star =""
//     for (let index = 1; index <=i; index++) {
//         star+="*";
//     };
//     console.log(star);
// };

// // Decreasing Starts 
// for (let i = 5; i >=1; i--) {
//     let star =""
//     for (let index = 1; index <=i; index++) {
//         star+="*";
//     };
//     console.log(star);
// };

// for (let i = 1; i <=5; i++) {
//     let box = ""
//     for (let index = 1; index <=5; index++) {
//         box+=index;
//     };
//     console.log(box);
// };

console.log("i  | j  | i*j |");

for (let i = 1; i<=10; i++) {
    // console.log(`This is Loop ${i}`);
    // console.log(`Index Value: ${i}`);

    for (let j = 1; j<=10; j++) {
        // console.log(`This is Loop ${i}. Lap ${j}`);   
        // console.log(`Index Value: `);
        if (j==1){
            console.log(`${i}  | ${j}  | ${i*j} |`);
        }
        else{
            console.log(`   | ${j}  | ${i*j} |`);
        }
        
    }
}


