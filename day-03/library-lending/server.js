
require("dotenv").config();

const connectDB = require("./config/db");
const Book = require("./models/Book");
const Loan = require("./models/Loan");

const startServer = async () => {
  await connectDB();

  try {
    // Ensure both collections and their indexes are initialized
    await Book.init();
    await Loan.init();

    console.log("Book and Loan schemas initialized!");
    console.log("MongoDB indexes created successfully!");
  } catch (error) {
    console.error("Schema initialization failed:", error.message);
    process.exit(1);
  }
};

startServer();
