package com.example.spring_backend;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordHashGenerator {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        String rawPassword = "pass123";

        String hashedPassword = encoder.encode(rawPassword);

        System.out.println("BCrypt Hash: " + hashedPassword);
    }
}
