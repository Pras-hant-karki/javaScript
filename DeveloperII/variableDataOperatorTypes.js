// 1. variable type
// const, let, var

const name= "John" // cannot reassign, cannot change
//const name= "bob" // cannot reassign (const again)
// name= "bob" cannot change value

let age=30 //cannot reassign, can change
// let age=20 //cannot reassign
// age=31 //can change value

var city= "Kathmandu" // can reassign, can change
var city= "Pokhara" // can reassign
city= "Biratnagar" // can change

// Debug print
console.log(name)
console.log("Age is", age)
console.log(city, "location")

console.log(subject) //subject can be used before declaration due to hoisting
// Variable type & scope
if(true){
    const time = "11:00" //scope based
    let marks= 10  // scope based
    var subject = "Math"  //function based/non scope

    console.log(time)
    console.log(marks)
    console.log(subject)
}

//console.log(time) //not defined in this scope
//console.log(marks) //not defined in this scope
console.log(subject) //Subject is defined


//2. Data types
const num= 10; // ; closing or non closing is optional in JS
//number
let firstName= "Alice" //string
let active= true //boolean
let middleName= null  // null (intentional empty)
let lastName  // undefined (not assigned yet)
let bigNumber = 100000123n  //if number is bigger than 2^31 use bigint
let symbol1= symbol("id") // symbol - unique identifier
let symbol2= symbol("id") // symbol is not equal to symbol2

Debug datatype
console.log(typeof num)
console.log(typeof firstName)
console.log(typeof active)
console.log(typeof middleName)
console.log(typeof lastName)
console.log(typeof bigNumber)
console.log(typeof symbol1)
console.log(symbol1 === symbol2)  //false because both are unique


// Operators (=)
let num1= 20 //single= assignment operator
let num2= 10 == "10" // double == comparison operator (number with string, is datatype same ?)
let num3= 10 === "10" // triple === strict comparison operator (gives no fuck about 
// datatype, if value same hogaya BC)
console.log(num1, num2, num3)


// Arithmetic operator
let add= 10+1
let sub= 10-1
let mul= 10*1
let div= 10/2
let mod= 10%2
let exp= 2 ** 31 // 2^31
console.log(add, sub, mul, div, mod, exp)

//increment & decrement
let count=0
count++ //increment by 1
console.log(count)
count-- //decrement by 1
console.log(count)


//Assignment operator
let a=10
a+=5 // a=a+5
//arithmetic operator before "="


//comparison operator
console.log(10>5) //greater than
console.log(10<5) //less than
console.log(10>=5) //greater than or equal to
console.log(10<=) //less than or equal to
console.log(10!=5) //not equal to

console.log(10!=="10") // strict not equal to
console.log(true && false) //logical AND
console.log(true||false) //logical OR
console.log(!true) // logical NOT


//nullable coalescing operator (??)
let username
let displayName = username ?? "Guest" //if null or undefined, use "Guest"
console.log(displayName)


// if else, switch ternary
if(true){
    console.log("True statement")
}
if(false){
    console.log("false statement")
}
else if(1==1){
    console.log("else if statement")
}
else{
    console.log("else statement")
}

let day=3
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
        console.log("Other day")
}
// Ternary operator
let stat= (age>=18) ? "Adult":"Minor"
console.log(stat)

//Loops
// for loop
for(let i=0; i<5; i++){
    console.log("For loop iteration:",i)
}

//while loop
let j=0
while(j<5){
    console.log("while loop iteration:", j)
    j++
}

//do while loop
do{
    console.log("Do while loop")
}while(false)



