package com.example.spring_backend.security;

import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;
import java.util.Map;

public class JwtUtilTest {

    @Test
    void testGenerateAndParseToken() {
        String token = JwtUtil.generate("test@example.com", Map.of("role", "USER"));

        assertNotNull(token);
        var parsed = JwtUtil.parse(token);
        Claims claims = parsed.getBody();

        assertEquals("test@example.com", claims.getSubject());
        assertEquals("USER", claims.get("role"));
    }
}
