const express = require("express");
const app = express();
const PORT = 8000;

app.get("/", (req, res) => {
  res.send("Heloo this is from express...");
});

app.get("/users", (req, res) => {
  res.json([
    {
      name: "Aman",
      age: 27,
      city: "Jaipur",
    },
    {
        name:"Pulkit",
        age:21,
        city:"Jaipur"
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server is running on PORT http://localhost:${PORT}`);
});
