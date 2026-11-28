
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true
    },

    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true
    },

    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    totalCopies: {
      type: Number,
      required: true,
      min: 1
    },

    availableCopies: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (value) {
          return value <= this.totalCopies;
        },
        message: "Available copies cannot exceed total copies"
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
