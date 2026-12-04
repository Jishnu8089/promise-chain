//PROMISE CHAINING
// function  getuser(){
//     return new Promise((resolve)=>{
//         setTimeout(()=> resolve("Jishnu"),1000);
//     });
// }
// function getUserDetails(username){
//     return new Promise((resolve)=>{
//         setTimeout(()=> resolve(`${username} is a devoloper`),1000)
//     });
// }
// function getUserAge(UserDetails){
//     return new Promise((resolve)=>{
//         setTimeout(()=> resolve(`${UserDetails},age 25`),1000)
//     });
// }
// getuser()
// .then((name)=>{
//     console.log(name);
//     return getUserDetails(name);
// })
// .then((details)=>{
//     console.log(details);
//     return getUserAge(details);
// })
// .then((finalResult)=>{
//     console.log(finalResult);
// })
// .catch((error)=>{
//     console.log("Error :",error);
// });