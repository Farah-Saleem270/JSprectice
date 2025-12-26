// Classes & Object

// protototype in js

// const student = {
//     fullName : "farah",
//     marks : 94,
//     printMarks : function(){
//         console.log("marks =", this.marks);
//     }
// };
// console.log(student);


// const employe = {
//     calcTex() {
//         console.log("text rate is 10%");
//     }
// };

// const karanArjun = {
//     salery: 50000,
//     calcTex(){
//         console.log("text rate is 20%")
//     }
// };

// const karanArjun2 = {
//     salery: 50000,
// };

// const karanArjun3 = {
//     salery: 50000,
// };

// karanArjun.__proto__ = employe;
// karanArjun2.__proto__ = employe;
// karanArjun3.__proto__ = employe;



// Classes in JS


// class ToyotaCar {
//     constructor(brend, mailage){
//         console.log("creating new object");
//         this.brend = brend;
//         this.mailage = mailage;
//     }
//     start() {
//         console.log("start");
//     }
//     stop() {
//         console.log("stop");
//     }

// setBrend(brend){
// this.brend = brend;
// }


// let fortuner = new ToyotaCar("fortuner", 10);//invoke constructor
// fortuner.setBrend ("fortuner");
// let lexus = new ToyotaCar("lexus", 12);//invoke constructor
// lexus.setBrend ("lexus");


// Inheritance  in JS 

// class Parent {
// hello(){
//     console.log("hello");
// }
// }

// class Child extends Parent{}
// let obj = new Child();


// class Person {
//     constructor(){
//         this.species = "homo species";
//     }
//     eat(){
//         console.log("eat");
//     }
//     sleep(){
//         console.log("sleep");
//     }
// }

// class Engineer extends Person{
//     work(){
//         console.log("solve problem, build something");
//     }
// }

// class Docter extends Person{
//     work(){
//         console.log("treat patients");
//     }
// }

// let farah = new Engineer();




// super keyword


// class Person {
//     constructor(name){
//         this.species = "homo species";
//         this.name = name;
//     }
//     eat(){
//         console.log("eat");
//     }
// }

// class Engineer extends Person{
//     constructor(name){
//         super(name);
//         // this.branch = branch;
//         // console.log("exit child constructor")
//     }

//     work(){
//         super.eat();
//         console.log("solve problem, build something")
//     }
// }

// // let engObj = new Engineer("chemical engineer");
// let engObj = new Engineer("Farah");




// let prectice

// let DATA = "secret information";

// class User{
//    constructor(name, email){
//     this.name = name ;
//     this.email = email;
//    }

//    veiwData(){
//     console.log("data =", DATA);
//    }
// }

// let student1 = new User("farah", "abc@email.com");
// let student2 = new User("ali", "ali@email.com");



// class Admin extends User{
//     constructor(name, email){
//       super(name, email);
//     }
// editData(){
//     DATA = "some new value";
// }
// }

// let admin1 = new Admin("admin", "admin@college.com");



// error heandling;
// let a = 5;
// let b = 10;
// console.log("a =", a);
// console.log("b =", b);
// console.log("a+b =", a+b);
// try{
// console.log("a+b =", a+c);  //error ho gaya
// }catch(err){
// console.log(err);
// }
// console.log("a+b =", a+b);
// console.log("a+b =", a+b);
// console.log("a+b =", a+b);


