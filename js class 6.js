//Dom in JS

//  console.dir(document.body.childNodes[3]);
//  console.log(document.body);


// document.body.childNodes[3].innerText = "Farah";

//Dom manipulation

// document.getElementById("myid")
// document.getElementByclassName("myclass")
// document.getElementByTagName("p")
//document.querySelector("myId / myClass / tag")
//document.querySelectorAll("myId / myClass / tag")


// id
// let heading = document.getElementById("heading");
// let button = document.getElementById("myId");
// console.dir(button);

//class
// let headings = document.getElementsByClassName("heading");
// console.dir(headings);
// console.log(headings);


// tag's
// let parahs = document.getElementsByTagName("p");
// console.dir(parahs);


// querySelector
// let FirstEl = document.querySelector("p");//first element
// console.dir(FirstEl);

// let AllEl = document.querySelectorAll("p");//all element
// console.dir(AllEl);



//DOM manipulation 
//Properties

//.tagName : returns tag for element nodes
//.innerText : returns the text content of the element and all its children
//.innerHTML : returns the plain text or HTML contents in the element 
//.textContent : returns textual content even for hidden elements

// tagName
// let button = document.querySelector("#myId");
// console.dir(button);


// console.dir(document.body.lastElementChild);
// console.dir(document.body.firstElementChild);


//innerText and innerHTML
// let div = document.querySelector("div");
// console.dir(div);
// console.log(div.innerText);//its give only div text
// console.log(div.innerText = "abd");// this will change div text
// console.log(div.innerHTML);//its give  div text and tags

//textContent
// let heading = document.querySelector("h1");
// console.dir(heading.innerText);//it will not show from innerText
// console.dir(heading.textContent);//it will show now from textContent


// prec Qs 01

// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText += " from apna college student";//this is short away
// h2.innerText =h2.innerText + " from apna college student";//this is some tough away


//prec Qs 02
// let divs = document.querySelectorAll(".box");
// //this is good away
// let idx = 1;
// for(let div of divs){
//     div.innerText = `div1 ${idx}`;
//     idx++;
// }
//this basic away
// divs[0].innerText = "div1";
// divs[1].innerText = "div2";
// divs[2].innerText = "div3";



//DOM malipulation

//Attributes

//getAtteribute(attr)//to get the attribute value
// setAttribute(attr, value)//to set attribute val th

//get attribute
// let div = document.querySelector("div");
// console.log(div);
// let id = div.getAttribute("id");
// console.log(id);

// let para = document.querySelector("p");
// console.log(para.getAttribute("class"));//get Attribute


//set attribute
// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "myclass"));//get Attribute


//style
// let div = document.querySelector("div");
// console.log(div.style.background = "purple");
// div.style.fontSize = "20px";
// div.style.visibility = "hidden";


// insert Elements

// let el = document.createElement("div");
//.node.append(el)//adds at the end of node (inside)
//.node.prepend(el)//adds at the start of node (inside)
//.node.before(el)//adds before the node (outside)
//.node.after(el)//adds after the node (outside)

//delete Element

//.node.remove()//remove the node


// let newbtn = document.createElement("button");
// newbtn.innerText = "Click me!";
// console.log(newbtn);
// let div = document.querySelector("div");
// div.append(newbtn);
// let div = document.querySelector("div");
// div.prepend(newbtn);
// let div = document.querySelector("div");
// div.before(newbtn);
// let div = document.querySelector("div");
// div.after(newbtn);

// let p = document.querySelector("p");
// p.after(newbtn);

// let newheading = document.createElement("h1");
// newheading.innerHTML = "<i> hey i'm new</i>";

// document.querySelector("body").prepend(newheading);


// let para = document.querySelector("p");
// para.remove(para);

// newheading.remove();



// prectice Qs 01

// let btn = document.createElement("button");
// btn.innerText = "Click me";
// btn.style.backgroundColor = "red";
// btn.style.color = "white";
// document.querySelector("body").append(btn);


// // prectice Qs 02
// let para = document.querySelector("p");
// para.classList.add("newclass");