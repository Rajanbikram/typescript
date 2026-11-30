// Qns 17
class Animal {
    makeSound(): void {
        console.log("Animal makes a sound");
    }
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

const dog1 = new Dog();
const cat1 = new Cat();

dog1.makeSound();
cat1.makeSound();

// Qns 18
class Shape {
    calculateArea(): void {
        console.log("Calculating area");
    }
}

class Circle extends Shape {
    radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    calculateArea(): void {
        console.log("Circle Area: " + (3.14 * this.radius * this.radius));
    }
}

class Rectangle extends Shape {
    length: number;
    width: number;

    constructor(length: number, width: number) {
        super();
        this.length = length;
        this.width = width;
    }

    calculateArea(): void {
        console.log("Rectangle Area: " + (this.length * this.width));
    }
}

const circle1 = new Circle(5);
const rectangle1 = new Rectangle(10, 5);

circle1.calculateArea();
rectangle1.calculateArea();


// Qns 19
class Vehicle {
    move(): void {
        console.log("Vehicle is moving");
    }
}

class Car extends Vehicle {
    move(): void {
        console.log("Car is driving");
    }
}

class Bike extends Vehicle {
    move(): void {
        console.log("Bike is riding");
    }
}

class Airplane extends Vehicle {
    move(): void {
        console.log("Airplane is flying");
    }
}

const car1 = new Car();
const bike1 = new Bike();
const airplane1 = new Airplane();

car1.move();
bike1.move();
airplane1.move();


// Qns 20
class Employee {
    calculateSalary(): void {
        console.log("Calculating employee salary");
    }
}

class FullTimeEmployee extends Employee {
    calculateSalary(): void {
        console.log("Full Time Salary: 50000");
    }
}

class PartTimeEmployee extends Employee {
    calculateSalary(): void {
        console.log("Part Time Salary: 20000");
    }
}

const fullTime = new FullTimeEmployee();
const partTime = new PartTimeEmployee();

fullTime.calculateSalary();
partTime.calculateSalary();


// Qns 21
class Payment {
    pay(): void {
        console.log("Making payment");
    }
}

class CashPayment extends Payment {
    pay(): void {
        console.log("Payment made using cash");
    }
}

class CardPayment extends Payment {
    pay(): void {
        console.log("Payment made using card");
    }
}

class OnlinePayment extends Payment {
    pay(): void {
        console.log("Payment made online");
    }
}

const cash = new CashPayment();
const card = new CardPayment();
const online = new OnlinePayment();

cash.pay();
card.pay();
online.pay();


// Question 22

class MyNotification {
    send(): void {
        console.log("Sending notification");
    }
}

class EmailNotification extends MyNotification {
    send(): void {
        console.log("Email notification sent");
    }
}

class SMSNotification extends MyNotification {
    send(): void {
        console.log("SMS notification sent");
    }
}

const email = new EmailNotification();
const sms = new SMSNotification();

email.send();
sms.send();


// Qns 23
class Printer {
    print(): void {
        console.log("Printing document");
    }
}

class ColorPrinter extends Printer {
    print(): void {
        console.log("Printing in color");
    }
}

class BlackAndWhitePrinter extends Printer {
    print(): void {
        console.log("Printing in black and white");
    }
}

const color = new ColorPrinter();
const blackWhite = new BlackAndWhitePrinter();

color.print();
blackWhite.print();


// Qns 24
class Instrument {
    play(): void {
        console.log("Playing instrument");
    }
}

class Guitar extends Instrument {
    play(): void {
        console.log("Playing guitar");
    }
}

class Piano extends Instrument {
    play(): void {
        console.log("Playing piano");
    }
}

class Drum extends Instrument {
    play(): void {
        console.log("Playing drum");
    }
}

const guitar = new Guitar();
const piano = new Piano();
const drum = new Drum();

guitar.play();
piano.play();
drum.play();

export{}
