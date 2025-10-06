package com.example.spring_backend.api;

import com.example.spring_backend.dto.RegisterReq;
import com.example.spring_backend.dto.LoginReq;
import com.example.spring_backend.model.User;
import com.example.spring_backend.repo.UserRepository;
import com.example.spring_backend.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("api/auth")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class AuthController {

    private final UserRepository users;
    private final PasswordEncoder pe;

    public AuthController(UserRepository users, PasswordEncoder pe) {
        this.users = users;
        this.pe = pe;
    }

    @PostMapping("/register")
public ResponseEntity<?> register(@RequestBody RegisterReq req) {
    System.out.println("📥 [AuthController] Register attempt:");
    System.out.println("  Name: " + req.getName());
    System.out.println("  Email: " + req.getEmail());
    System.out.println("  Password: " + req.getPassword());

    if (users.findByEmail(req.getEmail()).isPresent()) {
        System.out.println("❌ Email already in use");
        return ResponseEntity.status(400).body(Map.of("ok", false, "msg", "Email already in use"));
    }

    if (req.getPassword().length() < 6) {
        System.out.println("❌ Password too short");
        return ResponseEntity.status(400).body(Map.of("ok", false, "msg", "Password must be at least 6 characters"));
    }

    try {
        User u = new User();
        u.setEmail(req.getEmail());
        u.setName(req.getName());
        u.setPasswordHash(pe.encode(req.getPassword()));
        u.setRole("USER");

        users.save(u);
        System.out.println("✅ User saved successfully!");
        return ResponseEntity.ok(Map.of("ok", true));
    } catch (Exception e) {
        System.out.println("💥 ERROR while saving user: " + e.getMessage());
        e.printStackTrace();
        return ResponseEntity.status(500).body(Map.of("ok", false, "msg", "Server error: " + e.getMessage()));
    }
}

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginReq req) {
        User u = users.findByEmail(req.getEmail()).orElse(null);
        if (u == null || !pe.matches(req.getPassword(), u.getPasswordHash())) {
            return ResponseEntity.status(401).body(Map.of("ok", false, "msg", "Invalid credentials"));
        }

        String token = JwtUtil.generate(
                u.getEmail(),
                Map.of("uid", u.getId(), "name", u.getName(), "role", u.getRole())
        );

        return ResponseEntity.ok(Map.of(
                "ok", true,
                "token", token,
                "user", Map.of("id", u.getId(), "email", u.getEmail(), "name", u.getName(), "role", u.getRole())
        ));
    }
}
