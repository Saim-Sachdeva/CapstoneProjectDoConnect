package com.doconnect.auth.service;

import com.doconnect.auth.dto.*;
import com.doconnect.auth.entity.Role;
import com.doconnect.auth.entity.User;
import com.doconnect.auth.exception.BadRequestException;
import com.doconnect.auth.exception.ResourceNotFoundException;
import com.doconnect.auth.repository.UserRepository;
import com.doconnect.auth.security.GoogleTokenVerifier;
import com.doconnect.auth.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final GoogleTokenVerifier googleTokenVerifier;

    @Override
    public MessageResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("Username is already taken");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email is already registered");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setRole(Role.USER);
        user.setIsActive(true);

        userRepository.save(user);
        return new MessageResponse("User registered successfully", true);
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        String token = jwtTokenProvider.generateToken(user.getUsername(), user.getId(), user.getRole().name());
        return new LoginResponse(token, user.getUsername(), user.getRole().name(), user.getId());
    }

    @Override
    public LoginResponse googleLogin(GoogleAuthRequest request) {
        try {
            // Verify the Google ID token
            String googleId = googleTokenVerifier.verifyToken(request.getToken());

            // Check if user exists with this google ID
            User user = userRepository.findByGoogleId(googleId)
                    .orElseGet(() -> {
                        // If user doesn't exist, create a new one
                        User newUser = new User();
                        newUser.setGoogleId(googleId);
                        newUser.setRole(Role.USER);
                        newUser.setIsActive(true);

                        // Extract user info from token (you'd typically get this from Google)
                        // For now, generate default username
                        String username = "google_" + System.currentTimeMillis();
                        newUser.setUsername(username);
                        newUser.setEmail(username + "@google.local");
                        // Google users don't have password, set to empty string
                        newUser.setPassword("");

                        return userRepository.save(newUser);
                    });

            String token = jwtTokenProvider.generateToken(user.getUsername(), user.getId(), user.getRole().name());
            return new LoginResponse(token, user.getUsername(), user.getRole().name(), user.getId());
        } catch (Exception e) {
            throw new BadRequestException("Invalid Google token: " + e.getMessage());
        }
    }

    @Override
    public UserProfileResponse getProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return mapToProfileResponse(user);
    }

    @Override
    public UserProfileResponse updateProfile(String username, UserProfileUpdateRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (request.getFirstName() != null) {
            user.setFirstName(request.getFirstName());
        }
        if (request.getLastName() != null) {
            user.setLastName(request.getLastName());
        }
        if (request.getEmail() != null && !request.getEmail().equals(user.getEmail())) {
            if (userRepository.existsByEmail(request.getEmail())) {
                throw new BadRequestException("Email is already registered");
            }
            user.setEmail(request.getEmail());
        }

        userRepository.save(user);
        return mapToProfileResponse(user);
    }

    @Override
    public List<UserProfileResponse> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::mapToProfileResponse)
                .collect(Collectors.toList());
    }

    @Override
    public MessageResponse activateUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        user.setIsActive(true);
        userRepository.save(user);
        return new MessageResponse("User activated successfully", true);
    }

    @Override
    public MessageResponse deactivateUser(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        user.setIsActive(false);
        userRepository.save(user);
        return new MessageResponse("User deactivated successfully", true);
    }

    @Override
    public UserProfileResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return mapToProfileResponse(user);
    }

    private UserProfileResponse mapToProfileResponse(User user) {
        return new UserProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getFirstName(),
                user.getLastName(),
                user.getRole().name(),
                user.getIsActive(),
                user.getCreatedAt());
    }
}
