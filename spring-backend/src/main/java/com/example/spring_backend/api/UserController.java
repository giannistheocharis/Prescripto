package com.example.spring_backend.api;

import com.example.spring_backend.model.User;
import com.example.spring_backend.repo.UserRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173") // frontend
public class UserController {
    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updated) {
        return userRepository.findById(id).map(user -> {
            user.setName(updated.getName());
            user.setPhone(updated.getPhone());
            user.setDob(updated.getDob());
            user.setGender(updated.getGender());
            user.setImage(updated.getImage());
            user.setAddressLine1(updated.getAddressLine1());
            user.setAddressLine2(updated.getAddressLine2());
            return userRepository.save(user);
        }).orElseThrow(() -> new RuntimeException("User not found"));
    }
    @GetMapping
public List<User> getAllUsers() {
    return userRepository.findAll();
}
}
