package com.smartspace.lms.controller;

import com.smartspace.lms.model.User;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        // Authentication logic
        return ResponseEntity.ok(new AuthResponse("token", "Login successful"));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        // Registration logic
        return ResponseEntity.ok("User registered successfully");
    }
}

class LoginRequest {
    public String username;
    public String password;
}

class AuthResponse {
    public String token;
    public String message;
    public AuthResponse(String token, String message) {
        this.token = token;
        this.message = message;
    }
}
