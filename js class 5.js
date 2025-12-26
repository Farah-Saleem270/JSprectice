// Function in JS


//function defination
// function functionName(){
//     //do some work
// }

// function functionName(param1, param2...){
//     //do some work
// }

//function call

// functionName ();

// function myfunction() {
//     console.log("welcome to code with farah");
//     console.log("I'm learning JS ");
//     console.log("welcome to code with farah");
//     console.log("I'm learning JS ");
// }

// myfunction();
// myfunction();

// function myfunction(msg) { //parameter -> input
//       console.log(msg)
// }

// myfunction("I love JavaScript");//argument



//function -> 2 numbers, sum

// function sum(a, b){
//   console.log(a + b);
// }
// //return sum 

// function sum(a, b){
//   s = a + b;
//   console.log("before return")
//   return s;
//   console.log("after  return")//it's not displayin console  after use return keyword we can not use any code 
// }

// let val = sum (3 , 5);
// console.log(val);

// // sum(5, 6);
// // sum(37, 754);



//sum function 

// function sum(a, b) {
//   return a + b;
// }


// // multiplication

// function mult(a, b) {
//   return a * b;
// }


//Arrow function 

// sum arrow function 
// const arrowsum = (a, b) => {
//   console.log(a + b);
// }

// console.log(arrowsum);
// arrowsum(4 , 9);

// multiplication arrow function

// const arrowmult = (a , b) =>{
//   console.log(a * b);
// }
// console.log(arrowmult);
// arrowmult(5 , 5);

// let printhello = () =>{
//   console.log("Hello");
// }

// printhello();


// QS 01

// function vowel(str) {
//   let count = 0;
//   for (let val of str) {
//     if (val === "a" ||
//       val === "e" ||
//       val === "i" ||
//       val === "o" ||
//       val === "u") {
//       count++;
//     }
//   }
//   return count;
// }

//QS 02
// let vowelcount = (str) =>{
//   let count = 0;
//   for (let val of str) {
//     if (val === "a" ||
//       val === "e" ||
//       val === "i" ||
//       val === "o" ||
//       val === "u") {
//       count++;
//     }
//   }
//   return count;
// }



//Foreach loop in Arrays
 //change in original array

  //  let arr = [1, 2, 3, 4, 5];

  //  arr.forEach((val) =>{
  //   console.log(val);
  //  })


  //  let arr = [1, 2, 3, 4, 5];

  //  arr.forEach(function print(val){
  //   console.log(val);
  //  })

// note this is importent interview qs 
  // forEach  is our higher order function


  // let arr = [1, 2, 3, 4, 5, 6, 7];

  // arr.forEach((val) => {
  //   // let sque = val*val;// this is my solution 
  //   console.log(val*val);// and this is shada didi solution 

  // });


  

  //Map 
  //don't change in original array
// let arr = [1, 2, 3, 4, 5, 6];

// arr.map((val)=>{
//   console.log(val);
// })


//filter
 //don't change in original array
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let even = arr.filter((val) =>{
//   // return val % 2 === 0;
//   return val > 4;
// })

// console.log(even);


//Reduce

// const arr = [1, 5, 7, 4];

//  let output = arr.reduce((res, curr) =>{
//   // return res + curr;
//   return res > curr ? res : curr;
// })

// console.log(output);


// Qs 01 

// let arr = [87, 92, 64, 50, 98, 99];

// let output = arr.filter((val) =>{
//    return val > 90;
// })

// console.log(output);



// Qs 02 

// let n = prompt("enter a number :");

// let arr = [];

// for(let i = 1; i <= n; i++){
//   arr[i - 1] = i;
// }

// console.log(arr);

//  let sum = arr.reduce((res, curr) =>{
//    return res + curr;
// })

// console.log("sum = ", sum);

// let res = arr.reduce((res, curr) =>{
//   return res * curr;
// })

// console.log("res = ", res);