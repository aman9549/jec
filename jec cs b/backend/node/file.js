const fs = require('fs');

//fs.writeFileSync('./data.txt', "This is my second data", "utf-8"); // for creating file
// fs.appendFileSync('./data.txt' , "This is my 6 data\n", "utf-8");
// let result = fs.readFileSync('./name.txt', "utf-8")
// console.log(result);

// fs.unlinkSync('./data.txt');

let info = "This is my Async data";
fs.writeFile('./data.txt', info ,"utf-8" , (err)=>{

    if(err){
        console.error("Error in this file", err);
    }else{
        console.log("File created");
    }
})

// read , append , unlink