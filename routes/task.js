const isAdmin = require("../middleware/isAdmin");
const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

// CREATE TASK
router.post("/", auth, async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    userId: req.user.id
  });

  res.json(task);
});

// GET ALL TASKS
router.get("/", auth, async (req, res) => {
  const tasks = await Task.findAll({
    where: { userId: req.user.id }
  });

  res.json(tasks);
});

// DELETE TASK
router.delete("/:id", auth, isAdmin, async (req, res) => {
  await Task.destroy({
    where: { id: req.params.id }
  });

  res.json({ message: "Deleted" });
});

module.exports = router;