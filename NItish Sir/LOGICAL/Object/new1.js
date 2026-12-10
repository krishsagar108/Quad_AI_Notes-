// // Object - It is a collection of key values. 


// // let obj = {
// //     name:"Quad",
// //     city:"Patna",
// //     Quality:{
// //         Expected:"Good",
// //         Reality:"You Know"
// //     },
// //     Nature:"Dual",
// //     Campus:["Patna","Banglore","Manglore"]
// // }
// // // console.log(obj.Quality.Expected);
// // // console.log(Object.keys(obj.Qualities));

// // let arr_obj = [
// //     {
// //         Naam:"Piyush",
// //         Age:"20",
        
// //     },
// //     {
// //         Naam:"Saurabh",
// //         Age:"42",

// //     },
// //     {
// //         greet:function(){
// //             console.log("Hello");
// //             return ("Hello")
// //         }
// //     }

// // ]

// // // for(let key in obj){
// // //     console.log(`${key}: ${obj[key]}`);
// // //     ;
    
// // // }


// // // console.log(arr_obj[2].greet());
// // // arr_obj[2].greet()
// // // console.log(obj);

// // for (let key in obj) { // . method is used for static properties 
// //     console.log(obj.key); 
    
    
// // }
// // for (let key in obj) { // [] is used for Dynamic 
// //     console.log(obj[key]); 
    
    
// // }


// let sahil = {
//     name:"Quad",
//     City:"Patna"
// }

// // console.log(sahil.name);
// // console.log(sahil.City);

// sahil.age = "24"

// // sahil.City = "Delhi"


// // for (let key in sahil){
// //     console.log(key in sahil); // Checks if the key is presesnt or not 
// //     console.log(sahil.hasOwnProperty(key));  // Checks if the key is presesnt or not
    
// //     console.log(key,":",sahil[key]);    
// //     // delete sahil[key] // Delete any Key
// // };

// //           We can change and use the new key 
// //              ^
// //              |
// let {name:Sahil_Ka_Naam,City,age} = sahil // Object Destructure 

// console.log(Sahil_Ka_Naam);
// console.log(City);
// console.log(age);


// let obj 



















// // function object_Methods(obj)




// // // Creating a class
// // class Student {
// //     constructor(name, age) {
// //         this.name = name;
// //         this.age = age;
// //     }

// //     displayInfo() {
// //         console.log("Name:", this.name);
// //         console.log("Age:", this.age);
// //     }
// // }

// // // Creating an object
// // const student1 = new Student("Rahul", 20);

// // // Calling method
// // student1.displayInfo();



// // class object_Methods{
// //     constructor()
// // }



// console.log(obj);


// let obj_copy = obj
// obj_copy.name="Krsna"
// console.log(obj_copy);
// console.log(`Real Obj changed its name as we had referenced only--> ${obj}`);



// const obj_real_copy = structuredClone(obj);
// obj_real_copy.name="Servant"
// console.log(obj_real_copy);
// console.log(obj_copy);
// console.log(obj);

// const clone = { ...obj };  
// console.log(clone);

// const clone2 = Object.assign({}, obj);
// console.log(clone2);

// Object.freeze(obj).  // It Make Object Immutable 
// obj.name = "Badal"

// Object.seal(obj).  // It Make Object Immutable 
// obj.name = "Badal"
// console.log(obj);

// console.log(obj);
// Object.seal(obj)

// console.log(obj);

// Object.freeze(obj) // In Freeze - No modification No adding new property 
// obj.Pincode = 800024
// console.log(obj);

// Object.seal(obj)  // In Seal - It allows modification but No Adding property. 
// obj.name = "Krish"
// console.log(obj);

let obj = {
    name:"Real_obj",
    address: {
        Branch1:"Patna",
        Branch2:"Banglore"
    }
}

let obj_copy = {... obj}
obj_copy.address.Branch1 = "Champaran"
// console.log(` I am Name from obj_copy ---> ${obj_copy}`);
// console.log(` I am Name from obj ---> ${obj}`);
// console.log(obj);
console.log(obj);
console.log(obj_copy);

// console.log(obj)


// console.log(obj);
