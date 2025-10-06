package com.example.spring_backend.repo;

import com.example.spring_backend.model.Appointment;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    boolean existsByDoctorIdAndDateAndApptTime(Long doctorId, LocalDate date, String apptTime);
    List<Appointment> findByDoctorIdAndDateBetween(Long doctorId, LocalDate start, LocalDate end);
    List<Appointment> findByUserId(Long userId);
    void deleteByIdAndUserId(Long id, Long userId);
}
