const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Resume = require("./models/Resume");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to NEW DB for Vishnu
mongoose.connect("mongodb://localhost:27017/Resume_vishnu")
  .then(() => console.log("MongoDB Connected to Resume_vishnu"))
  .catch((err) => console.error("DB connection failed:", err));


// GET Resume
app.get("/resume", async (req, res) => {
  try {
    const resume = await Resume.findOne();
    res.json(resume);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// INSERT Resume DATA (Vishnu)
app.get("/insertresume", async (req, res) => {
  try {
    const resume = new Resume({
      name: "Vishnu Anilkumar",
      email: "vishnuanilkumar1010@gmail.com",
      summary: "A highly motivated and detail-oriented Computer Application student with a strong foundation in programming and machine learning.",
      skills: ["Python", "Java (Basic)", "HTML", "CSS", "JavaScript"],
      experience: [
        {
          position: "Python Developer Intern",
          company: "iDatalytics Pvt. Ltd., Infopark, Kakkanad",
          duration: "Internship Period",
          details: "Worked on Python-based development tasks and assisted in ML-related functions."
        }
      ],
      education: [
        {
          degree: "MVOC Software Applications Development",
          institution: "CUSAT",
          year: "2025-2027"
        }
      ]
    });

    await resume.save();
    res.send("Vishnu's Resume inserted successfully");
  } catch (err) {
    res.status(500).json({ error: "Insert failed" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
