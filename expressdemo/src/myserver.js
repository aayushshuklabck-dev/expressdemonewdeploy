const express = require("express");

const portno = 8000;

// get -- get the data
// post -- add new data
// put  -- update data
// delete -- delete data
// patch

var app = express(); // Creates an Express application.

app.get("/", (req, res) => {
  res.write("Welcome ....");
  // method signals that no more data will be written to the Writable
  res.end();
});

app.get("/home", (req, res) => {
  res.send("Hello from home page"); // send a response
});
// starting server to listen
app.listen(portno, () => {
  console.log(`Server is running in port no = ${portno}`);
});
