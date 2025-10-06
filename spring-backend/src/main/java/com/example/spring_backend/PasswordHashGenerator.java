package com.example.spring_backend;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordHashGenerator {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // εδώ βάζεις τον plain text κωδικό σου
        String rawPassword = "pass123";

        // το κάνει hash
        String hashedPassword = encoder.encode(rawPassword);

        // εμφανίζει το hash
        System.out.println("BCrypt Hash: " + hashedPassword);
    }
}
