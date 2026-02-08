// useCallback, promises and async and await

// callback hell

// function task1(callback){
//     setTimeout(()=>{
//      console.log("task 1 executed");   
//     }, 0)
//     callback();
// }
// function task2(callback){
//     setTimeout(()=>{
//      console.log("task 2 executed");   
//     }, 0)
//     callback();
// }
// function task3(callback){
//     setTimeout(()=>{
//      console.log("task 3 executed");   
//     }, 0)
//     callback();
// }
// function task4(callback){
//     setTimeout(()=>{
//      console.log("task 4 executed");   
//     }, 0)
//     callback();
// }

// task1(()=>{
//     task2(()=>{
//         task3(()=>{
//             task4(()=>{
//                 console.log("all task are completed")
//             })
//         })
//     })
// })

// -------------------------

// Promise func

// const myPromise = new Promise((resolve, reject)=>{
//     let flag=true;
//     if(flag){
//         resolve('promise is resolve')
//     }else{
//         reject("my Promise is reject")
//     }
// })
// myPromise.then((result)=> console.log(result)).catch((error)=>console.log(error))

// --------------

// function task1() {
//   return new Promise((resolve) => {
//     console.log("task1")
//     resolve()
//   })
// }

// function task2() {
//   return new Promise((resolve) => {
//     console.log("task2")
//     resolve()
//   })
// }

// function task3() {
//   return new Promise((resolve) => {
//     console.log("task3")
//     resolve()
//   })
// }

// function task4() {
//   return new Promise((resolve) => {
//     console.log("task4")
//     resolve()
//   })
// }


// task3()
//   .then(() => task4())
//   .then(() => task1())
//   .then(() => task4())
//   .then(() => {
//     console.log("all tasks are completed")
//   }).catch((error)=>console.log(error)
//   );


// //   🚀 PRO LEVEL (async / await – interview favourite)
// async function runTasks() {
//   await task1()
//   await task2()
//   await task3()
//   await task4()
//   console.log("all tasks are completed")
// }
// runTasks()



// Promise chaining

function getUser(){
    return Promise.resolve();
}

function getDetels(name){
    return Promise.resolve(`My name is ${name}`);
}

function getOrder(order){
    return Promise.resolve(`Order is ${order}`);
}

getUser()
  .then(user => getDetels("Ravi"))
  .then(details => getOrder("book"))
  .then(console.log)
  .catch(console.error);
