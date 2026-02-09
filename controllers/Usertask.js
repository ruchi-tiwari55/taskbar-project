const Task = require("../models/Task");

exports.createTasks = async (req, res) => {
  try {
    const { taskName, description, latitude, longitude } = req.body;

    // ✅ ONLY these two
    if (!taskName || !description) {
      return res.status(400).json({
        success: false,
        message: "Task name and description are required",
      });
    }

    const task = await Task.create({
      taskName,
      description,
      latitude,
      longitude,
      selfie: req.file ? req.file.path : null,
    });

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
