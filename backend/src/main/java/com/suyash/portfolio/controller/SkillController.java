package com.suyash.portfolio.controller;

import com.suyash.portfolio.model.Skill;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/skills")
@CrossOrigin(origins = {"http://localhost:5173", "https://portfolio-henna-omega-15.vercel.app"})
public class SkillController {

    @GetMapping
    public List<Skill> getSkills() {
        List<Skill> skills = new ArrayList<>();

        skills.add(new Skill("Languages", Arrays.asList("Python", "Java", "C++", "JavaScript", "SQL")));
        skills.add(new Skill("Web", Arrays.asList("HTML", "CSS", "Django", "REST API", "Bootstrap")));
        skills.add(new Skill("Databases", Arrays.asList("MySQL", "MongoDB")));
        skills.add(new Skill("Cloud", Arrays.asList("AWS", "GCP")));
        skills.add(new Skill("Testing", Arrays.asList("Robot Framework", "Selenium")));
        skills.add(new Skill("Tools", Arrays.asList("Git", "GitHub", "Postman")));

        return skills;
    }
}
