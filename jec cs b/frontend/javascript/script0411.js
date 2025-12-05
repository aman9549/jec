// // ------- Math ------

// // const num = 20.9;

// // console.log(Math.random() * 1000);
// // console.log(Math.floor(num));
// // console.log(Math.ceil(num));
// // console.log(Math.round(num));
// // console.log(Math.floor(Math.random() * 1000));

// // abs , pow , sign , trunc , sqrt



// // ----- Callback Function ------


// // function greet(name , cb){
// //     console.log("Hi",name);
// //     cb();
// // }

// // function sayBye(){
// //     console.log("Bye bye");
    
// // }


// // function gm(){
// //     console.log("Good morning");
    
// // }

// // greet("Aman", gm)

// // ------- Promise ----------


// const friend = new Promise((res , rej)=>{

//     let meeting = true;

//     if(meeting){
//         res("Hey i am coming")
//     }else{
//         rej("Sorry i am not coming")
//     }
// });

// friend
// .then((response)=>{
//     console.log(response);
// })
// .catch((error)=>{
//     console.log(error);
    
// })
// .finally(()=>{
//     console.log("Nice friend");
    
// })


//  3 , 5 , 8



const pro = new Promise((res, rej)=>{

    let token = Math.floor(Math.random() * 10);

    if(token === 3 || token === 5 || token === 8){
        res("Here is ur treat...")
    }else{
        rej("Sorryy...")
    }

})


pro.then((response)=>{
    console.log(response);
})
.catch((error)=>{
    console.log(error);
})
.finally(()=>{
    console.log("Always run....");
    
});
