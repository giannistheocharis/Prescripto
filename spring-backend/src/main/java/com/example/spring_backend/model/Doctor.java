package com.example.spring_backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "doctor")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String specialty;
    private String location;

    private Integer durationPerVisit = 30;
    private Integer bufferMinutes = 0;
    private String fees;
    private String experience;
    private String degree;
    private String image;

    @Column(columnDefinition = "TEXT")
    private String about;

    // 🔹 Απαραίτητος για Hibernate
    public Doctor() {}

    // 🔹 Constructor με όλα τα πεδία που θα χρησιμοποιήσεις στο seeder
    public Doctor(String name, String specialty, String location, String image,
                  String fees, String experience, String degree, String about) {
        this.name = name;
        this.specialty = specialty;
        this.location = location;
        this.image = image;
        this.fees = fees;
        this.experience = experience;
        this.degree = degree;
        this.about = about;
    }

    // ---------------- Getters & Setters ----------------
    public Long getId() { return id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getSpecialty() { return specialty; }
    public void setSpecialty(String specialty) { this.specialty = specialty; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public Integer getDurationPerVisit() { return durationPerVisit; }
    public void setDurationPerVisit(Integer durationPerVisit) { this.durationPerVisit = durationPerVisit; }

    public Integer getBufferMinutes() { return bufferMinutes; }
    public void setBufferMinutes(Integer bufferMinutes) { this.bufferMinutes = bufferMinutes; }

    public String getFees() { return fees; }
    public void setFees(String fees) { this.fees = fees; }

    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }

    public String getDegree() { return degree; }
    public void setDegree(String degree) { this.degree = degree; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }

    public String getAbout() { return about; }
    public void setAbout(String about) { this.about = about; }
}
