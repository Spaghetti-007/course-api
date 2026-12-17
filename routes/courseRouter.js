const express = require("express");
const Course = require("../models/Course");
const router = express.Router();

// Create a course
router.post("/", async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
});

// Get all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// Get one course
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ error: "Course not found" });
  res.json(course);
});

// Update a course
router.put("/:id", async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true
  });
  if (!course) return res.status(404).json({ error: "Course not found" });
  res.json(course);
});

// Delete a course
router.delete("/:id", async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ error: "Course not found" });
  res.json({ message: "Course deleted" });
});

module.exports = router;
