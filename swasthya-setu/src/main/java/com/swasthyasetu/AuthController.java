 package com.swasthyasetu;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    // Register API
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity
                .badRequest()
                .body("Email already exists!");
        }
        user.setPassword(
            passwordEncoder.encode(user.getPassword())
        );
        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully!");
    }

    // Login API
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        Optional<User> user = userRepository
            .findByEmail(loginRequest.getEmail());

        if (user.isEmpty()) {
            return ResponseEntity
                .badRequest()
                .body("User not found!");
        }

        if (!passwordEncoder.matches(
            loginRequest.getPassword(),
            user.get().getPassword())) {
            return ResponseEntity
                .badRequest()
                .body("Invalid password!");
        }

        return ResponseEntity.ok(user.get());
    }
}