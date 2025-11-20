//Promise, await/async
//Future value

// console.log(1)
// setTimeout(() => console.log (2),100)
// console.log(3)

// // function
// const delay= (ms)=>{
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve("promise resolve") //success return
//         } ,ms)
//     })
// }
// console.log("start")
// delay(1000).then(msg=>console.log(msg))
// //then args msg => resolved promise
// console.log("End")


//Promise, await/async
//Future value

console.log(1)
setTimeout(() => console.log (2),100)
console.log(3)

// function
const delay= (ms)=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            //reject ("promise failed") // failure return
            resolve("promise resolve") //success return
        } ,ms)
    })
}
// console.log("start")
// delay(1000)
//     .then(msg=>console.log(msg)) //resolve
//     .catch(msg=>console.log(msg)) //reject
// //then args msg => resolved promise
// console.log("End")

// const promiseCall =async () =>{
//     console.log("start")
//     const res = await delay(100) 
//     console.log(res) //resolved value
//     delay(1000)
//         .then(msg=>console.log(msg)) //resolve
//         .catch(msg=>console.log(msg)) //reject
//     //then args msg => resolved promise
//     console.log("End")
// }
// promiseCall()

const promiseCall =async () =>{
    console.log("start")
    try{
        const res = await delay(100) //blocking
        console.log(res) //resolved value
    } catch(err){
        console.log(err) //reject
    }
    delay(1000)
        .then(msg=>console.log(msg)) //resolve
        .catch(msg=>console.log(msg)) //reject
    //then args msg => resolved promise
    console.log("End")
}
promiseCall()