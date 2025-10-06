package com.example.spring_backend.api;

import com.example.spring_backend.model.User;
import com.example.spring_backend.repo.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class AuthControllerTest {




    @Autowired private MockMvc mockMvc;
    @Autowired private UserRepository repo;
    @Autowired private PasswordEncoder encoder;

    @BeforeEach
    void setup() {
        repo.deleteAll();
        User user = new User();
        user.setName("User");
        user.setEmail("test@example.com");
        user.setPasswordHash(encoder.encode("123456"));
        user.setRole("USER");
        repo.save(user);
    }

    @Test
    void testLoginSuccess() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"test@example.com\",\"password\":\"123456\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").exists());
    }

    @Test
    void testLoginFail() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"wrong@example.com\",\"password\":\"bad\"}"))
                .andExpect(status().isUnauthorized());
    }
}
