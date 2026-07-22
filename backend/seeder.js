const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./Models/Product");
const { products } = require("./data/mockDataCJS");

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

const importData = async () => {
  try {
    await Product.deleteMany(); // clear existing data
    
    // Insert products without 'id' since mongoose handles _id automatically
    const formattedProducts = products.map((p) => {
      const { id, ...rest } = p;
      return rest;
    });

    await Product.insertMany(formattedProducts);
    
    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB().then(importData);
