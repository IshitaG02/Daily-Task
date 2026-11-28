
const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema(
  {
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true
    },

    memberName: {
      type: String,
      required: [true, "Member name is required"],
      trim: true
    },

    memberEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    loanDate: {
      type: Date,
      required: true,
      default: Date.now
    },

    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
      validate: {
        validator: function (value) {
          return value > this.loanDate;
        },
        message: "Due date must be after loan date"
      }
    },

    status: {
      type: String,
      enum: ["Borrowed", "Returned", "Overdue"],
      default: "Borrowed"
    },

    returnDate: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);
// Index 1: Find active loans for a particular book
loanSchema.index({ bookId: 1, status: 1 });

// Index 2: Find overdue loans using status and due date
loanSchema.index({ status: 1, dueDate: 1 });

module.exports = mongoose.model("Loan", loanSchema);
