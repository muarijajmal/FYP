//real world example practice

// class Person {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   displayInfo() {
//     console.log(`Name : ${this.name} , Age : ${this.age}`);
//   }
//   displayInfo() {
//     console.log(`Name : ${this.name} , Age : ${this.age} and me`);
//   }
// }

// class Teacher extends Person {
//   constructor(name, age, department, salary, subject) {
//     super(name, age);
//     this.department = department;
//     this.salary = salary;
//     this.subject = subject;
//   }
//   displayInfo() {
//     console.log(
//       `Teacher Name : ${this.name} , Age : ${this.age}  , Salary : ${this.salary}  , Subject : ${this.subject} and belongs to department of ${this.department} `,
//     );
//   }
// }

// class Student extends Person {
//   constructor(name, age, rollno, semester, department) {
//     super(name, age);
//     this.rollno = rollno;
//     this.semester = semester;
//     this.department = department;
//   }

//   displayInfo() {
//     console.log(
//       `Student Name : ${this.name} , Age : ${this.age}  , RollNo : ${this.rollno}  , Semester : ${this.semester} and belongs to department of ${this.department} `,
//     );
//   }
// }

// const person1 = new Person("me ", 33);
// person1.displayInfo();
// const Student1 = new Student("muarij", 21, 221015, "8th", "IT");
// Student1.displayInfo();

// const Teacher1 = new Teacher("muarij", 21, "IT", 200000, "web development ");

//polymorphism practice

class Area {
  areaCalculation() {
    console.log("Calculation of Area for different shapes:");
  }
}
class rectangle extends Area {
  constructor(length, width) {
    let length;
    let width;
    super();
    this.l = length;
    this.w = width;
  }

  areaCalculation() {
    const area = this.l * this.w;
    console.log(`Area of rectangle is : ${area}`);
  }
}
class Circle extends Area {
  constructor(radius) {
    let radius;
    super();
    this.r = radius;
  }
  areaCalculation() {
    const area = this.r * 3.14 * this.r;
    console.log(`Area of circle is : ${area}`);
  }
}
class Square extends Area {
  constructor(side) {
    let side;
    super();
    this.side = side;
  }
  areaCalculation() {
    const area = this.side * this.side;
    console.log(`Area of square is : ${area}`);
  }
}

const areaCircle = new Circle(45);
areaCircle.areaCalculation();

// const shapes = [new Area(), new Circle(6), new rectangle(8, 9), new Square(12)];
// shapes.forEach((shape) => {
//   shape.areaCalculation();
// });

// shapes[0].areaCalculation()
// shapes[1].areaCalculation(6)
// shapes[2].areaCalculation(8 , 9)
// shapes[3].areaCalculation(8)

//without class
// const Area = (shape , ...values) => {
//   shape.area(...values);
// };

// const rectangle = {
//   area(length, width) {
//     this.l = length;
//     this.w = width;
//     const area = this.l * this.w;

//     console.log(`Area of rectangle is : ${area}`);
//   },
// };

// const square = {
//   area(length) {
//     this.l = length;
//     const area = this.l * this.l;
//     console.log(`Area of square is : ${area}`);
//   },
// };

// const circle = {
//   area(radius) {
//     this.r = radius;

//     const area = this.r * 3.14 * this.r;
//         console.log(`Area of circle is : ${area}`)

//   },
// };

// Area(rectangle, 20, 20);
// Area(square, 15);
// Area(circle, 10);

// first practice of full scenairo of inheritance
// class Account {
//   constructor(accountNumber, accountHolderName, balance, accountType) {
//     this.accountNumber = accountNumber;
//     this.accountHolderName = accountHolderName;
//     this.balance = balance;
//     this.accountType = accountType;
//   }

//   deposit(amount) {
//     this.balance = this.balance + amount;
//     console.log(this.balance);
//   }
//   withdraw(amount) {
//     this.balance = this.balance - amount;
//     console.log(this.balance);
//   }
// }

// class SavingAccount extends Account {
//   constructor(
//     accountNumber,
//     accountHolderName,
//     balance,
//     accountType,
//     interestRate,
//   ) {
//     super(accountNumber, accountHolderName, balance, accountType);
//     this.totalAmount = this.balance
//     this.interestRate = interestRate;
//   }
//   calculateInterest() {
//     const interest = (this.balance * this.interestRate) / 100;
//     this.totalAmount = this.balance + interest;
//     console.log(this.totalAmount);
//   }
// }

// class CurrentAccount extends SavingAccount {
//   constructor(
//     accountNumber,
//     accountHolderName,
//     balance,
//     accountType,
//     interestRate,
//     overdraftLimit,
//   ) {
//     super(accountNumber, accountHolderName, balance, accountType, interestRate);
//     this.overdraftLimit = overdraftLimit;
//   }

//   showDetails() {
//     this.calculateInterest();
//     console.log(
//       `Account Holder name is : ${this.accountHolderName}  Acount Number : ${this.accountNumber}   Balance : ${this.balance}    anount type : ${this.accountType} and total blance is ${this.totalAmount}  `,
//     );
//   }
// }

// let user = new CurrentAccount(23234442234, "muarij", 6000, "Current", 2000);
// user.showDetails();

// statement 2
// class Car {
// constructor() {
//   console.log("constructor is running here");
// }
//   constructor(name , age , gender , semester){
//      console.log(`name : ${name} , age : ${age} , gender : ${gender} and semester : ${semester}`);

//   }
//   constructor(brand, model, speed) {
//     console.log(
//       `${speed} ki   speed per ${brand} ${model} motorway per ja rahi ha `,
//     );
//   }
// }
// let Car1 = new Car("tayota", "GLI", 120);
// let Car2 = new Car("mano" , 100 , "female"  , "8th"  );

// statement 1
// class Student {
//   constructor(name, age, marks1, marks2, marks3) {
//     this.name = name;
//     this.age = age;
//     this.mark1 = marks1;
//     this.marks2 = marks2;
//     this.marks3 = marks3;
//   }
//   calculation() {
//     let marks;
//     marks = this.mark1 + this.marks2 + this.marks3;
//     console.log(marks);

//     if(marks>=80){
//          console.log(`${this.name} at her/his ${this.age} passes the test by Grade A`);
//     }else if(marks>=60){
//          console.log(`${this.name} at her/his ${this.age} passes the test by Grade B`);
//     }else if(marks>=40){
//          console.log(`${this.name} at her/his ${this.age} passes the test by Grade C`);
//     }else{
//         console.log(`${this.name}  fails in test`);
//     }
//   }
// }

// let Student1 =  new Student("mano" , 20 , 90 , 90 , 80)
// Student1.calculation();
