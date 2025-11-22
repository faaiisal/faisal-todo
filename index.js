import express from "express";
import { homePage } from "./controllers/home.js";
const app = express();

// 1. Set EJS as templating engine
app.set("view engine", "ejs");

// 2. Serve static files
app.use(express.static("public"));

// 3. Routes
app.get("/", (req, res) => {
    res.render("index", { title: "Welcome to our ToDo App", name: "Tareq" });
});

// app.get("/", homePage);

app.get("/about", (req, res) => {
    res.render("about", { title: "About Us" });
});

// 4. Start server
app.listen(3000, () => console.log("Server running on port 3000"));