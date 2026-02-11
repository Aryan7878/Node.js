const express = require("express");
const router = express.Router();

let courses = [];
let id = 1;

// Page route
router.get("/", (req, res) => {
    res.render("course", {
            title: "Courses"
    });
});

// Get all Courses
router.get("/api", (req,res) => {
    res.json(courses);
});

// To Add Course
router.post("/api", (req,res) => {
    const { name } = req.body;

    const newCourse = {
        id: id++,
        name
        
    };
    courses.push(newCourse);

    res.json(newCourse);
});

//To Update the course
router.put("/api/:id", (res,res)=>{
    const updateCourse= parseInt(req.params.id)
});