package com.suyash.portfolio.model;

import java.util.List;

public class Project {
    private Long id;
    private String title;
    private String description;
    private List<String> details;
    private List<String> techStack;
    private String githubLink;

    public Project(Long id, String title, String description, List<String> details, List<String> techStack, String githubLink) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.details = details;
        this.techStack = techStack;
        this.githubLink = githubLink;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<String> getDetails() {
        return details;
    }

    public void setDetails(List<String> details) {
        this.details = details;
    }

    public List<String> getTechStack() {
        return techStack;
    }

    public void setTechStack(List<String> techStack) {
        this.techStack = techStack;
    }

    public String getGithubLink() {
        return githubLink;
    }

    public void setGithubLink(String githubLink) {
        this.githubLink = githubLink;
    }
}
