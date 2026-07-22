const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const User = require("./Models/user");

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for Seeding");

    const adminEmail = "admin@smartgadgets.com";
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash("Admin@1234", salt);

      const adminUser = new User({
        firstName: "Admin",
        lastName: "User",
        email: adminEmail,
        phone: "9999999999",
        password: hashedPassword,
        role: "admin",
      });

      await adminUser.save();
      console.log("Admin user seeded successfully!");
    } else {
      console.log("Admin user already exists.");
    }

    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
};

seedAdmin();
