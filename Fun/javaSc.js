/*let name =prompt("enter a number")
if(name%5==0)
{console.log("multipele of 5");
}
else{
console.log("not a multiple of 5");
}*/


//let grade= prompt("enter the grade")//
//let grade;
//if (grade >= 30 && grade <= 100) {
  //console.log("A")
//}
          /*elseif(grade>=80)
          {
          console.log("b");
          }
          elseif(grade>=70)
          {
          console.log("c");
           }
          elseif(grade>=50)
          {
          console.log("d");
          }
          elseif(grade>=30 && grade<=49)
          {
            console.log("e");
          }
          elseif(grade<=30)
          {
           console.log("fail");
          }*/
        // else{
         // console.log("fail");
         //}
  //loops in javascript
 // let a=10;
  //for(i=0;i<=a;i++){
 //  console.log(i);
  //}
  //console.log("loop has ended");

  //calculate the sum of 5
//let sum=0;
//for(let i=1;i<=5;i++)
  //{
  //sum=sum+i;
  //console.log(sum);
//}
 //for(let i=1;i<=5;i++){
//console.log("i=",i);//here i is a block scope variable
 //}//i dies when loop dies
 //if we have used var then i would have been alive

 //infinte loop in js
 //we should never do it in any program
 //require more resources
 //a loop that never ends
  //while loop -anything we can do in for loop we can also do in while loop
 // let i=1;//initization
  //while(i<=5){//condition
    //console.log(i);
    //i++;//updation
  //}
//do-while loop-loop will run one time for sure

//let i = 1;
//do {
  //console.log(i);
  //i++;
//}
//while (i <= 6);

//for of loop help in making loops in arrays and strings
// syntax- for(let val of strVar){
           // content
               //}
   /* for(let i=0;i<=100;i++)
    {
      if(i%2==0)
      {
      console.log(i)
      }
     
    }*/
  //guess a random number question in javascript
  
  //     let gameNum= 25;
  //  let UserNum=prompt("guess the number");
  //  while(UserNum!=gameNum)
  //  {
  //   UserNum=prompt("incorrect guess");//prompt alaways return a string
  //  }
  //  console.log("congrats,you have entered the correct number");
  function palidrome(){
    let str=prompt("enter a word")
    if(str == null)
    console.log("no datas entered")
    let  rev =""; 
    for(let i =str.lenght-1;i>=0;i--)
    rev += str[i]
    if(rev==str)
    console.log("palindrome")
    else
    console.log("not palindromme")
    }
    
    console.log(palidrome())
    