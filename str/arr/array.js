
//let a=[34,54,67,54];
// console.log(a);
// console.log(a.length);
// console.log(a[1]=44);//arrays are mutable 
// for(let i=0;i<a.length;i++)
// {
//     console.log(a[i])
// }
//for(let a1 of a){
 //   console.log(a1);
//}//values are printed individually
//qn
//for a given array with marks of students
//->[85,97,44,37,76,60] find the average mark oof the class
// let arr =[85,97,44,37,76,60];
// let sum=0;
// for(let val of arr){
//     sum+=val;
// }
// console.log(sum)
// let avg = sum/arr.length;
// console.log(avg)
//let res= arr[0]+arr[1]+arr[2]+arr[3]+arr[4]+arr[5];
//let res2=res/6;
//console.log(res2)


//prices of 5 items ->[250,645,300,900,50]
//all have offer of 10% off them
//change the array to store final price after applying offer
//  let item=[250,645,300,900,50];
//let i=0;
// for(let val of item){
//     let offer=val/10;
//     item[i]=item[i]-offer;
//     console.log(`value after offer =${item[i]}`)
//      i++;
// }
// for(let i=0;i<=item.length;i++){
//     let offer=item[i]/10;
//     item[i]-=offer;
// }
// console.log(item)
let a=[10,20,30,40]
//a.push(50);//pushes 50
//a.pop();//pops 50

let b=[70,80]
let c=a.concat(b);
//console.log(c);
//a.unshift(35);
//console.log(a)

//console.log(a.slice(0,2));
console.log(a.splice(2,2,101,102))
let a2=[10,20,30]
console.log(a)



