const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/tasteoftamilnadu")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Food Schema
const foodSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    image: String
});

// Food Model
const Food = mongoose.model("foods", foodSchema);

// Home API
app.get("/", (req, res) => {
    res.send("Taste of Tamil Nadu Backend Running...");
});

// Foods API
app.get("/foods", async (req, res) => {
    const foods = await Food.find();
    res.json(foods);
});

// Server
app.listen(5000, () => {
    console.log("Server Started");
});