// Qns 9
class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(this.name + " is eating");
    }
}

class Dog extends Animal {

    bark(): void {
        console.log(this.name + " is barking");
    }
}

const dog1 = new Dog("Tommy");

dog1.eat();
dog1.bark();


// Qns 10
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    studentId: number;

    constructor(name: string, age: number, studentId: number) {
        super(name, age);
        this.studentId = studentId;
    }

    displayDetails(): void {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
        console.log("Student ID: " + this.studentId);
    }
}

const student1 = new Student("Rohini", 21, 101);

student1.displayDetails();


// Qns 11
class Vehicle {
    brand: string;
    speed: number;

    constructor(brand: string, speed: number) {
        this.brand = brand;
        this.speed = speed;
    }
}

class Car extends Vehicle {
    numberOfDoors: number;

    constructor(brand: string, speed: number, numberOfDoors: number) {
        super(brand, speed);
        this.numberOfDoors = numberOfDoors;
    }

    displayDetails(): void {
        console.log("Brand: " + this.brand);
        console.log("Speed: " + this.speed);
        console.log("Doors: " + this.numberOfDoors);
    }
}

const car1 = new Car("Toyota", 180, 4);

car1.displayDetails();


// Qns 12
class Employee {
    name: string;
    salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }
}

class Manager extends Employee {
    department: string;

    constructor(name: string, salary: number, department: string) {
        super(name, salary);
        this.department = department;
    }

    displayDetails(): void {
        console.log("Name: " + this.name);
        console.log("Salary: " + this.salary);
        console.log("Department: " + this.department);
    }
}

const manager1 = new Manager("Ram", 50000, "IT");

manager1.displayDetails();


// Qns 13
class Shape {
    display(): void {
        console.log("This is a shape");
    }
}

class Circle extends Shape {

}

class Square extends Shape {

}

const circle1 = new Circle();
const square1 = new Square();

circle1.display();
square1.display();



// Qns 14
class Device {
    turnOn(): void {
        console.log("Device is turned on");
    }
}

class Laptop extends Device {

}

class Mobile extends Device {

}

const laptop1 = new Laptop();
const mobile1 = new Mobile();

laptop1.turnOn();
mobile1.turnOn();


// Qns 15
class Account {
    accountHolder: string;

    constructor(accountHolder: string) {
        this.accountHolder = accountHolder;
    }
}

class SavingsAccount extends Account {
    interestRate: number;

    constructor(accountHolder: string, interestRate: number) {
        super(accountHolder);
        this.interestRate = interestRate;
    }

    displayDetails(): void {
        console.log("Account Holder: " + this.accountHolder);
        console.log("Interest Rate: " + this.interestRate);
    }
}

class CurrentAccount extends Account {
    overdraftLimit: number;

    constructor(accountHolder: string, overdraftLimit: number) {
        super(accountHolder);
        this.overdraftLimit = overdraftLimit;
    }

    displayDetails(): void {
        console.log("Account Holder: " + this.accountHolder);
        console.log("Overdraft Limit: " + this.overdraftLimit);
    }
}

const savings = new SavingsAccount("Rohini", 5);
const current = new CurrentAccount("Ram", 10000);

savings.displayDetails();
current.displayDetails();


// Qns 16
class Food {
    name: string;
    price: number;

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
}

class Pizza extends Food {
    size: string;

    constructor(name: string, price: number, size: string) {
        super(name, price);
        this.size = size;
    }

    displayDetails(): void {
        console.log("Food: " + this.name);
        console.log("Price: " + this.price);
        console.log("Size: " + this.size);
    }
}

const pizza1 = new Pizza("Cheese Pizza", 500, "Large");

pizza1.displayDetails();

export{}