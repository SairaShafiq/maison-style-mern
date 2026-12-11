import express from "express";
import Project from "../models/Project.js";
import protect from "../middleware/auth.js";
const router = express.Router();

// Get all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: 1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Add a project (we will protect this with a login later)
router.post("/", protect, async (req, res) => {
  try {
    const { title, text, image, alt, category } = req.body;

    if (!title || !text || !image) {
      return res.status(400).json({ error: "Title, text and image are required" });
    }

    const project = await Project.create({ title, text, image, alt, category });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});
// Delete a project
router.delete("/:id", protect, async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Project not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;