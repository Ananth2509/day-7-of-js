function Person(name, age) {
    this.name = name;
    this.age = age;
  
    this.greet = function() {
      return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    };
  }
  
 
  const person1 = new Person("Alice", 25);
  const person2 = new Person("Bob", 30);
  console.log(person1.greet());
  console.log(person2.greet());
  
  

  function Car(brand, model, year) {
    this.brand = brand;
    this.model = model;
    this.year = year;
  
  
    this.getCarAge = function() {
      const currentYear = new Date().getFullYear();
      return currentYear - this.year;
    };
  
    this.displayDetails = function() {
      return `${this.brand} ${this.model} (${this.year}) - ${this.getCarAge()} years old`;
    };
  }
  
  const car1 = new Car("Toyota", "Camry", 2018);
  console.log(car1.displayDetails());
  
  

  function BankAccount(accountNumber, balance) {
    this.accountNumber = accountNumber;
    this.balance = balance;
  
    this.deposit = function(amount) {
      this.balance += amount;
      return `Deposited $${amount}. New balance: $${this.balance}`;
    };
  
    this.withdraw = function(amount) {
      if (amount > this.balance) return "Insufficient funds!";
      this.balance -= amount;
      return `Withdrew $${amount}. Remaining balance: $${this.balance}`;
    };
  }
  
  const acc1 = new BankAccount("ACC123", 1000);
  console.log(acc1.deposit(200));
  console.log(acc1.withdraw(500));
  
  
    function User(name = "Guest", role = "Viewer") {
    this.name = name;
    this.role = role;
  }
  
  const user1 = new User();
  const user2 = new User("John", "Admin");
  console.log(user1, user2);
  
  
  
  function Student(name, grades) {
    this.name = name;
    this.grades = grades;
  
    this.getAverage = function() {
      const total = this.grades.reduce((sum, g) => sum + g, 0);
      return (total / this.grades.length).toFixed(2);
    };
  }
  
  const stu1 = new Student("Emma", [90, 80, 85, 95]);
  console.log(`${stu1.name}'s average grade: ${stu1.getAverage()}`);
  
  
  
  Student.prototype.isHonorStudent = function() {
    return this.getAverage() >= 90;
  };
  
  console.log(`${stu1.name} is honor student: ${stu1.isHonorStudent()}`);
  
  
 
  function Book(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }
  
  const books = [
    new Book("Book A", "Author 1", 15),
    new Book("Book B", "Author 2", 25),
    new Book("Book C", "Author 3", 10)
  ];
  
  const affordableBooks = books.filter(b => b.price < 20);
  console.log("Affordable books:", affordableBooks);
  
  

  function Employee(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  
  Employee.prototype.getDetails = function() {
    return `${this.name} earns $${this.salary}`;
  };
  
  function Manager(name, salary, department) {
    Employee.call(this, name, salary); // Inherit properties
    this.department = department;
  }
  
  
  Manager.prototype = Object.create(Employee.prototype);
  Manager.prototype.constructor = Manager;
  
  Manager.prototype.getManagerInfo = function() {
    return `${this.getDetails()} and manages ${this.department} department.`;
  };
  
  const mgr1 = new Manager("Sarah", 80000, "Sales");
  console.log(mgr1.getManagerInfo());
  
  
  
  function ShoppingCart() {
    this.products = [];
  
    this.addProduct = function(product, price) {
      this.products.push({ product, price });
    };
  
    this.removeProduct = function(product) {
      this.products = this.products.filter(p => p.product !== product);
    };
  
    this.getTotal = function() {
      return this.products.reduce((sum, p) => sum + p.price, 0);
    };
  }
  
  const cart = new ShoppingCart();
  cart.addProduct("Shoes", 50);
  cart.addProduct("Bag", 80);
  cart.removeProduct("Shoes");
  console.log("Total price:", cart.getTotal());
  
  
  function createNewCar() {
    const newCar = new Car("Honda", "Civic", 2020);
    return newCar;
  }
  
  const car2 = createNewCar();
  console.log(car2.displayDetails());
  