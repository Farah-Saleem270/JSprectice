// async await >> Promise chain >> callback hell

// callback
// synchronous
// console.log("one");//same ways from run
// console.log("two");
// console.log("three");




//asynchronus
// function hello(){
//     console.log("hello");
// }
// setTimeout(hello, 4000)//timeout ; 2s = 2000ms

// console.log("one");
// console.log("two");

// setTimeout( () => {
//     console.log("hello");
// }, 4000)

// console.log("three");
// console.log("four");


// callbacks
// function sum(a, b){
//     console.log(a + b);
// }
// function calculator(a, b, sumCalback){
//  sumCalback(a, b);
// }

// calculator(1, 2, sum);


// callback hell
//nesting
// let age = 19;
// if (age >= 18) {
//     if (age >= 60) {
//         console.log("senior");
//     } else {
//         console.log("middle");
//     }
// } else {
//     console.log("child");
// }


// for (let i = 0; i < 5; i++) {
//     let str = "";
//     for (let j = 0; j < 5; j++) {
//         str = str + j;
//         console.log(i, str);
//     }
// } 


// function getData(dataId, getNextData){
//    setTimeout(() =>{
//      console.log("data = ", dataId)
//      if(getNextData){
//         getNextData();
//      }
//    },3000);
// }


function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId);
            resolve("success");
        }, 3000);
    });
}


//Async-await

// async function getAllData() {
//     console.log("getting data1......");
//     await getData(1);
//     console.log("getting data2......");
//     await getData(2);
//     console.log("getting data3......");
//     await getData(3);
//     console.log("getting data4......");
//     await getData(4);
// }

// IIFE

(async function () {
    console.log("getting data1......");
    await getData(1);
    console.log("getting data2......");
    await getData(2);
    console.log("getting data3......");
    await getData(3);
    console.log("getting data4......");
    await getData(4);
})();



//Promise chain
// getData(1).then((res) => {
//     console.log(res);
//     getData(2).then(() => {
//         console.log(res);
//     })
// })


// getData(1).then((res) => {
//     return getData(2);
// }).then((res) => {
//     return getData(3);
// }).then((res) => {
//     console.log(res);
// });


//bad coding callback hell
// getData(1, () => {
//   console.log("getting data2.........");
//   getData(2, () => {
//     console.log("getting data3.........");
//     getData(3, () => {
//       console.log("getting data4.........");
//       getData(4);
//     });
//   });
// })


//promises

// let promise = new Promise((resolve, reject) => {
//   console.log("I'm a promise");
//    reject("some error");
//   // resolve("Sucucess");

// })


// const getPromise = () => {
//  return new Promise((resolve, reject) => {
//     console.log("I'm a promise");
//     // reject("some error");
//     resolve("Sucucess");

//   });
// };


// let promise = getPromise();
// promise.then((res) => {
//   console.log("promise fulfiled",res);
// });

// promise.catch((err) => {
//   console.log("rejected" ,err);
// })


// promise chaining


// function asyncFunc1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data1");
//             resolve("success");
//         }, 4000)
//     })
// }

// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2");
//             resolve("success");
//         }, 4000)
//     })
// }



// console.log("fetching data1.......");
// let p1 = asyncFunc1();
// p1.then((res) => {
//     console.log("fetching data2.......");
//     let p1 = asyncFunc2();
//     p1.then((res) => {

//     });
// });


// // console.log("fetching data2.......");
// // let p2 = asyncFunc2();
// // p2.then((res) => {
// //     console.log(res);
// // })



// async await function

// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("weather data");
//             resolve(200);
//         },2000)
//     });
// }


// async function getWeatherData() {
//     await api();//1st
//     await api();//2st
// }