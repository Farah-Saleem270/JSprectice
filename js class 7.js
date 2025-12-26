//events in JS

//mouse event (click, double click etc...)
//keybord event (keypress, keyup, keydown)
//form event (submit etc..)
// print event & many more 



// let btn1 = document.querySelector("#btn1");
// btn1.onclick = () => {
//     console.log("btn1 was clicked");
// }

// Event Object

// let btn1 = document.querySelector("#btn1");
// btn1.onclick = (evt) =>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX);
//     console.log(evt.clientY);
// }

// let div = document.querySelector("div");
// div.onmouseover = (evt) =>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX);
//     console.log(evt.clientY);
// }

//Event Listeners

//node.addEventListener(event,callback)
//node.removeEventListener(event,callback)

// let btn1 = document.querySelector("#btn1");
// btn1.addEventListener("click", () => {
//     console.log("button was clicked");
// })


// btn1.addEventListener("click", (evt) => {
//     console.log("button was clicked");
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX);
//     console.log(evt.clientY);
// })

//remove event listener
// let btn1 = document.querySelector("#btn1");
// btn1.addEventListener("click", () =>{
//     console.log("button1 was clicked - handler1");
// })

// btn1.addEventListener("click", () =>{
//     console.log("button1 was clicked - handler2");
// })

// const handler3 = () =>{
//     console.log("button1 was clicked - handler3");
// }
// btn1.addEventListener("click", handler3);

// btn1.removeEventListener("click", handler3);


// btn1.addEventListener("click", () =>{
//     console.log("button1 was clicked - handler4");
// })

//prectice Qs01

let btn = document.querySelector("#btn");
let bd = document.querySelector("body");

let colormode = "light";
btn.addEventListener("click", () => {
 if(colormode === "light"){
    colormode = "dark";
    bd.style.background = "black";
 }else{
    colormode = "light";
    bd.style.background = "white";

 }
 console.log(colormode);
})
