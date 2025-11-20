//Task
class Car {
  constructor(name, model, year) {
    this.name = name;
    this.model = model;
    this.year = year;
  }

  displayInfo() {
    console.log(`${this.name} ${this.model} (${this.year})`);
  }
}

// create 3 objects
const obj1 = new Car("Toyota", "Camry", 2020);
const obj2 = new Car("Honda", "Civic", 2019);
const obj3 = new Car("Ford", "Mustang", 2021);

// make an array of cars
const cars = [obj1, obj2, obj3];

// filter objects with year > 2019
const filtered = cars.filter(car => car.year > 2019);

// using map, create new objects { name, model, condition }
// condition = "New" if year > 2020, otherwise "Old"
const mapped = filtered.map(car => ({
  name: car.name,
  model: car.model,
  condition: car.year > 2020 ? "New" : "Old"
}));

// show results
console.log("Filtered (year > 2019):");
filtered.forEach(c => c.displayInfo());

console.log("\nMapped objects:");
console.log(mapped);
console.log(1)
setTimeout(() => console.log(2), 100)
console.log(3)
console.log(3)




// // Function
// const delay = (ms) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Promise Resolved"); // success return
//     }, ms);
//   });
// };

// console.log("Start");

// delay(1000).then((msg) => console.log(msg));
// // then argument 'msg' → resolved promise value

// console.log("End");





// Delay function returning a Promise
const delay = (ms) => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
};

// Using Promises (nested .then())
const backgroundFetch = () => {
    delay(500).then(() => {
        console.log("Fetch with 500 ms done")
        delay(1000).then(() => {
            console.log("Fetch with 1000 ms done")
            delay(1500).then(() => {
                console.log("Fetch with 1500 ms done")
                console.log("Background fetch complete")
            });
        });
    });
};

// Using async / await (cleaner approach)
const waitForFetch = async () => {
    await delay(500);
    console.log("Fetch with 500 ms done")

    await delay(1000);
    console.log("Fetch with 1000 ms done")

    await delay(1500);
    console.log("Fetch with 1500 ms done")
    console.log("Fetch completed, now you can proceed")
    console.timeEnd("waitForEach")
};

waitForFetch()
const parallelFetch = async () =>{
  console.time("parallelFetch")
  const [res1, res2, res3] = awaitbPromise.all([
    delay(500),
    delay(1000),
    delay(1500),
  ])
  //total time = max of all promises
  console.log(res1, res2, res3)
  console.log("All parallel fetch complete")
  console.timeEnd("parallelFetch")
}