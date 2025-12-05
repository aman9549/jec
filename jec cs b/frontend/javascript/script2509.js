// alert("Hello world")

// console.log(2 + 2) 

// Signle line comment

/* 

This is 
my code

*/ 


// Variables 

/*

1.) var
2.) let
3.) const

*/


// // ---------- var ---------

// var a = 20; // dec
// // var a = 21; ✅ redeclare
// // a = 21 ✅ Update
// console.log(a);
// // Global

// // ---------- let ---------

// let b = 30;
// // let b = 31; ❌ redeclare
// //b = 31; ✅ Update
// console.log(b);
// // Block / local

// // ---------- const ---------

// const c = 40;
// // const c = 41; ❌ redeclare
// // c = 41; ❌ update
// console.log(c);
// // Block / local


// var a; // declation

// a = 20; // initialization


// const x = 10;
// console.log(x);

// var x;
// console.log(x)


// --------------- data types ----------------

/*

1.) Premitive 
2.) Non-Premitive


// ------------------------------  Premitive  ----------------------------


a) Number
b) String
c) Boolean
d) undefiend
e) null
f) BigInt
g) Symbol


// ---------------------------- Non Premitive ------------------------------


a) Array
b) Object
c) Functions

*/


// Number
let num = 200;
console.log(typeof num, num);

// String
let str = "Hello world"
console.log(typeof str , str);

// Boolean
let bool = true;
console.log(typeof bool , bool);

// undefiend
let un = undefined;
console.log(typeof un , undefined);

// null
let nu = null;
console.log(typeof nu , null);

// BigInt 
let bigIn = 12345673455678893n;
console.log(typeof bigIn, bigIn);

// Symbol
let sym1 = Symbol("Aman");
let sym2 = Symbol("Aman");
console.log(typeof sym1 , sym1);
console.log(typeof sym2 , sym2);

let name1 = "Aman";
let name2 = "Aman";

console.log(sym1 == sym2);
console.log(name1 == name2);


// -------------------- Non - Premitive ----------------


// Array
let arr = [1 , 2 , 3 , 4 , 5];
console.log(arr[3]);

// Object 
let obj = {
    name:"Aman",
    age : 27
}

console.log(obj);


// Function

function app(){
    console.log("Function print");
}

app()








