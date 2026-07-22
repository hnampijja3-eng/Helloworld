//1.dependencies
console.log("Hello, World!");
const express = require("express");
const path = require("path");
require('dotenv').config();
const PORT = process.env.PORT || 3000;

//2.instantiation
const app = express();

//3.configuration
app.set("view engine", "html");

//4.middleware
//middleware to purse form data from the request body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//Time logger for all
//app.use('/home', (req, res, next) => {
//console.log('A new request received at ' + Date.now());
//next();
//});

//5.routers
//Structure of arouter
//app.METHOD((PATH, HANDLER ));
//routing
//routing
app.get("/", (req, res) => {
  res.send("Homepage-hi");
});

app.get("/about", (req, res) => {
  // new
  res.send("About page");
});

app.get("/contact", (req, res) => {
  // new
  res.send("Contact page");
});
app.use((req, res, next) => {
  console.log("A new request received at " + Date.now());
  next();
});
app.post("/contact", (req, res) => {
  // new
  res.send("Contact form submitted");
});

app.put("/contact", (req, res) => {
  // new
  res.send("Contact form updated");
});

app.delete("/contact", (req, res) => {
  // new
  res.send("Contact form deleted");
});

//serving form.html file
app.get("/signup", (req, res) => {
  res.sendFile(__dirname + "/form.html");
});
app.post("/signup", (req, res) => {
  console.log(req.body);
  res.send("Form submitted successfully!");
});

app.use((req, res) => {
  res.status(404).send("Oops! Route not found.");
});

//set view engine to pug
app.set("view engine", "pug");
 //specify the view engine
app.set("views", path.join(__dirname, "views")); //specify the views directory

//always the last line file
//6.bootstrapping the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
