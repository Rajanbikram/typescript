// Q33
interface StudentDetails {
    name: string;
    age: number;
    address: string;
}

const student: StudentDetails = {
    name: "Rohini",
    age: 21,
    address: "Kathmandu"
};

console.log(student);


// Q34
interface EmployeeDetails {
    id: number;
    name: string;
    salary: number;
}

class Employee implements EmployeeDetails {
    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
}

const employee = new Employee(1, "Ram", 30000);
console.log(employee);


// Q35.
interface Vehicle {
    brand: string;
    speed: number;
    start(): void;
}

class Car implements Vehicle {
    brand: string;
    speed: number;

    constructor(brand: string, speed: number) {
        this.brand = brand;
        this.speed = speed;
    }

    start(): void {
        console.log(this.brand, "car started");
    }
}

const car = new Car("Toyota", 120);
car.start();


// Q36
interface Shape {
    calculateArea(): number;
}


class Rectangle implements Shape {
    private length: number;
    private width: number;

    constructor(length: number, width: number) {
        this.length = length;
        this.width = width;
    }

    calculateArea(): number {
        return this.length * this.width;
    }
}


const rectangle = new Rectangle(10, 5);
console.log("Rectangle Area:", rectangle.calculateArea());


// Q37
interface Payment {
    pay(amount: number): void;
}

class CashPayment implements Payment {
    pay(amount: number): void {
        console.log("Cash payment:", amount);
    }
}

class CardPayment implements Payment {
    pay(amount: number): void {
        console.log("Card payment:", amount);
    }
}

const cash = new CashPayment();
const card = new CardPayment();

cash.pay(1000);
card.pay(2000);


// Q38
interface Animal {
    makeSound(): void;
}

class Dog implements Animal {
    makeSound(): void {
        console.log("Dog barks");
    }
}

class Cat implements Animal {
    makeSound(): void {
        console.log("Cat meows");
    }
}

const dog = new Dog();
const cat = new Cat();

dog.makeSound();
cat.makeSound();


// Q39
interface User {
    username: string;
    email: string;
    displayDetails(): void;
}

class Admin implements User {
    username: string;
    email: string;
    role: string;

    constructor(username: string, email: string, role: string) {
        this.username = username;
        this.email = email;
        this.role = role;
    }

    displayDetails(): void {
        console.log("Username:", this.username);
        console.log("Email:", this.email);
        console.log("Role:", this.role);
    }
}

const admin = new Admin("admin", "admin@gmail.com", "Administrator");
admin.displayDetails();


// Q40
interface Device {
    brand: string;
    model: string;
    turnOn(): void;
}

class Laptop implements Device {
    brand: string;
    model: string;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
    }

    turnOn(): void {
        console.log(this.brand, this.model, "Laptop turned on");
    }
}

class Mobile implements Device {
    brand: string;
    model: string;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
    }

    turnOn(): void {
        console.log(this.brand, this.model, "Mobile turned on");
    }
}

const laptop = new Laptop("Dell", "Inspiron");
const mobile = new Mobile("Samsung", "S24");

laptop.turnOn();
mobile.turnOn();


