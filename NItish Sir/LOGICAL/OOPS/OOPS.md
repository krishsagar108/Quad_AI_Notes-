# OOPS - Object Oriented Programming Style

## Why OOPS
- Previously we use object literal method for making Objects 

```javascript
let stud_1 = {
    name:"Harry",
    city:"Patna",
    course: "Contruction",
    getName:function(){
        console.log(this.name)
    }
}
let stud_2 = {
    name:"Mukunda",
    city:"Ranchi",
    course: "Contruction",
    getDetails:function(){
        console.log(this.name)
        console.log(this.city)
        console.log(this.course)
    }
}
```
### Problem
- What IF we have 1000s of this student
- We would have almost same structure.
- For each student we have to write so much code. 

Solution 1:

```Javascript 
function Person(name,city,course){
    this.name = name,
    this.city =city
    this.course = course
    this.getName = function(){
        // console.log(this.name);
        return this.name;
    }
}


let p1 = new Person("Piyush","Patna","Btech")
console.log(p1.getName());
let p2 = new Person("Adarsh","Patna","Btech")
console.log(p2.getName());
let p3 = new Person("Saurabh","Patna","Btech")
console.log(p3.getName());
```



After ES6  - We use class 

```javascript 
class Person{
    constructor(name,city,course){   // Runs everytime one instance is created
        this.name = name
        this.city = city
        this.course = course
    }
    getName(){ // Getter Function 
        return this.name;
    }
}

let p1 = new Person("Piyush","Patna","Btech")
console.log(p1.getName());
let p2 = new Person("Adarsh","Patna","Btech")
console.log(p2.getName());
let p3 = new Person("Saurabh","Patna","Btech")
console.log(p3.getName());
```