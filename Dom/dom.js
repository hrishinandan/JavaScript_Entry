//window object represents an open window
//it is browsers object not js
//automatically created by browser
//it is a global objects with lots of
//properties&methods\
console.log(document.body);
//used in manipulating html codes
//we can make changes dynamically
//during the runtime of a program
//html caannot do these but javascript
//can do it
//dynamic manipulation of data in our webpage
console.log(document.body.childNodes);
//to make a change we have to access the elements
//when declare js property on the head tag
//then we cannot access the  body using js
//eg console.log(doc.body) this code will o/p =null
//  let heading=document.getElementsByClassName("hii");
//  console.log(heading)
//  let div= document.querySelector("div")
//  console.log(div)

//   let h2=document.querySelector("h2")
//   console.dir(h2)
// h2.innerText=h2.innerText+"from college"
// let para=document.querySelector("p")
// console.log(para.setAttribute("class","newpara"))
// div.style.backgroundColor="green";
let newButt = document.createElement("button"); //creates a new element
newButt.innerText = "click me!";
console.log(newButt);
let div = document.querySelector("div");
div.append(newButt);
let Textbox = document.createElement("textarea");
console.log(Textbox);
let div2 = document.querySelector("div");
div.prepend(Textbox);
//creating new heading without touching  html code
let newHead= document.createElement("HI")
newHead.innerHTML="<i>Hi,I the New Heading</i>"
document.querySelector("body").prepend(newHead);


function newEle(){
    const newEle=document.querySelector("ul")
    const newNO=document.createElement("li")
     newNO.innerText="item1111"
   newEle.append(newNO)
    }
