//Function
function greet(name){
    console.log(name)
}
greet("Hari")  //hari goes as a name


function addition(x,y){
    return x+y
}
let sum=addition(5,10)
console.log(sum)


//Arrow function
const multiply = (x,y)=>x*y  //automatic return

const divide=(x,y)=>{    //no automatic return
    return x/y
}

const res1 = multiply(10,5)
console.log(res1)

const res2 = divide(10,2)
console.log(res2)

//practice
function average1(x,y,z){
    let avg = (x+y+z)/3
    return avg
}   //function with "function" keyword

const average2 = (x,y,z)=>(x+y+z)/3   //function using arrow function without scope

const average3=(x,y,z)=>{    
    let avg = (x+y+z)/3
    return avg
}   //function using arrow function with scope


//Callbacks
const callback1 = (x,y,func)=>{
    console.log(x,y)
    //let result=func(x,y)
    let result=func(20,30) //acceptable but no 3 value cos we have 2 parameters
    console.log("Result:", result)
    return result
}
const func1 = (x,y)=>x+y
let result= callback1(5,10,func1)
//function that takes function as parameter
console.log(result)

let res4=callback1(20,5,(x,y)=>x-y)
console.log(res4)

let res5=callback1(20,30,(x,y)=>{
    return x*y
})

function divide2(x,y){
    return x/y
}

callback1(100, 20, divide2)


//practice
const userStatus = (username,func)=>{
    const status= func(username)
    return status
}
function isAdmin(username){
    return username === "admin"
}
const isGuest = (username)=>username==="guest"

const status1=userStatus("admin",isAdmin)
const status2=userStatus("guest",isAdmin)
const status3=userStatus("guest",isGuest)
console.log(status1, status2, status3)


//Closures
function outerFunction(outerVariable){
    console.log("Outer Function Variable:",outerVariable)
    return function innerFunction(innerVariable){
        console.log("Outer Variable:", outerVariable)
        console.log("Inner Variable:", innerVariable)
    }
}
// A function returning another function that preserves the outer function variable
const newFunction= outerFunction("outside")
newFunction("inside")

//practice
const studentRecord=(name, age)=>{
    const addMarks=(science, math, english)=>{
        const average = (science+math+english)/3
        console.log(name, age, average)
    }
    return addMarks
}
const student1=studentRecord("Hari",22)
student1(90,80,70)
const student2=studentRecord("Mellesa",21)
student1(90,80,90)
