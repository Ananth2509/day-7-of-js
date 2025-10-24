// 🟩 Constructor Function for Employee
function Employee(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  
    // Method to increase salary dynamically
    this.increaseSalary = function (percentage) {
      this.salary += this.salary * (percentage / 100);
    };
  }
  
  // 🟩 Array to store employees
  const employees = [];
  
  // 🟩 Function to display employees in a table format (console output)
  function displayEmployees() {
    console.clear();
    console.log("=== Employee Records ===");
    console.table(employees.map((emp, index) => ({
      No: index + 1,
      Name: emp.name,
      Position: emp.position,
      Salary: emp.salary.toFixed(2)
    })));
  }
  
  // 🟩 Function to add a new employee
  function addEmployee(name, position, salary) {
    const emp = new Employee(name, position, salary);
    employees.push(emp);
    displayEmployees();
  }
  
  // 🟩 Function to increase a specific employee's salary
  function giveRaise(index, percent) {
    if (employees[index]) {
      employees[index].increaseSalary(percent);
      console.log(`${employees[index].name}'s salary increased by ${percent}%`);
      displayEmployees();
    } else {
      console.log("Employee not found!");
    }
  }
  
  addEmployee("Alice", "Developer", 50000);
  addEmployee("Bob", "Designer", 45000);
  addEmployee("Charlie", "Manager", 60000);
  
  giveRaise(0, 10);

  