package com.suyash.portfolio.service;

import com.suyash.portfolio.model.ContactMessage;
import com.suyash.portfolio.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    @Autowired
    private ContactRepository contactRepository;

    @Autowired
    private JavaMailSender mailSender;

    public ContactMessage saveContactMessage(String name, String email, String message) {
        ContactMessage contactMessage = new ContactMessage(name, email, message);
        return contactRepository.save(contactMessage);
    }

    public void sendContactNotification(String name, String email, String message) {
        SimpleMailMessage mailMessage = new SimpleMailMessage();
        mailMessage.setTo("suyashkumar.273311@gmail.com");
        mailMessage.setSubject("New contact request from " + name);
        mailMessage.setText("You have a new contact message from " + name + " (" + email + ").\n\nMessage:\n" + message + "\n\nPlease respond as soon as possible.");
        mailMessage.setFrom("suyashkumar.273311@gmail.com");
        mailMessage.setReplyTo(email);
        mailSender.send(mailMessage);
    }
}
