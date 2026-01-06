const express = require("express");
const app = express();

// Set EJS as template engine
app.set("view engine", "ejs");

// To read form data
app.use(express.urlencoded({ extended: true }));

// Home page
app.get("/", (req, res) => {
    res.render("form");
});

// Handle form submission
app.post("/submit", (req, res) => {
    const name = req.body.username;
    res.send(`Hello ${name}, form submitted successfully!`);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
