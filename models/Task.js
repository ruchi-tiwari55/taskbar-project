const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    // ✅ ONLY taskName validation
    taskName: { type: String, required: true },

    // ❌ no validation on others
    userName: String,
    selfie: String,
    latitude: String,
    longitude: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
