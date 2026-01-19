// Import required packages
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Import User model
const User = require("./models/User");

// Load environment variables from .env file
dotenv.config();

// Initialize express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

/*
  Connect to MongoDB using mongoose
*/
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((error) => console.error("❌ MongoDB connection error:", error));

/* =========================
   ROUTES
========================= */

/*
  GET: Return all users
*/
app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // Fetch all users
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/*
  POST: Add a new user
*/
app.post("/users", async (req, res) => {
  try {
    // Create a new user using request body
    const newUser = new User(req.body);

    // Save user to database
    const savedUser = await newUser.save();

    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/*
  PUT: Edit a user by ID
*/
app.put("/users/:id", async (req, res) => {
  try {
    // Find user by ID and update it
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated document
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/*
  DELETE: Remove a user by ID
*/
app.delete("/users/:id", async (req, res) => {
  try {
    // Find user by ID and delete it
    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* =========================
   START SERVER
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
