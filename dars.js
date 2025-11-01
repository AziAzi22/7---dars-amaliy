

//  dars amaliy

// 1 - masala

// class Animal {
//     constructor(name, species){
//         this.name = name
//         this.species = species
//     }
//    static speak(voice){
//         if (voice === "lion") {
//             return "roar"
//         } else if (voice === "cat") {
//             return "meow"
//         }else if (voice === "dog") {
//             return "bark"
//         }
//     }
// }
// let animal = new Animal("lion", "cat", "dog")
// console.log(Animal.speak("lion"));
// console.log(Animal.speak("cat"));

// 2 - masala

// class Product {
//     constructor(name, price){
//         this.name = name
//         this.price = price
//     }
//     static chegirma(name, price){
//         if (name === "book") {
//             let res = (price * 1/25)
//             return `chegirma ${res} so'm`
//         }else if (name === "apple") {
//             let res =(price * 1/10)
//             return `chegirma ${res} so'm`
//         } else {
//             return "kiritilgan mahsulot uchun chegirma mavjud emas"
//         }
//     }
// }
// console.log(Product.chegirma("book", 2000));
// console.log(Product.chegirma("apple", 1000));
// console.log(Product.chegirma("car", 7000));

// 5 - masala

// class Course {
//   constructor() {
//     this.curseName = "javascript";
//     this.curseCode = "JS-001";
//     this.students = [];
//   }
//   addStudent(student) {
//     this.students.push({
//       curseName: this.curseName,
//       curseCode: this.curseCode,
//       student,
//     });
//     return this.students;
//   }
//   removeStudent(student) {
//     this.students = this.students.filter((item) => item.student !== student);
//     return this.students;
//   }
// }
// let curse = new Course();
// curse.addStudent("Black")
// curse.addStudent("Dany")
// console.log(curse.addStudent("Adam"));
// console.log(curse.removeStudent("Black"));

// 6 - masala

// class Wallet {
//   constructor(balance) {
//     this.balance = balance;
//   }
//   addFunds(sums) {
//     if (sums <= 0) return "summa musbat bo'lishi kerak";
//     this.balance += sums;
//     return this.balance;
//   }
//   spendFunds(sums) {
//     if (sums > this.balance) {
//       return "puling yetmidi";

//     }
//     this.balance -= sums;
//     return this.balance;
//   }
// }
// let wallet = new Wallet(1000);
// console.log(wallet.addFunds(1000));
// console.log(wallet.spendFunds(500));
// console.log(wallet.spendFunds(7000));
// console.log(wallet.addFunds(-111));

// 7 - masala

// class Notification {
//   constructor(message) {
//     this.history = [];
//   }
//   sendNotification(message) {
//     const date = new Date().toLocaleTimeString();
//     this.history.push({ message, date });
//     return this.history;
//   }
//   clearNotification(message) {
//     this.history = this.history.filter((item) => item.message !== message);
//     return this.history;
//   }
// }

// let notification = new Notification();
// notification.sendNotification("world")
// notification.sendNotification("world")
// notification.sendNotification("hello")
// notification.clearNotification("hello")
// console.log(notification.sendNotification("javascript"));

// // abstraction
// class Person {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }
// //inheritance
// //incapsulation

// class Workers extends Person {
//     #secret = 0
//     constructor(name, age, profesion, salary){
//         super(name, age)
//         this.profession = profesion;
//         this.salary = salary
//     }
// }
// let new_user = new Workers("nodir", 21, "IT", 700)
// class Person {
//     constructor(name, age){
//         this.name = name
//         this.age = age
//     }
//     getName(){
//         return this.name
//     }
// }

// // polymorphism
// class Workers extends Person{
//     constructor(name, age, profession, salary){
//         super(name, age)
//         this.profession = profession
//         this.salary = salary
//     }
// }

// let newUser = new Workers("nodir", 21, "IT", 700)
// console.log(newUser.getName());

// class CusromError extends Error {
//   constructor(status, message, errors) {
//     super(message);
//     this.status = status;
//     this.errors = errors;
//   }
// }