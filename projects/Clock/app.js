const hrs=document.querySelector("#hour")
const min=document.querySelector("#Min")
const sec=document.querySelector("#sec")
setInterval(() =>{

const currentTime=new Date()


hrs.innerHTML=  currentTime.getHours()   
if (currentTime.getHours()<10){
    hrs.innerHTML="0"+currentTime.getHours()}

    min.innerHTML=currentTime.getMinutes()
if (currentTime.getMinutes()<10){
    min.innerHTML="0"+currentTime.getMinutes()}
    
    sec.innerHTML=currentTime.getSeconds()
if (currentTime.getSeconds()<10){
    sec.innerHTML="0"+currentTime.getSeconds()}
  },1000)
