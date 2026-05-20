package com.suyash.portfolio.model;

import java.util.List;

public class Skill {
    private String category;
    private List<String> skills;

    public Skill(String category, List<String> skills) {
        this.category = category;
        this.skills = skills;
    }

    // Getters and Setters
    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public List<String> getSkills() {
        return skills;
    }

    public void setSkills(List<String> skills) {
        this.skills = skills;
    }
}
