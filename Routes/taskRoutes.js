const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload"); // multer middleware
const { createTask, getAllTasks } = require("../controllers/taskController");
const { getTaskById } = require("../controllers/taskController"); // line 4-5
const { updateTaskById } = require("../controllers/taskController");

// ---------------------------
// POST create a task
// upload.any() for multiple files or upload.single("selfie") if only one
router.post("/", upload.any(), createTask);

// GET all tasks
router.get("/", getAllTasks);

// ---------------------------
// Optional: user-specific tasks (commented for future use)
// router.post("/user/tasks", upload.single("selfie"), createTasks);

// GET /api/tasks/:id
router.get("/:id", getTaskById);
//
//
// PUT /api/tasks/:id
router.put("/:id", updateTaskById);

module.exports = router;
