require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./Models/Product");

mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("Connected to MongoDB");
    await Product.deleteMany({});
    console.log("All products cleared from the database.");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Database connection error:", err);
    process.exit(1);
  });
