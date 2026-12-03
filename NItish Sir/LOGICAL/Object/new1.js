// Object - It is a collection of key values. 


let obj = {
    name:"Quad",
    city:"Patna",
    Quality:{
        Expected:"Good",
        Reality:"You Know"
    },
    Nature:"Dual",
    Campus:["Patna","Banglore","Manglore"]
}
// console.log(obj.Quality.Expected);
// console.log(Object.keys(obj.Qualities));

let arr_obj = [
    {
        Naam:"Piyush",
        Age:"20",
        
    },
    {
        Naam:"Saurabh",
        Age:"42",

    },
    {
        greet:function(){
            console.log("Hello");
            return ("Hello")
        }
    }

]

// for(let key in obj){
//     console.log(`${key}: ${obj[key]}`);
//     ;
    
// }


// console.log(arr_obj[2].greet());
// arr_obj[2].greet()
// console.log(obj);

for (let key in obj) { // . method is used for static properties 
    console.log(obj.key); 
    
    
}
for (let key in obj) { // [] is used for Dynamic 
    console.log(obj[key]); 
    
    
}