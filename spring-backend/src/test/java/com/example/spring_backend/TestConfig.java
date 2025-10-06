package com.example.spring_backend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.crypto.password.PasswordEncoder;

@TestConfiguration
public class TestConfig {

    // Mock both CommandLineRunners by name
    @MockBean(name = "seed")
    CommandLineRunner mockSeed;

    @MockBean(name = "seedUsers")
    CommandLineRunner mockSeedUsers;

    @MockBean
    PasswordEncoder passwordEncoder;
}
