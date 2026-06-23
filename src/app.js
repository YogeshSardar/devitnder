const express = require("express");
const app = express();

const connectDB = require("./config/database");
const UserModel = require("../models/user");

app.post("/signup", async (req, res) => {
  const userObject = {
    firstName: "Virat",
    lastName: "koli",
    emailId: "yogeshsardar@gmail.com",
    password: "password123",
    age: 25,
    gender: "Male",
  };
  try {
    // /creating a new instance of user modal
    const user = new UserModel(userObject);
    await user.save();
    res.send("User created successfully");
  } catch (error) {
    res.status(500).send("Error creating user");
  }
});

connectDB()
  .then(() => {
    console.log("Database connected");

    app.listen(3000, () => {
      console.log("Server is  on port 3000");
    });
  })
  .catch((err) => {
    console.log("Database connection failed", err);
  });
