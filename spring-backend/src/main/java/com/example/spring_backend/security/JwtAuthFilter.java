package com.example.spring_backend.security;

import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(
            @org.springframework.lang.NonNull HttpServletRequest req,
            @org.springframework.lang.NonNull HttpServletResponse res,
            @org.springframework.lang.NonNull FilterChain chain
    ) throws ServletException, IOException {

        String h = req.getHeader("Authorization");
        System.out.println("🔍 [JwtAuthFilter] Authorization header: " + h);

        if (StringUtils.hasText(h) && h.startsWith("Bearer ")) {
            String token = h.substring(7);
            try {
                Claims claims = JwtUtil.parse(token).getBody();
                String email = claims.getSubject();
                String role = (String) claims.get("role");

                System.out.println("✅ [JwtAuthFilter] Token OK! User=" + email + " Role=" + role);

                var auth = new UsernamePasswordAuthenticationToken(
                        email,
                        null,
                        List.of(() -> "ROLE_" + role)
                );
                SecurityContextHolder.getContext().setAuthentication(auth);

            } catch (Exception e) {
                System.out.println("❌ [JwtAuthFilter] Invalid token: " + e.getMessage());
            }
        } else {
            System.out.println("⚠️ [JwtAuthFilter] No Bearer token found");
        }

        chain.doFilter(req, res);
    }

    @Override
    protected boolean shouldNotFilter(@org.springframework.lang.NonNull HttpServletRequest request) {
        String path = request.getServletPath();

        boolean skip = path.startsWith("/auth")
                || path.startsWith("/api/auth")
                || path.startsWith("/api/doctors")
                || path.startsWith("/api/appointments/doctor")
                || path.startsWith("/doctors")
                || path.startsWith("/images")
                || path.startsWith("/static");

        if (skip) {
            System.out.println("➡️ [JwtAuthFilter] Skipping filter for path: " + path);
        } else {
            System.out.println("🛡 [JwtAuthFilter] Filtering path: " + path);
        }

        return skip;
    }
}
