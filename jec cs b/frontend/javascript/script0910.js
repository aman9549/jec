// /*
// Types of Functions

// 1.) pure function / function declaration
// 2.) function expression
// 3.) arrow function
// 4.) annonymous function
// 5.) IIFE function


// */

// // ------ Pure function ---------

// function app() {
//   // statement
// }

// app();

// //  ------------ function expression ----------

// // const sum = function(a , b){
// //     return a + b;
// // }

// // console.log(sum(10 , 2));

// // Arrow Function / Fat arrow function

// // const add = (a , b) =>  a + b;

// // console.log(add(10 , 3));

// // IIFE

// // (function Jec(){
// //     console.log("IIFE");

// // })()

// // ------------- Array ---------------

// let arr = [1, 2, 3, 4, 5];
// let arr1 = ["Aman", "Karan", "Vishal"];

// // console.log(arr.concat(arr1));
// // console.log(arr.push(10));
// // console.log(arr.pop());
// // console.log(arr);

// // console.log(arr.shift());
// // console.log(arr);
// // console.log(arr.unshift(2, 3, 4));
// // console.log(arr);

// let arr2 = [
//   "samsung",
//   "apple",
//   "xaiomi",
//   "vivo",
//   "oppo",
//   [
//     "mac",
//     "hp",
//     "lenovo",
//     "acer",
//     "asus",
//     ["burger", "pizza", "momos", "chaap", "chilli potato"],
//   ],
// ];


// console.log(arr2.flat(Infinity));



// let arr = [1, 2, 3, 4, 5, 6 , 7 , 8];

// console.log(arr.splice(2,6));

// console.log(arr);


// HOF (Higher Order Function)

let arr = [1, 2, 3, 4, 5, 6 , 7 , 8];

// ------ map -------

// let result = arr.map(function(item , i){
//         return item * 2;
// })

// console.log(result);


// let result = arr.filter((item) => {
//     return item % 2 == 0 
// })

// console.log(result);


// ----------- reduce ----------


console.log(arr);

let result = arr.reduce((acc , curr)=>{

    console.log(`Acc ${acc} + Curr ${curr} = ${acc + curr}`);
    

    return acc + curr
}, 10);

// console.log(result);



// let name = "Karan";

// console.log(`My name is ${name}`);
// console.log("My name is " + name);



/*

2 x 1 = 2
2 x 2 = 4
 |
 |
 |
2 x 10 = 20 


*/








