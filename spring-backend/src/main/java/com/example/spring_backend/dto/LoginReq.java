package com.example.spring_backend.dto;

import lombok.Data;

@Data
public class LoginReq {
    private String email;
    private String password;
}
