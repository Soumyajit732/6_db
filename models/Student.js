const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: true,
    trim: true
  },

  studentNumber: {
    type: Number,
    required: true,
    unique: true
  },

  studentEmail: {
    type: String,
    required: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please use a valid email"]
  },

  studentBranch: {
    type: String,
    required: true,
    enum: ["MCA", "MTech", "MBA"] // 🔥 restrict values
  },

}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);