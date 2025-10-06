package com.example.spring_backend.repo;

import com.example.spring_backend.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

 public interface DoctorRepository extends JpaRepository<Doctor, Long> {


            @Modifying
    @Transactional
    @Query(value = "TRUNCATE TABLE doctors", nativeQuery = true)
    void resetDoctorsTable();

    @Modifying
    @Transactional
    @Query(value = "DELETE FROM doctors", nativeQuery = true)
    void deleteAllDoctors();

    @Modifying
    @Transactional
    @Query(value = "ALTER SEQUENCE doctors_id_seq RESTART WITH 1", nativeQuery = true)
    void resetIdCounter();
        }


