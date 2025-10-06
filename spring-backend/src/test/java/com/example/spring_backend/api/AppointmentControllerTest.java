package com.example.spring_backend.api;

import com.example.spring_backend.model.User;
import com.example.spring_backend.repo.AppointmentRepository;
import com.example.spring_backend.repo.UserRepository;
import com.example.spring_backend.security.JwtUtil;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class AppointmentControllerTest {

    @Autowired private MockMvc mockMvc;
    @Autowired private AppointmentRepository appointmentRepo;
    @Autowired private UserRepository userRepo;

    private String token;

    @BeforeEach
    void setup() {
        appointmentRepo.deleteAll();
        userRepo.deleteAll();

        // Δημιουργούμε χρήστη που αντιστοιχεί στο token
        User u = new User();
        u.setName("Test User");
        u.setEmail("user@test.com");
        u.setPasswordHash("123456");
        u.setRole("USER");
        userRepo.save(u);

        token = JwtUtil.generate("user@test.com", Map.of("role", "USER"));
    }

    @Test
    void testCreateAppointment() throws Exception {
        mockMvc.perform(post("/api/appointments")
                .header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"doctorId\":1,\"doctorName\":\"Dr Test\",\"date\":\"2025-10-10\",\"apptTime\":\"10:00\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.ok").value(true));
    }
}
