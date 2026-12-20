import express from "express";
import Project from "../models/Project.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    const projects = await Project.find()
      .populate("owner", "name")
      .populate("members", "name")
      .sort({ createdAt: -1 });
    res.json({ projects });
  } catch {
    res.status(500).json({ message: "Could not load projects." });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const { title, description, technologies = [], lookingFor = [] } = req.body;
    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({ message: "Project title and description are required." });
    }
    const project = await Project.create({
      title: title.trim(),
      description: description.trim(),
      technologies: Array.isArray(technologies) ? technologies : [],
      lookingFor: Array.isArray(lookingFor) ? lookingFor : [],
      owner: req.userId,
      members: [req.userId]
    });
    const populated = await project.populate("owner", "name");
    res.status(201).json({ project: populated });
  } catch {
    res.status(500).json({ message: "Could not create project." });
  }
});

router.post("/:id/join", protect, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found." });
    if (project.owner.toString() === req.userId || project.members.some(id => id.toString() === req.userId)) {
      return res.status(400).json({ message: "You are already part of this project." });
    }
    if (!project.joinRequests.some(id => id.toString() === req.userId)) {
      project.joinRequests.push(req.userId);
      await project.save();
    }
    res.json({ message: "Your request to join has been sent." });
  } catch {
    res.status(500).json({ message: "Could not send your request." });
  }
});

export default router;
