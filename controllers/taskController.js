const Task = require("../models/Task");





exports.createTask = async (req, res) => {
  try {
    // ✅ ONLY taskName validation
    if (!req.body.taskName) {
      return res.status(400).json({
        success: false,
        message: "Task name is required",
      });
    }

    const task = new Task({
      taskName: req.body.taskName,
      userName: req.body.userName || "",
      selfie: req.file ? req.file.path : "",
      latitude: req.body.latitude,
      longitude: req.body.longitude,
    });

    await task.save();

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      task,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



// GET single task by ID
exports.getTaskById = async (req, res) => {
  try {
    console.log("Requested ID:", req.params.id);

    const task = await Task.findById(req.params.id);
    console.log("Found task:", task);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};



//
//


// UPDATE single task by ID
exports.updateTaskById = async (req, res) => {
  try {
    const taskId = req.params.id; // Get the task ID from URL
    const updateData = req.body; // Data sent in request body

    // Find task and update
    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      updateData,
      { new: true, runValidators: true } // return updated document & run schema validation
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task updated successfully", task: updatedTask });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
