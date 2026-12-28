package com.suyash.portfolio.controller;

import com.suyash.portfolio.model.Project;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = {"http://localhost:5173", "https://portfolio-henna-omega-15.vercel.app"})
public class ProjectController {

    @GetMapping
    public List<Project> getProjects() {
        List<Project> projects = new ArrayList<>();

        projects.add(new Project(
            1L,
            "Recipe Website",
            "A recipe-sharing platform with user authentication, CRUD operations, image upload, and search functionality.",
            Arrays.asList(
                "Developed a recipe-sharing platform with user authentication, profile dashboards, and CRUD operations for recipe management.",
                "Implemented image upload functionality for recipes using Django’s FileField/ImageField with media file handling.",
                "Integrated search functionality with Django ORM queries to filter recipes by name/ingredients across the platform.",
                "Designed a responsive UI using Bootstrap; tested all flows manually, including edge cases for auth, upload, and search."
            ),
            Arrays.asList("HTML", "CSS", "Bootstrap", "Python", "Django"),
            "https://github.com/Suyashks45/Django-tutorial"
        ));

        projects.add(new Project(
            2L,
            "AI-Powered Medical Diagnosis System",
            "An AI diagnostic system using ML models to analyze symptoms and provide real-time risk assessments.",
            Arrays.asList(
                "Built an AI-based system to help detect diseases early using machine learning algorithms.",
                "Analyzed medical data to improve prediction accuracy and assist healthcare professionals.",
                "Designed a simple web interface using Flask and Bootstrap for easy user interaction.",
                "Worked on data preprocessing and model training using Pandas and Scikit-learn."
            ),
            Arrays.asList("Python", "Streamlit", "scikit-learn", "Pandas", "NumPy"),
            "https://github.com/Suyashks45/-AI-Powered-Medical-Diagnosis-System"
        ));

        projects.add(new Project(
            3L,
            "Online Auction Platform",
            "A MERN-stack auction platform with real-time bidding, role-based access control, and secure transactions.",
            Arrays.asList(
                "Built a full-stack auction platform with real-time bidding and role-based access control.",
                "Implemented secure authentication and separate buyer/seller dashboards for personalized workflows.",
                "Created a responsive bidding system with live updates using WebSockets and MongoDB storage."
            ),
            Arrays.asList("React", "Node.js", "Express.js", "MongoDB"),
            "https://github.com/Suyashks45"
        ));

        return projects;
    }
}
