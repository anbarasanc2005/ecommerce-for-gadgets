const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const User = require("./Models/user");

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected...");
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

const importUsers = async () => {
  try {
    await User.deleteMany(); 
    
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash("Admin@1234", salt);
    const userPassword = await bcrypt.hash("Demo@1234", salt);

    const users = [
      {
        firstName: "Admin",
        lastName: "User",
        email: "admin@smartgadgets.com",
        password: adminPassword,
        phone: "9999999999",
        role: "admin",
      },
      {
        firstName: "Demo",
        lastName: "User",
        email: "demo@smartgadgets.com",
        password: userPassword,
        phone: "8888888888",
        role: "user",
      }
    ];

    await User.insertMany(users);
    
    console.log("Users Seeded Successfully!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB().then(importUsers);
