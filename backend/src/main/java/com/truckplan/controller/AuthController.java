
package com.truckplan.controller;

import com.truckplan.dto.AuthResponse;
import com.truckplan.dto.LoginRequest;
import com.truckplan.dto.ProfileUpdateRequest;
import com.truckplan.dto.RegisterRequest;
import com.truckplan.entity.User;
import com.truckplan.repository.UserRepository;
import com.truckplan.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;

    public AuthController(
            AuthService authService,
            UserRepository userRepository) {

        this.authService = authService;
        this.userRepository = userRepository;
    }

    /* =========================
       USER REGISTRATION
    ========================= */

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        AuthResponse response = authService.register(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    /* =========================
       USER LOGIN
    ========================= */

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request) {

        AuthResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }

    /* =========================
       GET USER PROFILE
    ========================= */

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(
            @AuthenticationPrincipal UserDetails userDetails) {

        User user = userRepository
                .findByEmail(userDetails.getUsername())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(createProfileResponse(user));
    }

    /* =========================
       UPDATE USER PROFILE
    ========================= */

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ProfileUpdateRequest request) {

        User user = userRepository
                .findByEmail(userDetails.getUsername())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        user.setFullName(request.getFullName().trim());

        User updatedUser = userRepository.save(user);

        return ResponseEntity.ok(
                createProfileResponse(updatedUser)
        );
    }

    /* =========================
       SAFE PROFILE RESPONSE
    ========================= */

    private Map<String, Object> createProfileResponse(User user) {

        Map<String, Object> profile = new LinkedHashMap<>();

        profile.put("id", user.getId());
        profile.put("fullName", user.getFullName());
        profile.put("email", user.getEmail());
        profile.put("role", user.getRole());
        profile.put("createdAt", user.getCreatedAt());

        // Never return the password or password hash.
        return profile;
    }
}
