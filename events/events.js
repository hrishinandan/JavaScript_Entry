//  let buttn1=document.querySelector("buttn1")
// buttn1.onclick = () => {      
//     console.log("btn was clicked");
//       let a=25;
//       a++;
//      console.log(a);//26
//   }
// event object
// it is special event that has details about events
//all event handlers have access to the event object's
//properties and methods

 // node.event=(e)=>{
   //handle here   
    //}
//eg:e.target,e.clientX,e.clientY

// buttn1.onclick = (e) => {
//     console.log(e);
// }


//Event listeners
//for one event there are multiple event handlers
let but3=document.querySelector("#but3");
but3.addEventListener("click",() => {
     console.log("button was clicked");
     alert("button clicked");
});
let div=document.querySelector("div");


let but4=document.querySelector("#but4")
let body= document.querySelector("body")
let currentMode="light";
 but4=addEventListener("click",() => {
  if(currentMode=="light")
   {
     currentMode="dark"
     body.classList.add("dark")
     body.classList.remove("light")
    }
    else{
     currentMode="light"
     body.classList.add("light")
     body.classList.remove("dark")
    }});
