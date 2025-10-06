package com.example.spring_backend.api;

import org.springframework.web.bind.annotation.RestController;
import com.example.spring_backend.model.Appointment;
import com.example.spring_backend.repo.AppointmentRepository;
import com.example.spring_backend.repo.DoctorRepository;
import com.example.spring_backend.repo.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AppointmentController {

    private final AppointmentRepository repo;
    private final DoctorRepository doctorRepo;
    private final UserRepository userRepo;

    public AppointmentController(AppointmentRepository repo, DoctorRepository doctorRepo, UserRepository userRepo) {
        this.repo = repo;
        this.doctorRepo = doctorRepo;
        this.userRepo = userRepo;
    }

    // ✅ Δημιουργία ραντεβού
    @PostMapping("/appointments")
    public ResponseEntity<?> create(@RequestBody Appointment req, Principal principal) {
        System.out.println("📌 [AppointmentController] Booking request: " + req + " by user: " + principal);

        if (principal == null) {
            System.out.println("❌ User not logged in");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Not logged in");
        }

        String email = principal.getName();
        var userOpt = userRepo.findByEmail(email);
        if (userOpt.isEmpty()) {
            System.out.println("❌ User with email " + email + " not found");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("User not found");
        }

        var user = userOpt.get();

        // Καταχώριση στοιχείων χρήστη
        req.setPatientName(email);
        req.setUserId(user.getId());

        // Συμπλήρωση ονόματος γιατρού αν λείπει
        if (req.getDoctorId() != null && (req.getDoctorName() == null || req.getDoctorName().isBlank())) {
            doctorRepo.findById(req.getDoctorId()).ifPresent(d -> req.setDoctorName(d.getName()));
        }

        // Έλεγχος για διπλοκρατημένο slot
        boolean taken = repo.existsByDoctorIdAndDateAndApptTime(
                req.getDoctorId(), req.getDate(), req.getApptTime()
        );
        if (taken) {
            System.out.println("⚠️ Slot already booked");
            return ResponseEntity.status(HttpStatus.CONFLICT).body("This slot is already booked.");
        }

        var saved = repo.save(req);
        System.out.println("✅ Appointment saved: " + saved);

        return ResponseEntity.ok(Map.of("ok", true, "id", saved.getId()));
    }

    // ✅ Εμφάνιση ραντεβού χρήστη
    @GetMapping("/appointments")
    public ResponseEntity<?> getAppointments(Principal principal) {
        if (principal == null) {
            System.out.println("❌ Unauthorized: no principal");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Not logged in");
        }

        String email = principal.getName();
        var userOpt = userRepo.findByEmail(email);
        if (userOpt.isEmpty()) {
            System.out.println("❌ User not found for email: " + email);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        }

        var user = userOpt.get();
        List<Appointment> appointments = repo.findByUserId(user.getId());

        System.out.println("📅 Returning " + appointments.size() + " appointments for " + email);
        return ResponseEntity.ok(appointments);
    }

    // ✅ Διαγραφή ραντεβού (προαιρετικά για testing)
    @DeleteMapping("/appointments/{id}")
    public ResponseEntity<?> deleteAppointment(@PathVariable Long id, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Not logged in");
        }

        var apptOpt = repo.findById(id);
        if (apptOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Appointment not found");
        }

        repo.deleteById(id);
        System.out.println("🗑 Deleted appointment id=" + id);
        return ResponseEntity.ok(Map.of("deleted", true));
    }
}
