// Arrays in JS
// Arrays is mutable
// Create Arrays 
// Collection of item 

// let marks = [95, 89, 78, 67, 50];
// console.log(marks);
// console.log(marks.length);

// let herose = ["iroman", "thor", "hulk", "spiderman", "shaktiman", "antman"];
// console.log(herose);

// Arrays indices
// let marks = [95, 89, 78, 67, 50];

// console.log(marks[0],marks[1],marks[2],marks[3],marks[4]);

// Looping over an Arrays

// let herose = ["iroman", "thor", "hulk", "spiderman", "shaktiman", "antman"];
//For of
// for(let val of herose){
//     console.log(val);
// }

//For loop

// for(let i = 0; i < herose.length; i++){
//     console.log(herose[i]);
// }


// let prectice Qs1

// let marks = [85, 97, 44, 37, 76, 60];

// let sum = 0;

// for(let val of marks){
//     sum += val;
// }

// let avrg = sum / marks.length;
// console.log(`avrage marks is = ${avrg}`);

// let prectice Qs2

// let items = [250, 645, 300, 900, 50]

// let i = 0;


// for (let val of items) {
//     // console.log(`value at index ${i} = ${val}`);
//     let offer = val / 10;
//     items[i] = items[i] - offer;
//     console.log(`value after offer = ${items[i]}`);
//     i++;
// }


// let items = [250, 645, 300, 900, 50]

// for(let i=0; i<items.length; i++){
//     console.log(`item is = ${items}`);
//     let offer = items[i] / 10;
//     items[i] -= offer;
//     console.log(`value after offer = ${items[i]}`);
// }


// Arrays method

// Push() : add to end
//Pop()  : delet from end & return
//toString() : converts array to  string
//concat() : joins multiple arrays & returns result
//unshift() : add to start 
//shift()  : delet from start & return
// slice() : return a pice of the arrays
    //  slice(startIdx, endIdx)

// splice() : change original Array(add, remove, replace)
    //  splice(startIdx, deletIdx, newIdx)


//push()
// let fruite = ["apple", "banana", "litchi", "tomato"];
// fruite.push("potato", "mango");
// console.log(fruite);



// Pop()
// let fruite = ["apple", "banana", "litchi", "tomato"];
// console.log(fruite);
//  let deleted = fruite.pop();
//  console.log(fruite);
// console.log("Deleted", deleted);



//toString
// let fruite = ["apple", "banana", "litchi", "tomato"];
// console.log(fruite);
// console.log(fruite.toString());



//concat
// let fruite = ["apple", "banana", "litchi", "tomato"];
// let food = ["burger", "pizza", "springroll"];
// let drink = ["cocacola", "pepsi", "fanta"];
// let result = fruite.concat(food, drink);
// console.log(result);


// //unshift
// let fruite = ["apple", "banana", "litchi", "tomato"];
// fruite.unshift("mango");
// console.log(fruite);


//shift
// let fruite = ["apple", "banana", "litchi", "tomato"];
// let deleted = fruite.shift();
// console.log(fruite);
// console.log("deleted =", deleted);


// slice
// let fruite = ["apple", "banana", "litchi", "tomato", "mango", "pizza", "burger"];
// console.log(fruite);
// console.log(fruite.slice(1, 5));


//splice
// let array = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// array.splice(2, 3, 1002, 1003);
// console.log(array);


// //Add Element
// array.splice(2, 0, 1001);
// console.log(array);


// //Delete Element
// array.splice(3, 1);
// console.log(array);

//Replace Element
// array.splice(3, 1, 1001)
// console.log(array);



//prectice Qs1

// let array = ["Bloomberg", "Microsoft", "Uber", "Googlr", "IBM", "Netflex"];
// console.log(array);
// // array.shift();
// // console.log(array);
// // array.splice(2, 1, "Ola");
// // console.log(array);
// array.push("Amazon");
// console.log(array);