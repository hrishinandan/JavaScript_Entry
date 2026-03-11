function myfun() {
  console.log("java script");
}
myfun(); //1st  function call
//function to create a sum of two numbers
//  function sumof(a,b)
//  {
//     console.log(a+b)
//  }
//  sumof(20,30);
// function sumof(x,y)
// {
//     s=x+y;
//     return s;
// }
// let val=sumof(20,30);
// console.log(val)

//arrow functions
// const arrowSum =(a,b)=>{
//     console.log(a+b);
// }
// arrowSum(55,33);
// function function1(a,e,i,o,u){
//     vowels="a,e,i,o,u"
//     return vowels
// }
// let val=function1(hello)
// console.log(val)
// function countVowels(str) {
//   let count = 0;
//   for (let char of str) {
//     if (
//       char == "a" ||
//       char == "e" ||
//       char == "i" ||
//       char == "o" ||
//       char == "u"
//     ) {
//       count++;
//     }
//   }
//   console.log(count);
// }
// countVowels("hello");

// const arrowVowels=(str)=>{
//     let count = 0;
//   for (let char of str) {
//     if (
//       char == "a" ||
//       char == "e" ||
//       char == "i" ||
//       char == "o" ||
//       char == "u"
//     ) {
//        count++;
      
//     }
//   }}
//   console.log(count);
let newbutton= document.createElement("button")
newbutton.innerText="click me!!!"
newbutton.style.backgroundColor="pink"
newbutton.style.color="black"
newbutton.style.height="40px";
newbutton.style.width="200px"
document.querySelector("body").prepend(newbutton)


let para=document.querySelector("p")
function greet(name="hrishnandan"){
  console.log(`hello,${name}`)
  }
greet();

function sqr(a){
  return a *= a;
}
let result=sqr(4)
console.log(result)


function EveOdd(a){
  if(a%2==0)
  return `even number ${a}`
  else
  return "odd"
}
let ee=EveOdd(82)
console.log(ee)


function sum(a,b){
  return a+b
}
console.log(sum(9,3))


function farhen(c){
  return `farh temparture= ${c*9/5+32}`
}
  console.log(farhen(95))