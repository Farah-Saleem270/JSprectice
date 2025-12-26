// comment in javaScript
/*two away comment in javaScript*/
// console.log("hello world");


//arithmetic operators
// +, -, *, /, %, **.

// let a = 5;
// let b = 2;

// console.log("a =" , a ,"& b =", b);


// console.log("a + b =" , a + b);
// console.log("a - b =" , a - b);
// console.log("a / b =" , a / b);
// console.log("a * b =" , a * b);
// console.log("a % b =" , a % b);
// console.log("a ** b =" , a ** b);

//unary operators
// a++ , a--.
// let a = 5;
// let b = 2;


// console.log("a =" , a ,"& b =", b);
// //increment
// a--;
// console.log("a=", a);


// //decremnet
// b++;
// console.log("b =", b);



//assigment operators
// =, +=, -=, *=, %=, **=.

// let a = 5;
// let b = 2;

// a += 4; //a = a + 4

// console.log("a =" , a);

// let a = 5;
// let b = 2;

// a -= 4; //a = a - 4

// console.log("a =" , a); //1


// let a = 5;
// let b = 2;

// a *= 4; //a = a * 4

// console.log("a =" , a); //20


// let a = 5;
// let b = 2;

// a /= 4; //a = a / 4

// console.log("a =" , a); // 1.25

// let a = 5;
// let b = 2;

// a %= 4; //a = a % 4

// console.log("a =" , a); //1


// let a = 5;
// let b = 2;

// a **= 4; //a = a ** 4

// console.log("a =" , a); //625



//Comparison operators.

//==,  ===,  =!,   ==!.
//>,  >=,  <,  <=.

// a = 5;
// b = 2;

// console.log("5 == 2", a == b);//fasle


// let a = 5;
// let b = 2;

// console.log("5 != 2", a != b);//true

// let a = 5; //number
// let b = "5"; //string -> number

// console.log("5 == 5", a == b);//true

// let a = 5;
// let b = "5";

// console.log("5 === 5", a === b);//fales

// let a = 5;
// let b = "5";

// console.log("5 !== 5", a !== b);//true

// let a = 5;
// let b = 3;

// console.log("5 > 3", a > b);//ture

// let a = 5;
// let b = 3;

// console.log("5 < 3", a < b);//fales

// let a = 5;
// let b = 5;

// console.log("5 >= 5", a >= b);//ture

// let a = 5;
// let b = 5;

// console.log("5 <= 5", a <= b);//ture


//Logical operators

//&&, ||, !.

// let a = 6;
// let b = 5;

// console.log("cond1 && cond2 = ", a > b && a === 6);


// let a = 6;
// let b = 5;

// console.log("cond1 && cond2 = ", a > b && a === 5);

// and and ka case ma 

//T , T = T 
//T , f = f 
//f , T = f
//f , f = f 

// or  or ka case ma 

//T , T = T 
//T , f = T 
//f , T = T
//f , f = f 

// let a = 6;
// let b = 5;

// console.log("cond1 || cond2 = ", a > b || a === 5); // ture

// let a = 6;
// let b = 5;

// console.log("cond1 || cond2 = ", a < b || a === 5); // fales


// let a = 6;
// let b = 5;

// console.log("!(6<5) = ", !(a < b )); // fales

// let a = 6;
// let b = 5;

// console.log("!(a === 6) = ", !(a === 6 )); // ture



// conditional statements 

// if statement

// let age = 18;
// let mode = "Dark";
// let color;

// if(mode === "Dark"){
//     color = "black";
// }

// if(mode === "light"){
//     color = "white";
// }

// console.log(color);


// if(age >= 18){
//     console.log("you can vote");
// }

// if(age < 18){
//     console.log("you CANNOT vote");
// }


//if-else Statement

// let mode = "light";
// let color;

// if(mode === "Dark"){
//     color = "black";
// }else{
//     color = "white";
// }

// console.log(color);//white


// let age = 25;

// if(age >= 18){
//     console.log("Vote");
// }else{
//     console.log("Not vote");//vote
// }

// //check condition this num is odd or even;

// let num = 10;

// if(num%2 === 0){
//     console.log(num, "is even");
// }else{
//     console.log(num, "is odd");
// }

//else-if statement


// let mode = "Dark";
// let color;

// if(mode === "Dark"){
//     color = "black";
// }else if(mode === "pink"){
//     color = "pink";
// }else if(mode === "red"){
//     color = "red"
// }else if(mode === "yellow"){
//     color = "yellow";
// }else{
//     color = "white"
// }

// console.log(color);



//ternary operators


// let mode = "Dark";

// let color = mode === "Dark" ? "black" : "Not black";

// console.log(color);


// let num = prompt("enter your number");

// console.log(num);

// if(num%5 === 0){
//     console.log(num, "is a multipul of 5")
// }else{
//     console.log(num, "is NOT a multipul of 5")
// }


// let score = prompt("enter your score (0-100):");
// let grade;

// if (score >= 90 && score <= 100) {
//    grade = "A";
// } else if (score >= 70 && score <= 89) {
//     grade = "B";
// } else if (score >= 60 && score <= 69) {
//     grade = "C";
// } else if (score >= 50 && score <= 59) {
//     grade = "D";
// } else if (score >= 0 && score <= 49) {
//     grade = "F";
   
// }

// console.log(" your grade is =", grade);