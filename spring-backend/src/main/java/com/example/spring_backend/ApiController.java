package com.example.spring_backend;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController

@CrossOrigin(origins = {"http://localhost:3000","http://localhost:5173"})
public class ApiController {

  @GetMapping("/hello")
    public Map<String,String> hello() {
        return Map.of("message","Spring Boot is running!");
    }

    record Doctor(Long id, String name, String specialty, String location) {}
    private static final List<Doctor> DOCTORS = List.of(
        new Doctor(1L, "Dr. John Smith", "Cardiologist", "New York"),
        new Doctor(2L, "Dr. Emily Johnson", "Dermatologist", "Los Angeles"),
        new Doctor(3L, "Dr. Michael Brown", "Pediatrician", "Chicago")
    );
    @GetMapping("/doctors")
    public List<Doctor> getDoctors() {
        return DOCTORS;
    }

    @GetMapping("/doctors/{id}/timeslots")
    public Map<String, Object> getTimeslots(
            @PathVariable Long id,
            @RequestParam String date
    ) {
        List<String> slots = List.of("10:00", "10:30", "11:00", "11:30", "12:00");
        return Map.of(
            "doctorId", id,
            "date", date,
            "timeslots", slots
        );
    }
}
