let box=document.querySelectorAll(".box1")//all boxes
let reset=document.querySelector(".reset")//reset-button 
let newGameBtn = document.querySelector("#new-btn");//new-button
let msgContainer=document.querySelector(".msg-container")
let msg=document.querySelector("#msg")//winner messege
let turn0=true;    //playerx ,player0

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],   
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () =>
{
    turn0=true;
    enableBoxes();
   msgContainer.classList.add("hide");

};

box.forEach((box) => {
   box.addEventListener("click",() =>{
    if(turn0){
        box.innerText="0";
        turn0=false;//after clicking once it becomes false
        //if we click once again the x is printed and value changes to true
    }else{
            box.innerText="X"
           turn0=true;      
          }
         box.disabled = true;
         checkWinner();
        });
    });
    const disableBoxes = () =>{
     for(let boxes of box){
         boxes.disabled=true;
     }
 }
 const enableBoxes = () =>{
    for(let boxes of box){
        boxes.disabled=false;
       boxes.innerText="";
    }
 }
    const showWinner = (winner) =>{
        msg.innerText=`winner is Player ${winner}`;
        msgContainer.classList.remove("hide");
        disableBoxes();
    }
    
    
    
    //to check if there  is a matching winning pattern
    const checkWinner = () => {
        for(let pattern of winPatterns){
        //   console.log(pattern[0],pattern[1],pattern[2]);
        //   console.log(
        //     box[pattern[0]].innerText,
        //     box[pattern[1]].innerText,
        //     box[pattern[2]].innerText  
        // )  
    let pos1Val=box[pattern[0]].innerText;
    let pos2Val=box[pattern[1]].innerText;
    let pos3Val=box[pattern[2]].innerText;
   if(pos1Val != "" && pos2Val!=="" && pos3Val!==""){
  if(pos1Val == pos2Val && pos2Val == pos3Val){  
   showWinner(pos1Val);

}}}
};
newGameBtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);


