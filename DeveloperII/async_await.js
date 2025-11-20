//Promise, await/async
//Future value

console.log("Start")
setTimeout(
    () => {
        console.log ("Timeout after 2 seconds")
    },
    2000
)

//wait for 2 seconds and then execute the callback function
console.log("End")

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