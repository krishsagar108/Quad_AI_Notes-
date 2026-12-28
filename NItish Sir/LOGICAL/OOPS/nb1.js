// Why OOPS
// 


// function Person(name,city,course){
//     this.name = name,
//     this.city =city
//     this.course = course
//     this.getName = function(){
//         // console.log(this.name);
//         return this.name;
//     }
// }


// let p1 = new Person("Piyush","Patna","Btech")
// console.log(p1.getName());
// let p2 = new Person("Adarsh","Patna","Btech")
// console.log(p2.getName());
// let p3 = new Person("Saurabh","Patna","Btech")
// console.log(p3.getName());

// p1 = Object
// instance = is that object which created 

// new - when we use new keyword - its creates a new empty object. 
// It envokes the contructer and inject the value given 


class Person{
    constructor(name,city,course){
        this.name = name
        this.city = city
        this.course = course
    }
    getName(){
        return this.name;
    }
}

let p1 = new Person("Piyush","Patna","Btech")
console.log(p1.getName());
let p2 = new Person("Adarsh","Patna","Btech")
console.log(p2.getName());
let p3 = new Person("Saurabh","Patna","Btech")
console.log(p3.getName());