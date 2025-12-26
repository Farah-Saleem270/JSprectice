// Loops in JS

// For loop

// for(let i = 1; i <= 5; i++){
//       console.log("i =", i);
// }



// let sum = 0;
// let n = 5;


// for(let i=1; i<=n; i++){
//     sum = sum + i; //sum = 15;
// }

// console.log("sum =" , sum);
// console.log("loop is ended");



// while loop

// let i = 1;
// while(i<=5){
//     console.log("Code with Farah");
//     i++;
// }


// do while loop

// let i = 1;

// do {
//     console.log("i =", i);
//     i++;
// } while(i <=5);


// for-of loop

// let str = "CodewithFarah";

// let size = 0;
// for(let val of str) {
//     console.log("val =", val);
//     size++;
// }

// console.log("size =", size);


// for in loop

// let student ={
//     name : "farah",
//     age : 24,
//     cgba : 8.7,
//     isPass : true,
// };

// for (let key in student){
//     console.log("key =",key,  "value", student[key]);
// }

// prectice qs1


// for(let num =0; num<=100; num++){
//     if(num%2 === 0){// even number
//         console.log("num=",num);
//     }
//  }

// prectice Qs 2

// let gameNum = 25;

// let userNum = prompt("Guess the game number :");

// while(userNum != gameNum){
//    userNum = prompt("you Guess the wrong number Guess again :");
// }

// console.log("congratulation , you entered the right number");


// strings in JS
// Strings is inmutable is JS

// create strings

// let str = "CodewithFarah";
// let str2 = 'Farah';

// strings length

// str.length

// string indices

// console.log(str[8]);//F


// template Literals
// let specialstring = `this is temlate literal`;

// console.log(specialstring);

//  //Example

// let obj = {
//     item : "pen",
//     price : 10,
// };
// let output = (`the cost of ${obj.item} is ${obj.price} rupess`);
// console.log(output);

// console.log("the cost of", obj.item, "is",obj.price, "rupess");

// console.log("Code\tFarah");//Tab space
// console.log("Code\nFarah");//Next line


// strings Methods in JS

// str.toUpperCase()

// str.toLowerCase()

// str.trim()//removes Whitespaces

// str.slice(start, end?)//returns part of string

// str.concat(str2)//joins str2 with str1

// str.replace(searchVal, newVal)

// str.charAt(idx)

// let str = "CodewithFarah";

// console.log(str.toUpperCase());
// console.log(str.toLowerCase());

// let str = "       Code with Farah       ";

// console.log(str.trim());

// let str = "12345678";

// console.log(str.slice(2,7));//34567

// let str1 = "Codewith"
// let str2 = "Farah"

// let result = str1.concat(str2);
// console.log(result);

// console.log(str1.concat(str2));

// let str = "Hello";
// let str1 = "Hellololololo";

// console.log(str.replace("H", "Y"));//Yello
// console.log(str1.replaceAll("lo", "p"));//Helppppp


// let str = "ILoveJS";

// console.log(str.charAt(5));//J


// prectice Qs

// let userNum = prompt("Enter your Full Name");
// let result = "@" + userNum  + userNum.length

// console.log(result);