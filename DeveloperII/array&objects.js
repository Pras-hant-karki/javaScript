// Array & object
const arr = [1, 2, 3, 4, 5]
const arr2 = [true, undefined, "hello", 10, 200.22, null]
// data types are not restricted in JS array
const arr3 = [...arr, 10] //[arr, 10], [{1,2,3,4,5},10]  [1,2,3,4,5,10]
// spread operator to copy elements from one array to another
const arr4 = [...arr, ...arr2] //[arr,arr2] [{1,2,3,4,5}, {true, undefined, "hello", 10, 200.22, null}]
// spread operator to merge two arrays
console.log(arr4)
console.log(arr[0]) // accessing first element 
console.log(arr.at[0])
console.log(arr.length)//size
arr.push(6)//add a element at end of array
console.log(arr)
arr.pop()//remove last element ->6
console.log(arr)
arr.unshift(10)//add in front
arr.shift()//remove from front
console.log(arr)


// Iterate an array
for(let i=0; i<arr.length; i++){
    console.log('Index${i}:',arr[i])
}
for(const index in arr){
    console.log("Index:", index)
} //loop with index
for (const element of arr){
    console.log("Element:", element)
} //loop with element


// Objects
const person = {
    name: "Hari",
    age: 30, 
    "isAdmin": false,
    hobbies: ["reading", "gaving", "coding"]
    address: {
        street: "Mahakavi marga",
        city: "Kathmandu",
        zip: "44600"
    }
}
console.log(person)
console.log(person.age)
console.log(person["age"])
console.log(person.isAdmin)
console.log(person.hobbies[0])
// null check
console.log(person.salary) //undefined
// console.log(person.salary.money) //error
console.log(person.salary?.money) //undefined

console.log(person.address?.country ?? "Nepal")


// forEach, map, filter, reduce
let numArr = [10, 20, 30, 40, 50]
// forEach - iterate array
numArr.forEach{
    (element, index) => {
        console.log(`Index $(index):`,element)
    } // callback function
}
numArr.forEach(elem => console.log(elem))
// no need of return statement in forEach


//map-transform array
const squaredArr = numArr.map(
    (element, index) => {
        console.log(index) // same as forEach
        return element * element //return new value
    }
)
//map return a new array
console.log("original Array:", numArr)
console.log("Original Array:", squaredArr)
console.log("Incremented Array:", numArr.map(elem => elem +10))

let names =["Hari","Shyam","Gita","Sita","Ram"]
let components=names.map(
    (element,index) => `<li> ${index+1} ${element} </li>`
)
console.log(components)

filteredNumbers=numArr.filter(
    (element)=> element>25
)
console.log("Filtered Numbers:", filteredNumbers)

//reduce-accumulate array to single value
let totalNumber=numArr.reduce(
    (accumulator, currentValue)=>{accumulator+currentValue}, //each iteration
    0 // initial value of accumulator
)

// accumlator starts from 0 and adds each element of array
console.log("Sum of numbers:", totalNumber)


