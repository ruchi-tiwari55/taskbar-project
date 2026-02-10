const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    taskName: {
      type: String,
      required: [true, "Task name is required"],
      minlength: [3, "Task name minimum 3 characters"],
      maxlength: [100, "Task name max 100 characters"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      minlength: [5, "Description minimum 5 characters"],
      maxlength: [500, "Description max 500 characters"],
      trim: true,
    },

    selfie: {
      type: String, // optional
    },

    latitude: {
      type: String, // optional
    },

    longitude: {
      type: String, // optional
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
