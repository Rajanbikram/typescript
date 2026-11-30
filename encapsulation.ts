// Qns 1
class Student {
    private name: string;
    private age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    public displayDetails(): void {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
}

const student1 = new Student("Rohini", 21);
student1.displayDetails();


// Qns 2
class BankAccount {
    private balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }

    public deposit(amount: number): void {
        this.balance += amount;
    }

    public withdraw(amount: number): void {
        this.balance -= amount;
    }

    public displayBalance(): void {
        console.log("Final Balance: " + this.balance);
    }
}

const account = new BankAccount(5000);

account.deposit(2000);
account.withdraw(1000);

account.displayBalance();


// Qns 3
class Employee {
    private name: string;
    private salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    public setSalary(salary: number): void {
        this.salary = salary;
    }

    public getSalary(): number {
        return this.salary;
    }
}

const emp = new Employee("Ram", 30000);

emp.setSalary(40000);

console.log("Salary: " + emp.getSalary());


// Qns 4
class Mobile {
    private price: number;

    constructor(price: number) {
        this.price = price;
    }

    public setPrice(price: number): void {
        this.price = price;
    }

    public getPrice(): number {
        return this.price;
    }
}

const mobile1 = new Mobile(25000);

mobile1.setPrice(30000);

console.log("Mobile Price: " + mobile1.getPrice());


// Qns 5
class Rectangle {
    private length: number;
    private width: number;

    constructor(length: number, width: number) {
        this.length = length;
        this.width = width;
    }

    public setDimensions(length: number, width: number): void {
        this.length = length;
        this.width = width;
    }

    public calculateArea(): number {
        return this.length * this.width;
    }
}

const rectangle1 = new Rectangle(10, 5);

console.log("Area: " + rectangle1.calculateArea());


// Qns 6
class PasswordManager {
    private password: string;

    constructor(password: string) {
        this.password = password;
    }

    public checkPassword(input: string): boolean {
        return input === this.password;
    }
}

const manager = new PasswordManager("12345");

console.log(manager.checkPassword("12345"));
console.log(manager.checkPassword("hello"));


// Qns 7
class Product {
    private stock: number;

    constructor(stock: number) {
        this.stock = stock;
    }

    public addStock(quantity: number): void {
        this.stock += quantity;
    }

    public sellProduct(quantity: number): void {
        if (quantity <= this.stock) {
            this.stock -= quantity;
        } else {
            console.log("Not enough stock");
        }
    }

    public displayStock(): void {
        console.log("Available Stock: " + this.stock);
    }
}

const product1 = new Product(20);

product1.addStock(10);
product1.sellProduct(5);

product1.displayStock();


// Qns 8
class Person {
    private age: number;

    constructor(age: number) {
        this.age = age;
    }

    public setAge(age: number): void {
        if (age >= 1 && age <= 100) {
            this.age = age;
        } else {
            console.log("Invalid age");
        }
    }

    public getAge(): number {
        return this.age;
    }
}

const person1 = new Person(20);

person1.setAge(25);

console.log("Age: " + person1.getAge());

export {};