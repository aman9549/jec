const http = require("http");
const fs = require('fs');


const server = http.createServer((req, res) => {
  console.log(req.url);

  // if (req.url === "/home") {
  //   res.write("This is home page...");
  //   res.end();
  // }else{
  //   res.write("404 Page NOT found");
  //   res.end();
  // }

  fs.appendFile('./path.txt', `${req.url}\n` , 'utf-8' , ()=>{
    console.log(`Got request on path ${req.url}`);
  })



  switch (req.url) {
    case "/":
      res.end("This is home page");
      break;
    case "/about":
      res.end("This is About us page");
      break;
    case "/cotact":
      res.end("This is Contact page");
      break;
    case "/service":
      res.end("This is service page");
      break;
    case "/blog":
      res.end("This is Blog page");
      break;
    default:
      res.end("404 Page not Found...");
  }
});

// about , contact , service , blog ---- switch

// http://localhost:8000/

server.listen(8000, () => {
  console.log("Server is running on port", 8000);
});


// path.txt