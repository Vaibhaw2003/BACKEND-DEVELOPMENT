const express = require("express");
const mongoose = require("mongoose");
const app = express();

const userModel = require("./usermodel");

app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/mydatabase")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("MongoDB Error:", err));

// Home route
app.get("/", (req, res) => {
    res.send("From backend server");
});

// CREATE
app.get("/create", async (req, res) => {
    try {
        let created = await userModel.create({
            name: "harsh singh",
            email: "harsh@gmail.com",
            username: "flutter video"
        });

        res.send(created);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// UPDATE
app.put("/update", async (req, res) => {
    try {
        let userupdate = await userModel.findOneAndUpdate(
            { name: "harsh singh" },
            { name: "vaibhaw singh" },
            { new: true }
        );

        res.send(userupdate);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// READ
app.get("/read", async (req, res) => {
    try {
        let users = await userModel.find();
        res.send(users);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// DELETE
app.delete("/delete", async (req, res) => {
    try {
        let userdelete = await userModel.findOneAndDelete({
            name: "harsh singh"
        });

        res.send(userdelete);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
