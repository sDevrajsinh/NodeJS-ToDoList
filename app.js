const express = require("express");
const path = require("path");
const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

// Dummy Task Data
let tasks = [
    { id: 1, title: "Buy Groceries", description: "Milk, Bread, Eggs" },
    { id: 2, title: "Study Node.js", description: "Finish Express CRUD" }
];

// Home Page -> Task List
app.get("/", (req, res) => {
    res.render("index", { tasks });
});

// Create Page Form
app.get("/create", (req, res) => {
    res.render("create");
});

// Create Task POST
app.post("/create", (req, res) => {
    const { title, description } = req.body;

    const newId = tasks.length + 1;

    tasks.push({ id: newId, title, description });

    res.redirect("/");
});

// Edit Page Form
app.get("/edit/:id", (req, res) => {
    const task = tasks.find((t) => t.id == req.params.id);
    res.render("edit", { task });
});

// Edit Task POST
app.post("/edit/:id", (req, res) => {
    const { title, description } = req.body;

    const task = tasks.find((t) => t.id == req.params.id);

    if (task) {
        task.title = title;
        task.description = description;
    }

    res.redirect("/");
});

// Delete Task + Auto ID Reorder
app.post("/delete/:id", (req, res) => {
    // Remove deleted task
    tasks = tasks.filter((t) => t.id != req.params.id);

    // Reassign IDs starting from 1
    tasks = tasks.map((task, index) => {
        return { ...task, id: index + 1 };
    });

    res.redirect("/");
});

// Start Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
