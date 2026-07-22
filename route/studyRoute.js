const express = require("express");
const path = require("path");
const app = express();

//set view engine to pug
app.set("view engine", "pug");
  //specify the view engine
  app.set("views", path.join(__dirname, "views")); 

  //Render route
  app.get("/", (req, res) => {
    res.render("index", { user: { name: "Harriet", isAdmin: true } });
  });
  app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
  });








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
console.log('A new request received at ' + Date.now());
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
