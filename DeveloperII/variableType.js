//Variables Type: const, let, var

const name= "Simon" //Connot reassign, Cannot change
 
let age= 23 //Cannot ressign, can change
// let age =19  // Cannot reassign//class and object OOP

class Person{

    static species="Human"
    


    constructor(name,age){
        this.name = name
        this.age = age

    }
    set setName(newName){
        this.name=newName
    }
    get getName(){
        return this.name
    }
    greet(){
        console.log(`Hello, my name is ${this.name} an I am ${this.age} years old.`)
    }


}
const person1=new Person("Hari",30)
person1.greet()

class Student extends Person{
    constructor(name,age,studentId){
        super(name,age)
        this.studentId=studentId
    }
    study(){
        console.log(`${this.name} is studying`)
    }
}

const student1=new Student("Ram",21,"123")
student1.study()
age= 30 // Can change

var city= "KTM" // Can reassign, Can Change
var city = "BKT"//Can reassign
city="LTP" //Can change

//Print
console.log(name)
console.log(subject) // subject can be used before declaration due to hoisting

// variable type and scope 
if(true){
    const time = "10:00 PM" // socpe based
    let marks =10 // scope based 
    var subject= "Math" // function based
    
    console.log(time)
    console.log(marks)
    console.log(subject)
}
//console.log(time) // not defined in this scope
//console.log(marks) // not defined in this scope
// console.log(subject) // defined

// Data Types: Primitive and Non-Primitive

// Primitive Data Types
const num= 10 // : closing or non closing is optional in JS
//number
let firstName= "Simon" //string
let isStudent= true //boolean
let lastName= null //null (intentinal empty value)
let middleName= undefined //undefined
let id //undefined  
let bigNumber=  100000000123n // bigint- if number is bigger than 2^31 use bigint
let symbol1= Symbol("id") //symbol - unique identifier
let symbol2= Symbol("id") //symbol - unique identifier nad symbol1 and symbol2 are different
console.log(symbol1===symbol2) // false

// debug data types
console.log(typeof num) //number
console.log(typeof firstName) //string
console.log(typeof isStudent) //boolean
console.log(typeof lastName) //object (this is a bug in JS)
console.log(typeof middleName) //undefined
console.log(typeof id) //undefined
console.log(typeof bigNumber) //bigint
console.log(typeof symbol1) //symbol
console.log(symbol1===symbol2) // false because both are unique

// Operators (=)
let num1 = 20 // assignment operator
let num2 =10 == "10"// double == comparsion operators
let num3 =10 === "10" // triple === strict comparsion operators

console.log(num1, num2) // true

// arthemetic operators (+, -, *, /, %)
let add= num1 + num //30
let sub= num1 - num //10
let mul= num1 * num //200
let div= num1 / num //2
let mod= num1 % num //0

console.log(add, sub, mul, div, mod)

// Increment and Decrement Operators (++, --)
let count = 0
count++ //1
count-- //0
console.log(count)/
console.log(10>5) //true
console.log(10<5) //false
console.log(10>=10) //true
console.log(10<=5) //false
console.log(10!=5) //true
console.log(10!== "10") //true

//logical operators (&&, ||, !)
let isAdult= true
let hasID= false

console.log(isAdult && hasID) //false
console.log(isAdult || hasID) //true
console.log(!isAdult) //false

//Nullable Coalescing Operator (??)
let username
let displayName= username ?? "Guest"// if null or undefined use "Guest" 
console.log(displayName) //Guest

let citizen_id 
let userID = citizen_id ?? "must have citizen id" // use citizen_id
// if, else, switch ternary
if(true){
    console.log("This is true")
}
if(false){
    console.log("This is false")
}
else if(1==1){
    console.log("This is else if")

}else{
    console.log("This is else")
}

let day= 3
switch(day){
    case 1:
        console.log("Monday")
        break
    case 2:
        console.log("Tuesday")
        break
    case 3:
        console.log("Wednesday")
        break
    default:
        console.log("Invalid day")
}

// Ternary operator 
let start = (age>=18) ? "You can vote" : "You cannot vote"
console.log(start)


//loops
// for loop 
for (let i=0; i<5; i++){
    console.log("For Loop iteration: " + i)
}

for (let i=0; i<=10; i++){
    console.log("for loop iteration: " + i)
}

// while loop
let j=0
while(j<5){
    console.log("While Loop iteration: " + j)
    j++
}

// do while loop
let k=0
do{
    console.log("Do While Loop iteration: " + k)
    k++
}while(k<5)

// break and continue
for(let m=0; m<10; m++){
    if(m===5){
        break // exit loop
    }
    console.log("Break Loop iteration: " + m)
}

for(let n=0; n<10; n++){
    if(n===5){
        continue // skip iteration
    }
    console.log("Continue Loop iteration: " + n)
}

// http reqwuest code using fetch API
for (let i=1; i<=5;i++){
    console.log("fetching data for user id ")

}

// DOM Manipalition
document.body.style.backgroundColor = "lightblue"