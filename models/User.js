// Import mongoose
const mongoose = require("mongoose");

/*
  Define the User Schema
  This schema represents how user data
  will be stored in MongoDB
*/
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // name is mandatory
  },
  email: {
    type: String,
    required: true,
    unique: true, // email must be unique
  },
  age: {
    type: Number,
    required: true,
  },
});

/*
  Export the User model
  This model will be used in server.js
*/
module.exports = mongoose.model("User", userSchema);
