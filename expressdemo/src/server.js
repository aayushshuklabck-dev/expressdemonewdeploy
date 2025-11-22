const express = require("express");

const data = require("../MOCK_DATA.json");

const portno = 8000;

const app = express();
// Returns middleware that only parses json and only looks at requests
// where the Content-Type header matches the type option.
app.use(express.json()); // adding middleware
// for using middleware  we have  call use()

app.get("/api/users", (req, res) => {
  return res.json(data);
});

app.get("/users", (req, res) => {
  const response = ` <ul>  ${data
    .map((user) => `<li> ${user.email}  </li>`)
    .join("")}  </ul>`;

  res.send(response);
});

app.get("/api/users/:id", (req, res) => {
  // req.params.parammetername
  const userid = Number(req.params.id); // typecasting  because data in string format by default
  const user = data.find((user) => user.id === userid);
  return res.json(user);
});

app.get("/profile/:name", (req, res) => {
  res.send("<h2> Welcome user </h2>" + req.params.name);
});

app.post("/api/adduser", (req, res) => {
  console.log(req.body); // getting data from request body
  return res.json({
    msg: req.body.user + " added successfully",
  });
});

// app.get("*", (req, res) => {
//   // res.status(404);
//   return res.status(404).json({
//     Message: "Page Not Found",
//   });
// });

app.get("/api/about", (req, res) => {
  let params = req.query; // it will return object having query params
  let teckstack = ["c++", "node js", "react", "mysql"];
  console.log(params);
  console.log("User Name is : ", params.uname); // uname and bio are params send in request
  console.log("Bio :", params.bio);
  return res.json({
    username: params.uname,
    bio: params.bio,
    expert: teckstack,
  });
});
// login url take username , password
// if user is aayush and password is 1234 in login page show msg valid use
// if any other user than show invalid username or password in login page
app.listen(portno, () => {
  console.log(`Server is running in port no ${portno}`);
});
