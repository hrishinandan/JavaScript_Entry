// let myPromise = new Promise((resolve,reject) => {
//     let foodDelivered =  true;

//     if(foodDelivered){
//         resolve("Food Arrived! ");
//     }
//     else{
//         reject("Order Cnacelled");
//     }

// });
// let doc 


// function  LearnCallbacks(callback) {
// setTimeout(() => {
// console.log("the callback is fetching")
// },2000);
// callback()
// }


// function done(){
//     setTimeout(() =>
//     {
//         console.log("callback fetched")
//     },5000)
// };

// LearnCallbacks(done)




// function getData(dataId,getNextData){
//     setTimeout(() => {
//         console.log("data",dataId)
//       if(getNextData){
//         getNextData();
//       }   
//     },2000)
// }

// getData(1,() =>{
//     console.log("gettingg data 2.....")
// getData(2,() =>{
//     console.log("gettinga data 3....")
//     getData(3,() =>{
//         console.log("gettinga data 4....")
//         getData(4,() =>{
//             console.log("gettinga data 5....")
//             getData(5,() =>{
//                 console.log("gettinga data 6....")
//                 getData(6)
//             });
//         });
//     });
// });
// });

// function fetchUser(callback) {
// setTimeout(() =>{
//     console.log("user data fetched")
//     callback({
//         name:"Hrishinandan",
//         user_id:"1",
//         age:"21"
//     });
// },2000);
// }

// function VerifyUser(user,callback)
// {
//     setTimeout(() =>{
//         if(user_id==1){
//             console.log("user is verified")
//         callback(user)}
//                else{
//         console.log("unable to detect the user")
//        }
//     },1000);
// }
// function fetchorder(user,callback) {
//     setTimeout(() =>{
//         console.log(`fetching orders for ${name}`)
//         callback(["order1","order2","order 3"]);
//     },2000);
//     }
                                           
//   function processorder(order,callback)                 
//    {
//     setTimeout(() =>{
//         console.log(`processing ${order}`)
//         callback(["food ordered sucessfully"]);
//     },2000);
//    }
    

//    fetchUser((user) =>{
//                  VerifyUser(user,(VerifedUser) =>{
//                             fetchorder(VerifedUser,(orders) =>{
//                                      processorder(order[0],(conformation)
//                             });
//                         });

                                                      
// const getPromise = () =>{
//     return new Promise((resolve,reject)=> {
//         setTimeout(() =>{
//         console.log("Iam a promise")
       
//         reject("an error occured")
         
//     },2000);
//     });
//     }
// let promise=getPromise();
// promise.catch(() =>{
    
//     setTimeout(()=>{
//     console.log(" Not promise fullfilled")
//     },4000)
// } );
// let promise1=getPromise();
// promise1.then(() =>{
    
//     setTimeout(()=>{
//     console.log(" promise fullfilled")
//     },4000)
// } );

function getData(dataId,getNextData){
    return new Promise((resolve,reject)  =>{
    setTimeout(() => {
         console.log("data",dataId)
        resolve();
         if(getNextData){
        getNextData();
       } 
    }, 3000);
    })
}


getData(1).then(()=>{
    console.log("getting data 2...")
  

    getData(2).then(()=>{
        console.log("getting data 2...")
         
   
        getData(3)
}) 
})