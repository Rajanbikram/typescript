
 // Q25
abstract class Shape {
    abstract calculateArea(): number;
}

class Circle extends Shape {
    constructor(private radius: number) {
        super();
    }

    calculateArea(): number {
        return 3.14 * this.radius * this.radius;
    }
}

const circle = new Circle(5);
console.log("Circle Area:", circle.calculateArea());


// Q26
abstract class Animal {
    abstract makeSound(): void;
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Dog barks");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Cat meows");
    }
}

const dog = new Dog();
const cat = new Cat();
dog.makeSound();
cat.makeSound();


// Q27
abstract class Vehicle {
    abstract start(): void;

    stop(): void {
        console.log("Vehicle stopped");
    }
}

class Car extends Vehicle {
    start(): void {
        console.log("Car started");
    }
}

const car = new Car();
car.start();
car.stop();


// Q28
abstract class Employee {
    abstract calculateSalary(): number;
}

class FullTimeEmployee extends Employee {
    calculateSalary(): number {
        return 30000;
    }
}

class PartTimeEmployee extends Employee {
    calculateSalary(): number {
        return 15000;
    }
}

const fullTime = new FullTimeEmployee();
const partTime = new PartTimeEmployee();
console.log("Full-time Salary:", fullTime.calculateSalary());
console.log("Part-time Salary:", partTime.calculateSalary());


// Q29
abstract class Payment {
    abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Cash payment:", amount);
    }
}

class CardPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Card payment:", amount);
    }
}

const cash = new CashPayment();
const card = new CardPayment();
cash.processPayment(1000);
card.processPayment(2000);


// Q30
abstract class Appliance {
    abstract operate(): void;

    turnOff(): void {
        console.log("Appliance turned off");
    }
}

class Fan extends Appliance {
    operate(): void {
        console.log("Fan is running");
    }
}

class WashingMachine extends Appliance {
    operate(): void {
        console.log("Washing machine is working");
    }
}

const fan = new Fan();
const washingMachine = new WashingMachine();
fan.operate();
washingMachine.operate();


// Q31
abstract class Account {
    abstract calculateInterest(): number;
}

class SavingsAccount extends Account {
    calculateInterest(): number {
        return 500;
    }
}

class FixedDepositAccount extends Account {
    calculateInterest(): number {
        return 1000;
    }
}

const savings = new SavingsAccount();
const fixedDeposit = new FixedDepositAccount();
console.log("Savings Interest:", savings.calculateInterest());
console.log("Fixed Deposit Interest:", fixedDeposit.calculateInterest());


// Q32
abstract class Game {
    abstract start(): void;
}

class FootballGame extends Game {
    start(): void {
        console.log("Football game started");
    }
}

class CricketGame extends Game {
    start(): void {
        console.log("Cricket game started");
    }
}

const football = new FootballGame();
const cricket = new CricketGame();
football.start();
cricket.start();

export {};
