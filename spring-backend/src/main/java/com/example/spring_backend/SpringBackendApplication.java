package com.example.spring_backend;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Profile;
import org.springframework.data.jpa.repository.Query;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.access.method.P;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.spring_backend.model.Doctor;
import com.example.spring_backend.repo.DoctorRepository;
import com.example.spring_backend.repo.UserRepository;
import com.example.spring_backend.model.User; // Adjust the package as needed

@SpringBootApplication
public class SpringBackendApplication {

  public static void main(String[] args) {
    SpringApplication.run(SpringBackendApplication.class, args);
  }
@Bean
@Profile("!test")
CommandLineRunner seedUsers(UserRepository repo, PasswordEncoder pe, JdbcTemplate jdbc) {
    return args -> {
        repo.deleteAll();

        // PostgreSQL
        jdbc.execute("ALTER SEQUENCE users_id_seq RESTART WITH 1");

        // MySQL
        // jdbc.execute("ALTER TABLE users AUTO_INCREMENT = 1");

        repo.saveAll(List.of(
            mk("alice@example.com","alice","pass123"),
            mk("bob@example.com","bob","pass456"),
            mk("charlie@example.com","charlie","pass789")
        ));
    };
}

private User mk(String email, String name, String raw) {
  User u = new User();
  u.setEmail(email); u.setName(name);
  u.setPasswordHash(new BCryptPasswordEncoder().encode(raw));
  u.setRole("USER");
  return u;
}







@Profile("!test")
@Query("DELETE FROM Doctor d WHERE d.id > 0")
 @Bean
    CommandLineRunner seed(DoctorRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                

                  repo.resetDoctorsTable();
                  
                repo.save(new Doctor("Dr. Richard Roe", "Neurologist", "Athens", "/doctors/doc1.png",
                        "50$", "10 years", "MBBS", "Dr. Roe is a neurologist with 10 years of experience, specializing in brain and nervous system disorders."));

                repo.save(new Doctor("Dr. Jane Smith", "Dermatologist", "Thessaloniki", "/doctors/doc2.png",
                        "60$", "8 years", "MBBS", "Dr. Smith is an expert in treating skin conditions and cosmetic dermatology."));

                repo.save(new Doctor("Dr. Emily Johnson", "Pediatrician", "Patras", "/doctors/doc3.png",
                        "55$", "5 years", "MBBS", "Dr. Johnson specializes in pediatric care and is dedicated to children's health."));

                repo.save(new Doctor("Dr. Michael Brown", "Dermatologist", "Heraklion", "/doctors/doc4.png",
                        "65$", "12 years", "MBBS", "Dr. Brown has extensive experience in dermatology and advanced treatments."));

                repo.save(new Doctor("Dr. Sarah Davis", "Neurologist", "Larissa", "/doctors/doc5.png",
                        "70$", "15 years", "MBBS", "Dr. Davis is known for her research in neurological disorders and patient care."));

                repo.save(new Doctor("Dr. John Doe", "Gastroenterologist", "Athens", "/doctors/doc6.png",
                        "75$", "20 years", "MBBS", "Dr. Doe is a leading expert in gastroenterology with two decades of experience."));

                repo.save(new Doctor("Dr. Alice Williams", "Gastroenterologist", "Thessaloniki", "/doctors/doc7.png",
                        "55$", "18 years", "MBBS", "Dr. Williams focuses on digestive health and advanced endoscopic procedures."));

                repo.save(new Doctor("Dr. Robert Wilson", "General Physician", "Patras", "/doctors/doc8.png",
                        "50$", "15 years", "MBBS", "Dr. Wilson is committed to providing high-quality care as a general physician."));

                repo.save(new Doctor("Dr. Linda Martinez", "General Physician", "Athens", "/doctors/doc9.png",
                        "60$", "12 years", "MBBS", "Dr. Martinez emphasizes preventive medicine and patient wellness."));

                repo.save(new Doctor("Dr. James Anderson", "Pediatrician", "Larissa", "/doctors/doc10.png",
                        "55$", "8 years", "MBBS", "Dr. Anderson is dedicated to improving the health and development of children."));

                repo.save(new Doctor("Dr. Maria Papadopoulou", "Gynecologist", "Athens", "/doctors/doc11.png",
                        "85$", "14 years", "MBBS", "Dr. Papadopoulou provides compassionate gynecological and obstetric care."));

                repo.save(new Doctor("Dr. Dimitris Ioannou", "Gynecologist", "Thessaloniki", "/doctors/doc12.png",
                        "70$", "16 years", "MBBS", "Dr. Ioannou is known for his expertise in gynecology and women's health."));

                repo.save(new Doctor("Dr. Eleni Georgiou", "Gynecologist", "Patras", "/doctors/doc13.png",
                        "75$", "18 years", "MBBS", "Dr. Georgiou is dedicated to providing comprehensive care for women."));

                repo.save(new Doctor("Dr. Kostas Nikolaou", "Dermatologist", "Athens", "/doctors/doc14.png",
                        "80$", "20 years", "MBBS", "Dr. Nikolaou specializes in advanced dermatological treatments and research."));

                repo.save(new Doctor("Dr. Vasilis Karalis", "Neurologist", "Larissa", "/doctors/doc15.png",
                        "85$", "22 years", "MBBS", "Dr. Karalis is a leading expert in neurology with a focus on patient-centered care."));
            }
        };
    }




}
