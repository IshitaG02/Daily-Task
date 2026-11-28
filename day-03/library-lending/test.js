
require("dotenv").config();

const connectDB = require("./config/db");
const Book = require("./models/Book");
const Loan = require("./models/Loan");
const mongoose = require("mongoose");

const testDatabase = async () => {
  try {
    await connectDB();

    console.log("Testing database:", mongoose.connection.name);

    // Test invalid book data
    try {
      await Book.create({
        title: "",
        author: "Test Author",
        isbn: "123456",
        category: "Fiction",
        totalCopies: -5,
        availableCopies: 10
      });
    } catch (error) {
      console.log("Validation test passed:", error.message);
    }

    // Create a sample book
    const book = await Book.create({
      title: "The Alchemist",
      author: "Paulo Coelho",
      isbn: "9780061122415",
      category: "Fiction",
      totalCopies: 5,
      availableCopies: 4
    });

    console.log("Book created:", book);

    // Create a loan linked to the book
    const loan = await Loan.create({
      bookId: book._id,
      memberName: "Rahul Sharma",
      memberEmail: "rahul@example.com",
      dueDate: new Date("2026-12-15"),
      status: "Borrowed"
    });

    console.log("Loan created:", loan);

    // Test relationship using populate
    const populatedLoan = await Loan.findById(loan._id)
      .populate("bookId");

    console.log("Loan with book details:", populatedLoan);

    console.log("All tests completed successfully!");
    console.log("Test documents have been saved in MongoDB.");

  } catch (error) {
    console.error("Test failed:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

testDatabase();
