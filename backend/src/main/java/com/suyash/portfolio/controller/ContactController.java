package com.suyash.portfolio.controller;

import com.suyash.portfolio.model.ContactMessage;
import com.suyash.portfolio.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    @Autowired
    private ContactService contactService;

    @PostMapping
    public ResponseEntity<String> submitContact(@RequestBody ContactRequest request) {
        try {
            contactService.saveContactMessage(request.getName(), request.getEmail(), request.getMessage());
            contactService.sendContactNotification(request.getName(), request.getEmail(), request.getMessage());
            return ResponseEntity.ok("Message received!");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error submitting message");
        }
    }

    // Inner class for request body
    public static class ContactRequest {
        private String name;
        private String email;
        private String message;

        // Getters and Setters
        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }
    }
}
