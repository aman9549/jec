/*

if(condition){

    // Statement

}


*/

// let javascript = !true;

// if(javascript){

//     console.log("Javascipt is a scripting language");

// }else{
//        console.log("Javascipt is not a scripting language");
// }




let age = 36;


if(age < 18){
    console.log("Teenager");
}else if(age <= 35){
    console.log("Adult");
}else{
    console.log("Old age");
}


/*

marks is less then 35 = fail
marks is greater then 35 but less then 45 = third division
marks is greater then 45 but less then 60 = second division
marks is greater then 60 but less then 80 = first division
marks is greater then 80 = Merit
*/


// let marks = 89;


// if(marks < 35){
//     console.log("Fail");
// }
// else if(marks >= 35 && marks < 45){
//     console.log("Third");
// }
// else if(marks >= 45 && marks < 60){
//     console.log("Second");
// }else if(marks >= 60 && marks < 80){
//     console.log("First");
// }else{
//     console.log("Merit");
    
// }




// Switch case

let day = Number(prompt("Enter number btwn 1 to 7"));

switch(day){

    case 1 :
        console.log("Today is Monday");
    break;    
    case 2 :
        console.log("Today is Tuesday");
    break;    
    case 3 :
        console.log("Today is Wednesday");
    break;    
    case 4 :
        console.log("Today is Thursday");
    break;    
    case 5 :
        console.log("Today is Friday");
    break;    
    case 6 :
        console.log("Today is Saturday");
    break;    
    case 7 :
        console.log("Today is Sunday");
    break;       

}


/*

Create a JavaScript program that accepts a grade letter (A, B, C, D, F) and prints a human-readable remark:

A → Excellent

B → Good

C → Average

D → Below Average

F → Fail


03/10/25

Snehdeep
kirti
tanmay
rashi
aparna
rohit
shreyansh
pulkit
mumal

*/