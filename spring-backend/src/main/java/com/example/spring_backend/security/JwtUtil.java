package com.example.spring_backend.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import java.nio.charset.StandardCharsets;

import java.security.Key;
import java.util.Date;
import java.util.Map;

public class JwtUtil {
  // Βάλε το σε env/props στην πράξη
  private static final String SECRET = "super-secret-key-32bytes-min-super-secret-123456";
  private static final Key KEY = Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8));
  private static final long EXP = 1000 * 60 * 60 * 24; // 1 μέρα

  public static String generate(String subject, Map<String, Object> claims) {
    return Jwts.builder()
        .setSubject(subject)
        .addClaims(claims)
        .setIssuedAt(new Date())
        .setExpiration(new Date(System.currentTimeMillis() + EXP))
        .signWith(KEY, SignatureAlgorithm.HS256)
        .compact();
  }

  public static Jws<Claims> parse(String token) {
    return Jwts.parserBuilder().setSigningKey(KEY).build().parseClaimsJws(token);
  }
}
