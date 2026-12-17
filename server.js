const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();

app.use(express.json());
app.use("/courses", courseRouter);

app.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError" || err.status === 400) {
    return res.status(400).json({ error: err.message });
  }
  res.status(500).json({ error: "Server error" });
});

mongoose.connect("mongodb://localhost:27017/Courses", { family: 4 })
  .then(() => {
    app.listen(3000, "localhost", () => {
      console.log("Server running at http://localhost:3000/courses");
    });
  })
  .catch(err => console.error(err.message));
