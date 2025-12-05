console.log("Spread and Rest Operator");


// let arr = [1 , 2 , 3 , 4 , 5]
// console.log(...arr);

// let arr1 = [6 , 7 , 8 , 9 , 10];

// console.log([...arr , ...arr1]);


// let nums = [10 , 10 , 10 , 10, 10 , 10 , 70]

// function add(...numers){

//     let result = numers.reduce((acc , curr)=>{

//         console.log(acc , curr);
        

//             return acc + curr;

//     })

//     return result;

// }


// console.log(add(...nums));



let obj = {

    name : "Aman",
    age:27

}


const {name , age} = obj;

console.log(name);


