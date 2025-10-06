package com.example.spring_backend.repo;

import com.example.spring_backend.TestConfig;
import com.example.spring_backend.model.User;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.TestPropertySource;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@TestPropertySource(properties = {
    "spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect",
    "spring.jpa.database-platform=org.hibernate.dialect.H2Dialect"
})
@Import(TestConfig.class)
public class UserRepositoryTest {

    @Autowired
    private UserRepository userRepository;

    @Test
    void testFindByEmail() {
        User user = new User();
        user.setName("Test User");
        user.setEmail("user@test.com");
        user.setPasswordHash("123456");
        user.setRole("USER");
        userRepository.save(user);

        Optional<User> found = userRepository.findByEmail("user@test.com");
        assertThat(found).isPresent();
        assertThat(found.get().getEmail()).isEqualTo("user@test.com");
    }

    @Test
    void testNotFoundByEmail() {
        Optional<User> found = userRepository.findByEmail("notfound@test.com");
        assertThat(found).isEmpty();
    }
}
